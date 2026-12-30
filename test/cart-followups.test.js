const test = require('node:test'), assert = require('node:assert');
const f = require('../cart-followups');
const T0 = Date.parse('2027-01-13T16:00:00Z');   // Wed 10am Central
const h = n => T0 + n * f.HOUR;
const ctx = (hours, o = {}) => ({ now: h(hours), launch: T0 - 1, settings: f.mergeSettings({}), canText: true, optedOut: () => false, ...o });
const cart = (o = {}) => ({ createdAt: new Date(T0).toISOString(), email: 'a@b.co', phone: '+15125550100', smsConsent: { at: 'x' }, ...o });
const key = (c, x) => f.nextStep(c, x)?.key ?? null;
const did = (...k) => ({ followUps: { start: T0, sent: Object.fromEntries(k.map(x => [x, 'x'])) } });

test('full schedule', () => {
  assert.equal(key(cart(), ctx(0.5)), null);
  assert.equal(key(cart(), ctx(1)), 'email1');
  assert.equal(key(cart(did('email1')), ctx(2)), null);
  assert.equal(key(cart(did('email1')), ctx(4)), 'text1');
  assert.equal(key(cart(did('email1', 'text1')), ctx(24)), 'email2');
  assert.equal(key(cart(did('email1', 'text1', 'email2')), ctx(64)), 'email3');
  assert.equal(key(cart(did('email1', 'text1', 'email2', 'email3')), ctx(70)), null);
});
test('no text without consent, Twilio, or during quiet hours', () => {
  const c = did('email1');
  assert.equal(key(cart({ ...c, smsConsent: null }), ctx(4)), null);
  assert.equal(key(cart(c), ctx(4, { canText: false })), null);
  assert.equal(key(cart(c), ctx(12)), null);      // 10pm
  assert.equal(key(cart(c), ctx(23)), 'text1');   // 9am next day
  assert.equal(f.textHoursOpen(Date.parse('2027-01-17T17:00:00Z')), false);  // Sun 11am
  assert.equal(f.textHoursOpen(Date.parse('2027-01-17T18:00:00Z')), true);   // Sun noon
});
test('paid, cancelled, phone orders, opted out and old carts get nothing', () => {
  for (const o of [{ completed: true }, { cancelled: true }, { superseded: true }, { isPhoneOrder: true }]) assert.equal(key(cart(o), ctx(1)), null);
  assert.equal(key(cart(), ctx(1, { optedOut: () => true })), null);
  assert.equal(key(cart(), ctx(1, { launch: T0 + 1 })), null);
  assert.equal(key(cart(), ctx(500)), null);
});
test('cart links: only after being emailed; re-sending starts over', () => {
  assert.equal(key(cart({ adminCreated: true }), ctx(5)), null);
  const c = cart({ adminCreated: true, sentHistory: [{ sentAt: new Date(h(10)).toISOString() }] });
  assert.equal(key(c, ctx(10.5)), null);
  assert.equal(key(c, ctx(11)), 'email1');
  assert.equal(key({ ...c, ...did('email1', 'email2', 'email3') }, ctx(11)), 'email1');
});
