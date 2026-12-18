const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Certificate gallery: click any preview to inspect the full certificate.
const certificateLightbox = document.getElementById('certificateLightbox');
if (certificateLightbox) {
  const lightboxImage = certificateLightbox.querySelector('img');
  const closeLightbox = () => {
    certificateLightbox.classList.remove('visible');
    certificateLightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lightboxImage.src = '';
  };
  document.querySelectorAll('[data-cert]').forEach(button => {
    button.addEventListener('click', () => {
      lightboxImage.src = button.dataset.cert;
      lightboxImage.alt = button.querySelector('img')?.alt || 'Certificate';
      certificateLightbox.classList.add('visible');
      certificateLightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    });
  });
  certificateLightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  certificateLightbox.addEventListener('click', event => {
    if (event.target === certificateLightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox();
  });
}


// Interactive glass tilt effect for project, certificate, skill and insight cards.
(() => {
  const cards = document.querySelectorAll(
    '.project-card, .certificate-card, .skill-card, .profile-card, .case-insight'
  );
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!finePointer.matches || reducedMotion.matches) return;

  cards.forEach(card => {
    let frame = null;

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      card.classList.remove('tilt-active');
      card.style.transform = '';
      card.style.removeProperty('--glare-x');
      card.style.removeProperty('--glare-y');
    };

    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 11;
      const rotateX = (0.5 - y) * 9;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.classList.add('tilt-active');
        card.style.transform =
          `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`;
        card.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
      });
    });

    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    card.addEventListener('blur', reset, true);
  });
})();
