(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu mobile */
  var btn = document.getElementById('menuBtn'), links = document.getElementById('navLinks');
  if (btn && links) {
    btn.addEventListener('click', function () { links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); }); });
  }

  /* Progression de lecture + ombre header + retour en haut */
  var bar = document.getElementById('progress'), header = document.querySelector('header.site'), toTop = document.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

  /* Scrollspy : section active dans le header + sommaire */
  var spyIds = ['accueil', 'a-propos', 'services', 'projets', 'expertise', 'parcours', 'contact'];
  var spyObs = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = e.target.id;
      document.querySelectorAll('[data-spy]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-spy') === id); });
      if (links) links.querySelectorAll('a').forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' }) : null;
  if (spyObs) spyIds.forEach(function (id) { var el = document.getElementById(id); if (el) spyObs.observe(el); });

  /* Révélation douce des blocs (désactivée si reduced-motion) */
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.card, .panel, .stat, .hero-side, .tl').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* Filtre des projets : Tous / Plugins QGIS / WebSIG */
  var fBtns = document.querySelectorAll('.filters button');
  var heads = { plugins: document.getElementById('proj-plugins-h'), websig: document.getElementById('proj-websig-h'), other: document.getElementById('proj-other-h') };
  function setFilter(f) {
    fBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === f)); });
    document.querySelectorAll('[data-cat]').forEach(function (el) {
      var show = (f === 'all') || (el.getAttribute('data-cat') === f);
      el.style.display = show ? '' : 'none';
    });
    if (heads.plugins) heads.plugins.style.display = (f === 'all' || f === 'plugins') ? '' : 'none';
    if (heads.websig) heads.websig.style.display = (f === 'all' || f === 'websig') ? '' : 'none';
    if (heads.other) heads.other.style.display = (f === 'all') ? '' : 'none';
  }
  fBtns.forEach(function (b) { b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); }); });

  /* Formulaire de contact (inchangé : API + repli WhatsApp) */
  function setStatus(msg, kind) {
    var el = document.getElementById('form-status'); if (!el) return;
    el.textContent = msg; el.className = ''; el.classList.add(kind);
  }
  function whatsappFallback(n, e2, t, b, m) {
    var txt = 'Bonjour Ibrahim, je vous contacte depuis votre portfolio.\nNom : ' + n + '\nEmail : ' + e2 + '\nProjet : ' + (t || 'non précisé') + '\nBudget : ' + (b || 'non précisé') + '\n\n' + m;
    return 'https://wa.me/22664095443?text=' + encodeURIComponent(txt);
  }
  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var g = function (id) { var el = document.getElementById(id); return el ? (el.value || '').trim() : ''; };
    var name = g('cf-name'), email = g('cf-email'), type = g('cf-project'), budget = g('cf-budget'), message = g('cf-message'), company = g('cf-company');
    if (!name || !email || !message) { setStatus('Merci de remplir le nom, l\'e-mail et le message.', 'error'); return; }
    var btnSub = document.getElementById('cf-submit'); if (btnSub) { btnSub.disabled = true; btnSub.textContent = 'Envoi en cours…'; }
    setStatus('Envoi en cours…', 'ok');
    fetch('/api/project-request', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, email: email, message: message, projectType: type, budget: budget, company: company })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok }; }); })
      .then(function (res) {
        if (btnSub) { btnSub.disabled = false; btnSub.textContent = 'Envoyer la demande'; }
        if (res.ok) { form.reset(); setStatus('Demande envoyée. Je vous réponds sous 48 h.', 'ok'); }
        else { setStatus('Envoi indisponible — écrivez-moi directement ou via WhatsApp : ' + whatsappFallback(name, email, type, budget, message), 'error'); }
      }).catch(function () {
        if (btnSub) { btnSub.disabled = false; btnSub.textContent = 'Envoyer la demande'; }
        setStatus('Connexion impossible — écrivez-moi directement ou via WhatsApp : ' + whatsappFallback(name, email, type, budget, message), 'error');
      });
  });
})();
