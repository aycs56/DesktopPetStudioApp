/* Operable design only. Production integration follows visual confirmation. */
(() => {
  'use strict';
  const dropdown = document.querySelector('.tools-dropdown');
  const summary = dropdown.querySelector('summary');
  const close = () => { dropdown.open = false; };
  document.addEventListener('click', event => { if (!dropdown.contains(event.target)) close(); });
  dropdown.addEventListener('keydown', event => {
    if (event.key === 'Escape') { close(); summary.focus(); event.preventDefault(); }
  });
  dropdown.addEventListener('focusout', () => setTimeout(() => {
    if (!dropdown.contains(document.activeElement)) close();
  }, 0));
  const region = document.querySelector('.recommended-tools');
  const cards = [...region.querySelectorAll('.tool-card')];
  const dots = [...region.querySelectorAll('[data-tool-dot]')];
  const labels = {
    'zh-Hant': { title: '推薦工具', previous: '上一個工具', next: '下一個工具', show: '顯示', description: '輪播' },
    'zh-CN': { title: '推荐工具', previous: '上一个工具', next: '下一个工具', show: '显示', description: '轮播' },
    en: { title: 'Recommended tools', previous: 'Previous tool', next: 'Next tool', show: 'Show', description: 'carousel' }
  };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let hovered = false;
  let focused = false;
  let visible = false;
  let timer;
  const copy = () => labels[document.documentElement.lang] || labels.en;
  function updateLabels() {
    const text = copy();
    region.setAttribute('aria-label', text.title);
    region.setAttribute('aria-roledescription', text.description);
    region.querySelector('[data-tool-previous]').setAttribute('aria-label', text.previous);
    region.querySelector('[data-tool-next]').setAttribute('aria-label', text.next);
    dots.forEach((dot, n) => dot.setAttribute('aria-label', text.show + ' ' + cards[n].querySelector('h3').textContent));
  }
  function schedule() {
    clearInterval(timer);
    if (!motion.matches && !hovered && !focused && visible && !document.hidden) {
      timer = setInterval(() => show(index + 1), 3000);
    }
  }
  function show(next) {
    index = (next + cards.length) % cards.length;
    cards.forEach((card, n) => { card.hidden = n !== index; });
    dots.forEach((dot, n) => {
      if (n === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    region.querySelector('.tools-position').textContent = `${index + 1} / ${cards.length}`;
  }
  region.classList.add('tools-enhanced');
  region.querySelector('.tools-controls').hidden = false;
  region.querySelector('[data-tool-previous]').addEventListener('click', () => { show(index - 1); schedule(); });
  region.querySelector('[data-tool-next]').addEventListener('click', () => { show(index + 1); schedule(); });
  dots.forEach((dot, n) => dot.addEventListener('click', () => { show(n); schedule(); }));
  region.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; schedule(); } });
  region.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { hovered = false; schedule(); } });
  region.addEventListener('focusin', () => {
    focused = true;
    schedule();
  });
  region.addEventListener('focusout', () => setTimeout(() => {
    focused = region.contains(document.activeElement); schedule();
  }, 0));
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, { threshold: .2 }).observe(region);
  new MutationObserver(updateLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  show(0);
  updateLabels();
})();
