// Abandoned-cart follow-ups: decides WHAT is due WHEN. No sending in here,
// so the timing rules can be tested on their own (test/cart-followups.test.js).
const HOUR = 3600 * 1000;

// Hours are counted from when the shopper left (or when the cart link was last emailed).
// `until` = too late to be useful, skip it (e.g. after the server was down).
const STEPS = [
  { key: 'email1', channel: 'email', after: 1,  until: 20 },
  { key: 'text1',  channel: 'text',  after: 4,  until: 47 },  // carriers allow one cart text, within 48 hours
  { key: 'email2', channel: 'email', after: 24, until: 48 },
  { key: 'email3', channel: 'email', after: 64, until: 71 },  // last call, before the 72-hour expiry
];

const DEFAULTS = {
  emailEnabled: true,
  textEnabled:  true,
  email1: { subject: 'You left something in the basket 🧺',
            body: 'Your farm goodies are still in your cart, right where you left them. One tap picks up where you stopped.' },
  email2: { subject: 'Still thinking it over?',
            body: 'Your cart is still saved. If something held you up, like a question about pickup or an item, just reply to this email and I\'ll help.' },
  email3: { subject: 'Last call from the hens 🐔',
            body: 'This is my last reminder about your cart. If you still want your order, now\'s the time to finish it.' },
  text1:  { body: 'Heart of Texas Organics: your cart is still waiting 🐔 Finish your order here:' },
};

function mergeSettings(saved) {
  const s = saved || {};
  const out = { emailEnabled: s.emailEnabled !== undefined ? !!s.emailEnabled : DEFAULTS.emailEnabled,
                textEnabled:  s.textEnabled  !== undefined ? !!s.textEnabled  : DEFAULTS.textEnabled };
  for (const { key } of STEPS) {
    out[key] = {};
    for (const f of Object.keys(DEFAULTS[key])) {
      const v = s[key] && typeof s[key][f] === 'string' ? s[key][f].trim().slice(0, f === 'subject' ? 150 : 1000) : '';
      out[key][f] = v || DEFAULTS[key][f];
    }
  }
  return out;
}

// When the clock started, or null if this cart shouldn't be followed up.
function startedAt(cart) {
  if (!cart || cart.completed || cart.cancelled || cart.superseded || cart.isPhoneOrder) return null;
  let times;
  if (cart.adminCreated) {
    // A cart link nobody has emailed yet is still a draft: no reminders.
    if (!(cart.sentHistory || []).length) return null;
    times = [...cart.sentHistory.map(h => Date.parse(h.sentAt)), Date.parse(cart.reactivatedAt)];
  } else {
    times = [Date.parse(cart.followUpStart || cart.createdAt)];
  }
  times = times.filter(Number.isFinite);
  return times.length ? Math.max(...times) : null;
}

// Steps already handled for the current clock (re-sending a link starts over).
function sentFor(cart, start) {
  const f = cart.followUps;
  return f && f.start === start ? (f.sent || {}) : {};
}

// Texts only go out 9am-8pm Central, and from noon on Sundays.
function textHoursOpen(now) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date(now)).map(x => [x.type, x.value]));
  const h = parseInt(p.hour, 10);
  return h >= (p.weekday === 'Sun' ? 12 : 9) && h < 20;
}

// The one step to send right now, or null. ctx: { now, launch, settings, canText, optedOut(cart, channel) }
function nextStep(cart, ctx) {
  const start = startedAt(cart);
  if (start == null || start < ctx.launch) return null;   // never message carts from before this went live
  const sent = sentFor(cart, start);
  const age = ctx.now - start;
  for (let i = STEPS.length - 1; i >= 0; i--) {
    const st = STEPS[i];
    if (sent[st.key] || age < st.after * HOUR || age >= st.until * HOUR) continue;
    // Never go backwards on the same channel (a later email already went out)
    if (STEPS.slice(i + 1).some(l => l.channel === st.channel && sent[l.key])) continue;
    if (st.channel === 'email' && (!ctx.settings.emailEnabled || !cart.email)) continue;
    if (st.channel === 'text' && (!ctx.settings.textEnabled || !ctx.canText || !cart.phone || !cart.smsConsent || !textHoursOpen(ctx.now))) continue;
    if (ctx.optedOut(cart, st.channel)) continue;
    return { ...st, start };
  }
  return null;
}

module.exports = { STEPS, DEFAULTS, HOUR, mergeSettings, startedAt, sentFor, textHoursOpen, nextStep };
