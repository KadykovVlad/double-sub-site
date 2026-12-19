// Lightweight product demo and progressive scroll reveal.
(() => {
  const stage = document.querySelector('.stage');
  if (stage) {
    const subs = stage.querySelector('.subs');
    const data = JSON.parse(stage.dataset.demo);
    let i = 0;
    const w = (pair) => `<span class="w" tabindex="0">${pair[0]}<span class="tip" role="tooltip">${pair[1]}</span></span>`;
    const draw = () => {
      const { top, bottom } = data[i];
      subs.querySelector('.top').innerHTML = top.map((p) => (Array.isArray(p) ? w(p) : p)).join('');
      subs.querySelector('.bottom').textContent = bottom;
    };
    draw();
    stage.classList.add('demo');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = false;
    let timer;
    const stop = () => { if (timer) clearTimeout(timer); timer = null; };
    const tick = () => {
      stop();
      if (paused || document.hidden || reduced) return;
      timer = setTimeout(() => {
        subs.classList.add('swap');
        setTimeout(() => {
          i = (i + 1) % data.length;
          draw();
          subs.classList.remove('swap');
          tick();
        }, 300);
      }, 4200);
    };
    const pause = () => { paused = true; stop(); stage.classList.remove('demo'); };
    const resume = () => { paused = false; stage.classList.add('demo'); tick(); };
    stage.addEventListener('pointerenter', pause);
    stage.addEventListener('pointerleave', resume);
    stage.addEventListener('focusin', pause);
    stage.addEventListener('focusout', resume);
    document.addEventListener('visibilitychange', tick);
    tick();
  }

  const revealTargets = [
    '.hero-copy', '.hero-visual', '.split > div', '.head', '.steps li',
    '.card', '.plan', '.three > div', '.faq details', '.final .wrap'
  ].flatMap((selector) => [...document.querySelectorAll(selector)]);
  if (!revealTargets.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('motion-ready');
  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    if (el.matches('.steps li, .card, .plan, .three > div')) {
      el.dataset.revealDelay = String((index % 4));
    }
  });
  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach((el) => observer.observe(el));
})();
