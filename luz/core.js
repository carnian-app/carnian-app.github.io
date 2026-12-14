// LUZ · עצם הלוז — תנ"ך כנשא, 10 מעגלי ספירות, חותמת יהוה
// Core shared by the page and the Node test.
(function (root) {
  const ALEF = 0x05d0;
  const FINAL = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  const BASE = 'אבגדהוזחטיכלמנסעפצקרשת';
  const idx = (ch) => BASE.indexOf(FINAL[ch] || ch);
  const SEFIROT = ['כתר', 'חכמה', 'בינה', 'חסד', 'גבורה', 'תפארת', 'נצח', 'הוד', 'יסוד', 'מלכות'];
  const SEAL = 'יהוה';
  const enc = new TextEncoder(), dec = new TextDecoder();

  async function hmac(keyBytes, msg) {
    const k = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return new Uint8Array(await crypto.subtle.sign('HMAC', k, typeof msg === 'string' ? enc.encode(msg) : msg));
  }
  const u32 = (b, o = 0) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;

  function makeCarrier(wordsText) {
    const words = wordsText.split(' ');
    const letters = words.join('');
    const first = words.map((w) => idx(w[0]));
    return { words, letters, first };
  }

  // the key: passphrase + the constant seal יהוה
  async function deriveKey(pass) {
    return new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(SEAL + '|' + pass)));
  }

  // 10 rings: each has an offset, a direction (alternating right/left) and a step.
  async function rings(K, N) {
    const R = [];
    for (let k = 0; k < 10; k++) {
      const h = await hmac(K, 'ring|' + k);
      R.push({ name: SEFIROT[k], off: u32(h, 0) % N, dir: k % 2 ? -1 : 1, step: 1 + (u32(h, 4) % 997) });
    }
    return R;
  }

  // one keystream digit per tick t: the 10 rings turn, each points at a Tanakh letter;
  // their sum, plus a never-repeating HMAC term, mod 22.
  async function tick(K, R, C, t) {
    const N = C.letters.length;
    const h = await hmac(K, 'tick|' + t);
    const pos = R.map((r, k) => {
      const jitter = u32(h, 4 + 2 * k) % N;
      return (((r.off + r.dir * r.step * t + jitter) % N) + N) % N;
    });
    let s = h[0] % 22;
    for (const p of pos) s += idx(C.letters[p]);
    return { digit: s % 22, pos };
  }

  // bytes -> base-22 digits (2 per byte) ; length prefix 3 digits
  function toDigits(bytes) {
    const d = [];
    const L = bytes.length;
    d.push(Math.floor(L / 484) % 22, Math.floor(L / 22) % 22, L % 22);
    for (const b of bytes) d.push(Math.floor(b / 22), b % 22);
    return d;
  }

  async function encode(pass, text, C, onTick) {
    const K = await deriveKey(pass);
    const R = await rings(K, C.letters.length);
    const plain = toDigits(enc.encode(text));
    const cipher = [];
    for (let t = 0; t < plain.length; t++) {
      const k = await tick(K, R, C, t);
      cipher.push((plain[t] + k.digit) % 22);
      if (onTick) await onTick(t, k.pos, R);
    }
    // seal: HMAC over the cipher digits -> 8 base-22 digits
    const tag = await hmac(K, 'seal|' + cipher.join(','));
    let v = u32(tag, 0);
    const tagD = [];
    for (let i = 0; i < 8; i++) { tagD.push(v % 22); v = Math.floor(v / 22); }
    const all = cipher.concat(tagD);
    // walk the Torah forward from a secret start; emit the next word whose first letter = digit
    const W = C.words.length;
    let p = u32(await hmac(K, 'start'), 0) % W;
    const out = [], at = [];
    for (const dgt of all) {
      let n = 0;
      while (C.first[p] !== dgt) { p = (p + 1) % W; if (++n > W) throw new Error('no word'); }
      out.push(C.words[p]); at.push(p);
      p = (p + 1) % W;
    }
    out.push(SEAL);
    return { words: out, positions: at, cipherLen: cipher.length };
  }

  async function decode(pass, words, C) {
    const K = await deriveKey(pass);
    if (words[words.length - 1] !== SEAL) return { ok: false, why: 'חסרה חותמת יהוה בסוף' };
    const body = words.slice(0, -1);
    // 1) the carrier must be real Torah, in Torah order, from the secret start
    const W = C.words.length;
    let p = u32(await hmac(K, 'start'), 0) % W;
    for (let i = 0; i < body.length; i++) {
      let n = 0;
      while (C.first[p] !== idx(body[i][0])) { p = (p + 1) % W; if (++n > W) break; }
      if (C.words[p] !== body[i]) return { ok: false, why: i === 0 ? 'המנגינה לא מתאימה כבר מהמילה הראשונה — מפתח שגוי' : `מילה ${i + 1} ("${body[i]}") אינה במקומה בתורה — מישהו נגע בדרך` };
      p = (p + 1) % W;
    }
    const digits = body.map((w) => idx(w[0]));
    const cipher = digits.slice(0, -8), tagD = digits.slice(-8);
    // 2) the seal
    const tag = await hmac(K, 'seal|' + cipher.join(','));
    let v = u32(tag, 0);
    for (let i = 0; i < 8; i++) { if (tagD[i] !== v % 22) return { ok: false, why: 'חותמת יהוה שבורה — מפתח שגוי או שינוי בדרך' }; v = Math.floor(v / 22); }
    // 3) turn the rings back
    const R = await rings(K, C.letters.length);
    const plain = [];
    for (let t = 0; t < cipher.length; t++) {
      const k = await tick(K, R, C, t);
      plain.push((cipher[t] - k.digit + 22) % 22);
    }
    const L = plain[0] * 484 + plain[1] * 22 + plain[2];
    const bytes = new Uint8Array(L);
    for (let i = 0; i < L; i++) bytes[i] = plain[3 + 2 * i] * 22 + plain[4 + 2 * i];
    return { ok: true, text: dec.decode(bytes) };
  }

  root.LUZ = { makeCarrier, encode, decode, SEFIROT, SEAL, BASE };
})(typeof window !== 'undefined' ? window : globalThis);
