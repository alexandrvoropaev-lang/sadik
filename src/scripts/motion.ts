function initMotion() {
  document.documentElement.classList.add('js');

  const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  reveals.forEach((el) => {
    const index = Array.from(el.parentElement?.children ?? []).indexOf(el);
    el.style.setProperty('--reveal-delay', `${(index % 4) * 0.12}s`);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      parallax.forEach((el) => {
        el.style.transform = `translate3d(0, ${-y * Number(el.dataset.parallax)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
  }
}

initMotion();