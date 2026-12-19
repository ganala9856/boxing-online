# 1인칭 복싱 온라인

기존 싱글플레이 복싱 게임(`boxing.html`)에 **계정 시스템**과 **친구와 하는 온라인 1:1 멀티플레이**를 추가한 버전입니다.
전투 규칙(공격별 피해량, 스태미나, 탈진, 가드, 경직, 그로기, 스탯)은 원본 그대로이며, 멀티플레이에서는 **서버가 그 규칙을 똑같이 실행해서** 판정합니다.

```
boxing-online/            (저장소 루트에 파일이 그대로 놓이는 구조)
├─ index.html     클라이언트 (Docker 이미지에서는 public/index.html 로 복사됨)
├─ index.js       HTTP + WebSocket 서버, 인증, 방, 경기 루프
├─ sim.js         서버 전투 시뮬레이션
├─ skills.js      고유 기술·캠페인 적 데이터
├─ db.js          SQLite 스키마와 저장/조회
├─ auth.js        scrypt 해시, 입력 검증, 시도 횟수 제한
├─ server.test.js / client.smoke.js   서버 통합 테스트, 클라이언트 스모크 테스트
├─ Dockerfile
└─ package.json
```

## 1. 로컬에서 테스트하기 (내 컴퓨터 한 대)

Node.js 18 이상(권장 22)이 필요합니다.

```bash
cd boxing-online
npm install
npm start            # http://localhost:3000
```

1. 브라우저 탭 두 개(또는 브라우저 두 개)에서 `http://localhost:3000` 을 엽니다.
2. 탭마다 **파이터 생성**으로 서로 다른 이름의 계정을 만듭니다.
3. 첫 번째 탭: 멀티플레이 → **방 만들기** → 화면에 나온 6자리 방 코드 확인.
4. 두 번째 탭: 멀티플레이 → 방 코드 입력 → **참가**.
5. 두 탭 모두 **준비** → 방장 탭에서 **경기 시작**.

> 로그인 상태는 페이지(탭)의 메모리에만 있습니다. 새로고침하거나 새 창을 열면 다시 로그인해야 합니다. 같은 계정을 다른 곳에서 로그인하면 기존 연결은 종료됩니다.

### 같은 와이파이/공유기 안의 다른 컴퓨터와 테스트
1. 서버를 켠 컴퓨터의 내부 IP를 확인합니다 (Windows `ipconfig`, macOS/Linux `ifconfig` 또는 `ip a`. 예: `192.168.0.12`).
2. 서버 컴퓨터의 방화벽에서 3000번 포트 수신을 허용합니다.
3. 친구 컴퓨터 브라우저에서 `http://192.168.0.12:3000` 으로 접속합니다.

### 자동 테스트
```bash
npm test
```
서버 테스트(계정 규칙, 해시 저장, 로그인 제한, 방, 경기 판정, 재접속, 재시작 후 데이터 보존)와 클라이언트 스모크 테스트(화면 흐름, 2인 동기화, KO 결과)를 실행합니다.

## 2. 실제 인터넷에 배포하기

핵심은 세 가지입니다.

* **서버는 항상 켜져 있어야 합니다.** (HTML 파일만으로는 인터넷 멀티플레이가 안 됩니다.) 서버 한 대가 게임 화면과 WebSocket을 같이 제공합니다.
* **반드시 HTTPS(wss)로 서비스하세요.** 로그인할 때 비밀번호가 전송되므로 `http://` 로 공개하면 중간에서 볼 수 있습니다. 클라이언트는 페이지가 `https://` 면 자동으로 `wss://` 로 연결합니다.
* **`DATA_DIR`(계정 DB)은 영구 저장소**에 두어야 합니다. 재시작하면 파일이 지워지는 무료 호스팅(임시 디스크)에서는 계정이 사라집니다.

### 방법 A. VPS (가장 확실함: AWS Lightsail, Vultr, Oracle Cloud 등 Ubuntu)

```bash
# 1) Node 22 설치 후 코드 업로드
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
sudo npm i -g pm2
cd /opt/boxing-online && npm ci --omit=dev

# 2) 서버 실행 (nginx 뒤에서 돌리므로 TRUST_PROXY=1, 외부에 3000을 열지 않음)
PORT=3000 DATA_DIR=/var/lib/boxing TRUST_PROXY=1 pm2 start server/index.js --name boxing
pm2 save && pm2 startup
```

