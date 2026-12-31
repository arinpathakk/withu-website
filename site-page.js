/* WithU website: the little that needs code. The pages read and work without it, apart from booking. */
{
const $ = (s, e = document) => e.querySelector(s), root = document.documentElement, preview = !!self.SITE_PREVIEW;
/* the bar with Book a visit appears once the first button has scrolled away */
const bar = () => { const s = $('.stick'); if (!s) return; const d = scrollY > innerHeight * .7, end = innerHeight + scrollY > document.body.scrollHeight - 520; s.classList.toggle('on', d && !end); }; addEventListener('scroll', bar, { passive: true });
addEventListener('click', e => { const m = $('.menu[open]'); if (m && !e.target.closest('.menu summary')) m.open = false; });
/* the sample countdown in the first picture */
setInterval(() => { for (const c of document.querySelectorAll('[data-count]')) { const n = Math.max(0, c.dataset.count - 1); c.dataset.count = n || 760; c.textContent = `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`; } }, 1000);

const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const start = () => { bar();
  const days = $('#days'); if (days && !days.children.length) for (let i = new Date().getHours() >= 20 ? 1 : 0, n = 0; n < 7; i++, n++) { const d = new Date(); d.setDate(d.getDate() + i); const l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span'); l.className = 'pick'; r.type = 'radio'; r.name = 'day'; r.id = 'b-day' + n; r.value = ymd(d); r.checked = r.defaultChecked = !n; s.textContent = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); l.append(r, s); days.append(l); }
  const sum = $('#sum'); if (sum) try { sum.textContent = sessionStorage.getItem('withu-booked') || ''; } catch {} };
addEventListener('submit', async e => { const f = e.target; if (f.id !== 'book') return; e.preventDefault(); const err = $('.err', f), b = $('.btn.p', f), v = Object.fromEntries(new FormData(f)), p = (v.phone || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  if (!v.name.trim()) { err.textContent = 'Please write your name.'; return f.elements.name.focus(); } if (!/^[6-9]\d{9}$/.test(p)) { err.textContent = 'Please check the mobile number. It should have 10 digits.'; return f.elements.phone.focus(); }
  err.textContent = ''; b.disabled = true; b.textContent = 'Booking'; const said = s => $(`input[name=${s}]:checked`, f)?.nextElementSibling.textContent;
  try { if (!preview) { const r = await fetch('/api/book', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...v, phone: p }) }); if (!r.ok) throw r.status; }
    /* the demo: leave the booking where the WithU app, opened in this same browser, picks it up */
    else { const box = 'withu-website-bookings', l = JSON.parse(localStorage.getItem(box) || '[]'); l.push({ id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), name: v.name.trim(), phone: p, doctor: v.doctor || '', day: v.day, time: v.time, lang: v.lang, at: Date.now(), status: 'new' }); localStorage.setItem(box, JSON.stringify(l.slice(-50))); }
    try { sessionStorage.setItem('withu-booked', `${v.name.trim()}, ${said('day')}, ${said('time').toLowerCase()}, ${said('doctor')}.${preview ? ' This is a demo, so no clinic has received it. It shows in the WithU app in this same browser, under Reception, Online.' : ''}`); } catch {} f.reset(); preview ? location.hash = 'thank-you' : location.href = '/thank-you'; }
  catch (x) { err.textContent = x === 429 ? 'Too many bookings from here. Please call the clinic.' : 'The booking did not go through. Check your internet and try again, or call the clinic.'; }
  b.disabled = false; b.textContent = 'Book a visit'; });
/* the map loads only when asked, because it talks to Google */
addEventListener('click', e => { const m = e.target.closest('.map'); if (!m || !e.target.closest('button')) return; if (preview) { e.target.textContent = 'Works on the real website'; return; } const f = document.createElement('iframe'); f.title = 'Map to the clinic'; f.loading = 'lazy'; f.src = 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(m.dataset.map); m.replaceChildren(f); m.classList.add('on'); });
/* Google Analytics: only with an ID, only after a yes, never on the booking pages */
const ga = root.dataset.ga, load = () => { const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga; document.head.append(s); self.dataLayer = self.dataLayer || []; self.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', ga, { allow_google_signals: false, allow_ad_personalization_signals: false }); };
if (ga && !/book|thanks/.test(root.dataset.page)) { let c; try { c = localStorage.getItem('withu-count'); } catch {} if (c === 'yes') load(); else if (c !== 'no') { const d = document.createElement('div'); d.className = 'ck glass'; d.innerHTML = '<p>May we count this visit with Google Analytics? It helps us improve the website.</p><button type="button" class="btn" data-ck="yes">Allow</button><button type="button" class="btn" data-ck="no">No thanks</button>'; document.body.append(d); d.addEventListener('click', e => { const a = e.target.dataset.ck; if (!a) return; try { localStorage.setItem('withu-count', a); } catch {} if (a === 'yes') load(); d.remove(); }); } }
self.SiteStart = start; start();
}
