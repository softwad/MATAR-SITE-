// MATAR CORPORATION — scripts principaux
document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Apparition au scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Compteurs animés (bandeau chiffres)
  const counters = document.querySelectorAll('.stat .num[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = Math.max(1, Math.round(target / 60));
      const tick = () => {
        current += step;
        if (current >= target) { el.textContent = target + suffix; return; }
        el.textContent = current + suffix;
        requestAnimationFrame(tick);
      };
      tick();
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObserver.observe(el));

  // Formulaire de contact -> ouverture du client mail (site 100% statique)
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = encodeURIComponent(`[Site web] ${d.get('subject') || 'Demande de contact'} — ${d.get('name')}`);
      const body = encodeURIComponent(
        `Nom : ${d.get('name')}\nSociété : ${d.get('company') || '-'}\nE-mail : ${d.get('email')}\nTéléphone : ${d.get('phone') || '-'}\n\nMessage :\n${d.get('message')}`
      );
      window.location.href = `mailto:matar@matarcorp.com?subject=${subject}&body=${body}`;
      const note = document.querySelector('#form-feedback');
      if (note) note.textContent = 'Votre logiciel de messagerie va s’ouvrir avec votre message pré-rempli.';
    });
  }

  // Année automatique dans le pied de page
  document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());
});
