// 18 Nov: assessment page hero (home-style, one screen tall). Men = overhead lounge shot (Higgsfield, bright morning light);
// Women / Children = their home Horizon portraits widened, until overhead versions exist. Phones get the portrait crops.
(() => {
  const img = document.querySelector('.dd-hero-scene img[data-hero-model]'); if (!img) return;
  const src = img.parentElement.querySelector('source');
  const H = '/assets/img/hands/';
  const set_ = {
    male: [`${H}model-men-wide-1600.webp?v=5`, `${H}model-men-wide-2560.webp?v=5`, `${H}model-men-700.webp?v=5`, `${H}model-men-1200.webp?v=2`], // 19 Nov: side profile like Women / Children (was overhead lounge)
    female: [`${H}model-women-wide-1600.webp?v=4`, `${H}model-women-wide-2560.webp?v=4`, `${H}model-women-700.webp?v=5`, `${H}model-women-1200.webp?v=2`],
    junior: [`${H}model-children-wide-1600.webp?v=4`, `${H}model-children-wide-2560.webp?v=4`, `${H}model-children-700.webp?v=5`, `${H}model-children-1200.webp?v=2`]
  };
  const set = () => {
    const tab = document.querySelector('[data-horizon-tab][aria-selected="true"]');
    const [w1, w2, p1, p2] = set_[tab ? tab.dataset.horizonTab : 'male'] || set_.male;
    if (img.getAttribute('src') === w2) return;
    img.src = w2; img.srcset = `${w1} 1600w, ${w2} 2560w`; if (src) src.srcset = `${p1} 700w, ${p2} 1200w`;
  };
  document.addEventListener('horizonchange', set); set();
})();
