"use strict";
const crypto = require("crypto");

/* ---------- 비밀번호 해시 (Node 내장 scrypt, 솔트 포함) ---------- */
const N = 1 << 15, R = 8, P = 1, KEYLEN = 64, MAXMEM = 128 * 1024 * 1024;

function scrypt(pw, salt, n, r, p, len) {
  return new Promise((res, rej) =>
    crypto.scrypt(pw, salt, len, { N: n, r, p, maxmem: MAXMEM }, (e, k) => (e ? rej(e) : res(k))));
}
async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(pw, salt, N, R, P, KEYLEN);
  return ["scrypt", N, R, P, salt.toString("base64"), key.toString("base64")].join("$");
}
async function verifyPassword(pw, stored) {
  const [alg, n, r, p, salt, key] = String(stored).split("$");
  if (alg !== "scrypt" || !key) return false;
  const want = Buffer.from(key, "base64");
  const got = await scrypt(pw, Buffer.from(salt, "base64"), +n, +r, +p, want.length);
  return crypto.timingSafeEqual(got, want);
}
// 존재하지 않는 이름으로 로그인해도 같은 시간이 걸리도록 쓰는 가짜 해시
let dummy = null;
const dummyHash = () => (dummy = dummy || hashPassword("dummy-password-for-timing"));

/* ---------- 입력 검증 ---------- */
const NAME_RE = /^[가-힣A-Za-z0-9_]{2,12}$/;
function normName(name) { return String(name).normalize("NFC").trim(); }
function validName(raw) {
  if (typeof raw !== "string") return "캐릭터 이름이 올바르지 않습니다.";
  const n = normName(raw);
  if (!NAME_RE.test(n)) return "캐릭터 이름은 2~12자의 한글, 영문, 숫자, _ 만 사용할 수 있습니다.";
  return null;
}
function validPassword(pw) {
  if (typeof pw !== "string") return "비밀번호가 올바르지 않습니다.";
  if (pw.length < 8 || pw.length > 64) return "비밀번호는 8~64자여야 합니다.";
  if (/[\u0000-\u001f\u007f]/.test(pw)) return "비밀번호에 사용할 수 없는 문자가 있습니다.";
  return null;
}
const nameKey = name => normName(name).toLowerCase();

/* ---------- 시도 횟수 제한 (메모리, 슬라이딩 윈도) ---------- */
class Limiter {
  constructor(windowMs) { this.w = windowMs; this.m = new Map(); }
  count(key) {
    const a = this.m.get(key); if (!a) return 0;
    const now = Date.now(); while (a.length && now - a[0] > this.w) a.shift();
    if (!a.length) this.m.delete(key);
    return a.length;
  }
  add(key) { const a = this.m.get(key) || []; a.push(Date.now()); this.m.set(key, a); }
  clear(key) { this.m.delete(key); }
  sweep() { for (const k of [...this.m.keys()]) this.count(k); }
}

module.exports = { hashPassword, verifyPassword, dummyHash, validName, validPassword, nameKey, normName, Limiter };