`/etc/nginx/sites-available/boxing` (도메인이 서버 IP를 가리키고 있어야 합니다):

```nginx
server {
    server_name boxing.example.com;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;       # WebSocket 필수
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 3600s;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/boxing /etc/nginx/sites-enabled/
sudo certbot --nginx -d boxing.example.com            # HTTPS 인증서 + 자동 갱신
sudo nginx -t && sudo systemctl reload nginx
```

### 방법 B. 컨테이너 호스팅 (Fly.io, Railway, Render 등)
`Dockerfile`이 포함되어 있습니다.
```bash
docker build -t boxing-online .
docker run -d -p 3000:3000 -v boxing-data:/data --restart unless-stopped boxing-online
```
호스팅 서비스에서는 **영구 볼륨(Persistent Disk/Volume)을 `/data` 에 연결**하고, 인스턴스는 **1개만** 실행하세요(방과 경기가 서버 메모리에 있으므로 여러 대로 늘리면 같은 방에 못 들어옵니다). 이 서비스들은 HTTPS 주소를 자동으로 제공합니다.

### 환경 변수
| 이름 | 기본값 | 설명 |
|---|---|---|
| `PORT` | 3000 | 서버 포트 |
| `DATA_DIR` | `./data` | `boxing.db` 가 저장되는 폴더 (영구 저장소여야 함) |
| `TRUST_PROXY` | 0 | nginx/PaaS 뒤에서 실행하면 `1` (실제 접속 IP로 로그인 제한을 적용) |
| `ALLOWED_ORIGINS` | (없음) | 다른 도메인의 페이지에서 접속을 허용할 때만 쉼표로 구분해 지정. 기본은 같은 주소의 페이지만 허용 |
| `REGISTER_PER_HOUR` | 10 | IP당 시간당 파이터 생성 횟수 제한 |

### 백업 / 업데이트
* 백업: `DATA_DIR` 폴더를 통째로 복사하세요 (`boxing.db`, `boxing.db-wal`, `boxing.db-shm`). 서버가 켜져 있어도 `sqlite3 boxing.db ".backup backup.db"` 로 안전하게 백업할 수 있습니다.
* 서버를 재시작해도 계정·전적은 유지됩니다. 단, **진행 중이던 경기와 방은 사라집니다**(기록되지 않음). 업데이트는 사용자가 적은 시간에 하세요.

## 3. 다른 컴퓨터에서 접속하는 방법
별도 설치가 없습니다. 서버 주소(예: `https://boxing.example.com`, LAN이면 `http://192.168.0.12:3000`)를 브라우저에서 열고 같은 이름/비밀번호로 로그인하면, 어느 컴퓨터에서든 저장된 파이터 데이터가 불러와집니다.
친구와 하려면: 방장이 **방 만들기** → 방 코드를 알려줌 → 친구가 **방 코드 입력 → 참가** → 둘 다 **준비** → 방장이 **경기 시작**.
(휴대폰도 가능합니다. 원본의 터치 버튼이 그대로 동작합니다.)

## 4. 동작 방식

### 계정 / 데이터
* 파이터 생성: 이름 2~12자(한글/영문/숫자/`_`, 대소문자 구분 없이 중복 불가), 비밀번호 8~64자. 입력은 서버에서 다시 검증합니다.
* 비밀번호는 솔트가 있는 **scrypt**(N=2¹⁵)로 해시해 저장하며 원문은 저장하지 않습니다. 존재하지 않는 이름도 같은 시간이 걸리게 처리합니다.
* 로그인 시도 제한: 같은 IP+이름 5회 / IP당 20회 / 이름당 30회 실패(10분 기준)가 넘으면 잠시 차단합니다. 방 코드 추측도 계정당 1분에 10회로 제한합니다.
* 클라이언트에는 비밀번호도 로그인 상태도 저장하지 않습니다(localStorage/쿠키 없음). 연결이 잠깐 끊겼을 때 재접속하기 위한 임시 토큰만 페이지 메모리에 둡니다.
* DB(SQLite): `users`(이름, 해시), `fighters`(`hp, toughness, stamina, strength, speed` = 기존 `CFG.stats` 와 같은 이름 + `wins, losses, kos`), `matches`(경기 기록). 서버가 꺼져도 유지되며 WAL 모드로 저장됩니다.
* 싱글플레이는 로그인한 파이터의 스탯으로 시작합니다(기본값은 원본과 동일). 싱글플레이 결과는 서버가 검증할 수 없어서 전적에 저장하지 않습니다.

