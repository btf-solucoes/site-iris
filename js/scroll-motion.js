/* Progressive enhancement: content remains visible without JavaScript. */
(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const targets = document.querySelectorAll('#conteudo > .iris-section .intro-heading, #conteudo > .iris-section .intro-card, #conteudo > .iris-section .feature-card, #conteudo > .iris-section .demo-real-figure, #conteudo > .iris-section .learning-art, #conteudo > .iris-section .plans-preview');
  const active = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches || entry.target.contains(document.activeElement)) continue;
      const animation = entry.target.animate(
        [{opacity:.72, transform:'translateY(16px)'},{opacity:1, transform:'translateY(0)'}],
        {duration:650,easing:'cubic-bezier(.2,.65,.3,1)'}
      );
      active.add(animation);
      animation.onfinish = animation.oncancel = () => active.delete(animation);
    }
  }, {threshold:0.08});
  targets.forEach(target => observer.observe(target));
  const stop = () => { if (motion.matches) { observer.disconnect(); active.forEach(a => a.cancel()); } };
  if (motion.addEventListener) motion.addEventListener('change',stop);
  document.addEventListener('focusin',event => {
    active.forEach(a => { if (a.effect && a.effect.target.contains(event.target)) a.cancel(); });
  });
})();
