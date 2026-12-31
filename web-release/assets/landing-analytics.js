(() => {
  if (document.documentElement.hidden) return;
  const ctas = [...document.querySelectorAll('[data-cta]')];
  const choice = document.querySelector('#analytics-choice');
  const optedOutKey = 'vb.landing.analytics.off';
  const privacyPreference = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  let optedOut = privacyPreference;
  try { optedOut ||= localStorage.getItem(optedOutKey) === '1'; } catch {}
  let observer;
  let visit;
  let seen;
  const device = matchMedia('(pointer: coarse), (max-width: 600px)').matches ? 'mobile' : 'desktop';

  function record(kind, section = '', x = -1, y = -1) {
    const key = [kind, section, x, y].join(':');
    if (!visit || seen.has(key)) return;
    const body = JSON.stringify({ visit, device, kind, section, x, y });
    seen.add(key);
    if (!navigator.sendBeacon?.('/api/landing-events', new Blob([body], { type: 'application/json' }))) {
      fetch('/api/landing-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true })
        .catch(() => {});
    }
  }

  function updateTracking() {
    observer?.disconnect();
    visit = optedOut ? null : crypto.randomUUID();
    seen = new Set();
    choice.hidden = privacyPreference;
    choice.textContent = optedOut ? 'Analitikanı aktiv et' : 'Analitikanı söndür';
    ctas.forEach(a => { a.href = visit ? '/api/whatsapp?ref=' + visit.replaceAll('-', '').slice(0, 12) : '/api/whatsapp'; });
    if (!visit) return;
    record('visit');
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .55) continue;
        const cta = entry.target.dataset.cta;
        record(cta ? 'cta_seen' : 'section_seen', cta || entry.target.id);
        observer.unobserve(entry.target);
      }
    }, { threshold: .55 });
    document.querySelectorAll('#feed > section, [data-cta]').forEach(el => observer.observe(el));
  }

  document.addEventListener('click', event => {
    if (!visit) return;
    const cta = event.target.closest('[data-cta]')?.dataset.cta;
    if (cta) record('cta_click', cta);
    if (!event.detail) return;
    const section = event.target.closest('#feed > section');
    if (!section) return;
    const box = section.getBoundingClientRect();
    const cell = (pos, start, size) => Math.max(0, Math.min(9, Math.floor(10 * (pos - start) / size)));
    record('click', section.id, cell(event.clientX, box.left, box.width), cell(event.clientY, box.top, box.height));
  }, { capture: true });
  choice.addEventListener('click', () => {
    optedOut = !optedOut;
    try { localStorage.setItem(optedOutKey, optedOut ? '1' : '0'); } catch {}
    updateTracking();
  });
  if (typeof crypto.randomUUID === 'function') updateTracking();
})();
