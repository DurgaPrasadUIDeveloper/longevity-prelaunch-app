// Every assessment stays in the document. Scrolling updates the navigation only.
(() => {
  'use strict';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-horizon-carousel]').forEach(root => {
    const nav = root.querySelector('.dd-station-nav');
    const tabs = [...root.querySelectorAll('[data-station]')];
    const panels = [...root.querySelectorAll('[data-station-panel]')];
    if (!nav || !tabs.length || tabs.length !== panels.length) return;
    let current = -1;
    let frame = 0;
    nav.removeAttribute('role');
    nav.setAttribute('aria-label', 'Assessment areas');
    tabs.forEach((tab, index) => {
      tab.removeAttribute('role');
      tab.removeAttribute('aria-selected');
      tab.tabIndex = 0;
      panels[index].hidden = false;
      panels[index].setAttribute('role', 'region');
      const heading = panels[index].querySelector('h3');
      panels[index].setAttribute('aria-labelledby', heading?.id || tab.id);
      panels[index].tabIndex = -1;
    });
    function select(index) {
      if (index === current) return;
      current = index;
      tabs.forEach((tab, i) => {
        if (i === current) tab.setAttribute('aria-current', 'location');
        else tab.removeAttribute('aria-current');
      });
      // Keep the current area visible in the compact mobile rail without moving the page.
      if (nav.scrollWidth > nav.clientWidth) {
        const link = tabs[current];
        nav.scrollTo({left: link.offsetLeft - nav.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'instant'});
      }
    }
    function update() {
      frame = 0;
      if (root.hidden || !root.getClientRects().length) return;
      const rail = root.querySelector('.dd-station-toolbar');
      const navBottom = document.querySelector('.dd-nav')?.getBoundingClientRect().bottom || 0;
      const railBottom = getComputedStyle(rail).position === 'sticky' && innerWidth < 1200 ? rail.getBoundingClientRect().bottom : 0;
      const line = Math.max(innerHeight * .4, navBottom + 36, railBottom + 24);
      let index = 0;
      panels.forEach((panel, i) => { if (panel.getBoundingClientRect().top <= line) index = i; });
      select(index);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', event => {
        event.preventDefault();
        const url = new URL(location.href);
        url.hash = panels[index].id;
        history.replaceState(null, '', url);
        panels[index].scrollIntoView({block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth'});
        panels[index].focus({preventScroll: true});
        select(index);
      });
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        tabs[next].focus({preventScroll: true});
        tabs[next].click();
      });
    });
    const selectHash = () => {
      const index = panels.findIndex(panel => '#' + panel.id === location.hash);
      if (index >= 0) select(index);
      else schedule();
    };
    select(0);
    selectHash();
    addEventListener('scroll', schedule, {passive: true});
    addEventListener('resize', schedule);
    addEventListener('hashchange', selectHash);
    addEventListener('popstate', selectHash);
    document.addEventListener('horizonchange', schedule);
    addEventListener('load', schedule);
  });
})();
