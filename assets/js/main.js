(function () {
  var btn = document.getElementById('menuBtn');
  var links = document.getElementById('navLinks');
  if (btn && links) btn.addEventListener('click', function () { links.classList.toggle('open'); });

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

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
