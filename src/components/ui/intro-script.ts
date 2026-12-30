// Runs before the first paint. The page content itself is never hidden or delayed.
export const introInitScript = `(function(){
  try {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && window.sessionStorage.getItem('cm-intro-seen-v1') !== '1') {
      window.sessionStorage.setItem('cm-intro-seen-v1', '1');
      document.documentElement.setAttribute('data-cm-intro', 'active');
    }
  } catch (e) {}
})();`;
