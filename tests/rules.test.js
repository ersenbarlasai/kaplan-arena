// Kural kartları testleri — kart içeriği (app/rules.js) yarışma kurallarıyla (app/core.js RULES_V4) tutarlı kalmalı.
// Çalıştırma: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../app/core.js');
const R = require('../app/rules.js');

const text = (k) => { const c = R.CARDS.find(x => x.key === k); assert.ok(c, `kart yok: ${k}`); return (c.body + ' ' + c.say).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); };

test('12 kart, benzersiz anahtar, her kartta başlık, içerik ve sunucu metni', () => {
  assert.equal(R.count, 12);
  assert.equal(new Set(R.CARDS.map(c => c.key)).size, R.count);
  for (const c of R.CARDS){ assert.ok(c.title && c.body && c.say, c.key); }
});

test('clamp ve card: sınır dışı ve geçersiz sıra güvenli', () => {
  assert.equal(R.clamp(-3), 0);
  assert.equal(R.clamp(99), R.count - 1);
  assert.equal(R.clamp('abc'), 0);
  assert.equal(R.clamp('4'), 4);
  assert.match(R.card(99), /data-rule="kapanis"/);
  assert.match(R.card(0), /data-rule="acilis"/);
  assert.match(R.notes(10), /Kural İhlali: Takımı Ele/);
});

test('kontenjan kartı core.quotasFor(6) ile aynı: 6 → 4 → 2 → 1', () => {
  assert.deepEqual(C.quotasFor(6), [4, 2, 1]);
  const t = text('arenalar');
  assert.match(t, /6 takım/); assert.match(t, /İlk 4 takım/); assert.match(t, /İlk 2 takım/);
});

test('tur kuralları RULES_V4 ile aynı: 10 soru, puan sıfırlama, jokerler her turda', () => {
  assert.equal(C.RULES_V4.perRound, 10);
  assert.equal(C.RULES_V4.reset, true);
  assert.equal(C.RULES_V4.jokersPerRound, true);
  assert.match(text('sure'), /10 soru/);
  assert.match(text('sifirlama'), /sıfırlanır/);
  assert.match(text('joker'), /her turda yeniden/);
});

test('puan ve joker değerleri computeDelta ile aynı', () => {
  const R4 = { rules: C.RULES_V4 };
  // doğru +10, yanlış 0
  assert.deepEqual(C.computeDelta([0, 0], [0], {}, R4), { 0: 10 });
  assert.match(text('puan'), /Doğru cevap \+10/);
  // Çifte Cevap: doğru +10, ikisi yanlış −10
  assert.deepEqual(C.computeDelta([0, 0], [0], { 0: 'double', 1: 'double' }, R4), { 0: 10, 1: -10 });
  assert.match(text('joker'), /Biri doğru \+10/); assert.match(text('joker'), /İkisi yanlış −10/);
  // Çift Puan: doğru +20, yanlış 0
  assert.deepEqual(C.computeDelta([0, 0], [0], { 0: 'x2', 1: 'x2' }, R4), { 0: 20, 1: 0 });
  assert.match(text('joker'), /Doğru \+20/); assert.match(text('joker'), /Yanlış 0/);
});

test('Risk Jokeri kartı RISK_STAKES ile aynı ve yalnız final', () => {
  const t = text('risk');
  for (const s of C.RISK_STAKES) assert.match(t, new RegExp(`\\b${s}\\b`));
  assert.match(t, /Büyük Final/);
  const st = { 0: 15, 1: 10 };
  assert.deepEqual(C.computeDelta([0, 0], [0], { 0: 'risk', 1: 'risk' }, { rules: C.RULES_V4, stakes: st }), { 0: 15, 1: -10 });
});