### 실시간 대전
* **서버가 경기를 계산합니다.** 클라이언트는 입력(이동 축, 가드, 잽/스트레이트/훅/점프)만 보냅니다. 피해량·스태미나·탈진·경직·그로기·HP는 서버가 DB에 저장된 스탯으로 계산하므로, 클라이언트가 피해량이나 스탯을 보내도 쓰이지 않습니다. 모든 메시지는 형식 검증과 초당 횟수 제한을 거칩니다.
* 서버 60Hz 시뮬레이션, 30Hz 스냅샷 전송. 인증되지 않은 연결은 로그인 외의 어떤 명령도 보낼 수 없고 30초 안에 로그인하지 않으면 끊깁니다.
* 지연 처리: 내 이동·공격 모션은 즉시 보여주고(예측) 서버 상태로 부드럽게 보정하며, 상대 캐릭터는 100ms 늦춘 보간으로 그려 끊김 없이 보이게 합니다. 피격·HP·스태미나는 항상 서버 값을 따릅니다.
* 연결이 끊기면 상대에게 알림이 표시되고 경기는 15초간 멈춰서 기다립니다. 그 안에 돌아오면 이어서 진행하고, 못 돌아오면 상대의 승리로 저장됩니다. 경기 중에 일부러 나가면 기권패입니다.
* 경기가 끝나면(HP 0, 기권, 연결 끊김) 전적이 저장되고 양쪽에 승자/패자/결과 화면이 표시됩니다. 방 코드는 헷갈리는 글자를 뺀 32종 문자 6자리(약 10억 가지)를 암호학적 난수로 만듭니다.

## 5. 기존 게임 변경 내역
원본 `boxing.html` 의 코드는 삭제하거나 다시 쓰지 않았고, 아래 9줄만 연결용으로 수정했습니다(나머지는 추가). `CFG`, `Fighter`, `resolveHit`, AI, 렌더링은 한 글자도 바꾸지 않았습니다.

| 위치 | 변경 |
|---|---|
| `<title>`, `#msg` | 제목 변경, 시작 화면을 숨김 상태로 시작 + "메인 메뉴" 버튼 추가 |
| `keydown` 핸들러 | 게임 중이 아닐 때(로그인 입력 등)는 키 입력을 가로채지 않음 |
| `press()` | 멀티플레이 입력은 서버로 전송, Esc로 메인 메뉴 (싱글플레이 조작은 그대로) |
| `beginFight()` | 멀티플레이에서는 서버가 시작 시점을 결정 |
| `start()` | 싱글플레이 시작 시 계정 스탯 적용 |
| `showResult()`, `updateUI()`, `loop()` | 멀티플레이 결과 화면 / 이름 표시 / 서버 상태 렌더링으로 분기 |

서버의 `server/sim.js` 는 위 전투 코드를 연출(소리·화면 흔들림)만 빼고 그대로 옮긴 것입니다. **밸런스를 바꾸려면 `public/index.html` 의 `CFG` 와 `server/sim.js` 의 `CFG` 를 같이 수정해야 합니다.**

## 6. 알려진 한계
* 서버 한 대(프로세스 한 개) 기준입니다. 방/경기는 메모리에 있습니다.
* 서버 판정 기준이라, 매우 느린 연결(수백 ms)에서는 상대 화면 위치와 판정이 조금 다르게 느껴질 수 있습니다(지연 보상 판정은 없음).
* 비밀번호 재설정/찾기 기능은 없습니다. 비밀번호를 잊으면 DB에서 계정을 직접 지워야 합니다.
* 3D 화면(WebGL)은 자동 테스트로 확인하지 못했습니다. 실제 브라우저 두 개로 한 번 직접 플레이해서 확인해 주세요.
