// Runs at forms.algopush.com. Receives the contact and internship forms and sends them by email. The site itself is on GitHub Pages.
// The address that receives the mail is the secret MAIL_TO. It is not stored in this repository.
const SITE = 'https://algopush.com';
const FORMS = {
  contact: { subject: 'Message', fields: { topic: ['About', 80], page: ['Page', 300], name: ['Name', 100], email: ['Email', 200, 1], message: ['Message', 5000, 1] } },
  internship: { subject: 'Internship application', fields: { role: ['Position', 80, 1], name: ['Name', 100, 1], email: ['Email', 200, 1], education: ['Degree and year', 200], resume: ['Resume', 500, 1], work: ['Work', 500], message: ['Why and when', 5000, 1] } },
};
const page = (status, title, text) => new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><body style="max-width:34rem;margin:12vh auto;padding:0 20px;font:18px/1.6 system-ui;color:#13293a"><h1 style="line-height:1.15">${title}</h1><p>${text}</p><p><a href="javascript:history.back()">Go back to the form</a></p></body></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
const clean = (v) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim();
export default {
  async fetch(request, env) {
    const url = new URL(request.url), form = FORMS[url.pathname.slice(1)]; if (!form) return page(404, 'Page not found', 'This address does not exist.');
    if (request.method !== 'POST') return new Response('Use the form on the website.', { status: 405, headers: { Allow: 'POST' } });
    const from = request.headers.get('Origin'); if (from && from !== SITE) return page(403, 'Not sent', 'Please use the form on algopush.com.');
    if (Number(request.headers.get('Content-Length') ?? 0) > 40000) return page(413, 'That is too long', 'Please shorten your message and send it again.');
    let data; try { data = await request.formData(); } catch { return page(400, 'Not sent', 'The form could not be read. Please try again.'); }
    const thanks = Response.redirect(SITE + '/components/thank-you.html', 303); if (clean(data.get('website'))) return thanks; // only robots fill this in
    if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })).success) return page(429, 'Please wait a minute', 'You sent several messages in a short time. Try again in a minute.');
    const got = {}; for (const [k, [label, max, must]] of Object.entries(form.fields)) { const v = clean(data.get(k)); if (must && !v) return page(400, 'Something is missing', `Please fill in “${label}”.`); if (v.length > max) return page(400, 'That is too long', `“${label}” can have at most ${max} characters.`); got[k] = v; }
    if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/.test(got.email)) return page(400, 'Check your email address', 'The address does not look complete.');
    const one = (s) => s.replace(/\s+/g, ' ').slice(0, 120), about = got.role || got.topic || '';
    try { await env.MAIL.send({ from: { email: 'forms@algopush.com', name: 'Algopush forms' }, to: env.MAIL_TO, replyTo: got.email, subject: one(`${form.subject}${about ? ': ' + about : ''} from ${got.name || got.email}`), text: Object.entries(form.fields).filter(([k]) => got[k]).map(([k, [label]]) => `${label}: ${k === 'message' ? '\n' : ''}${got[k]}`).join('\n\n') }); }
    catch (e) { console.log('mail failed', e.code, e.message); return page(502, 'Not sent', 'The message could not be sent. Please write to contact@algopush.com instead.'); }
    return thanks;
  },
};
