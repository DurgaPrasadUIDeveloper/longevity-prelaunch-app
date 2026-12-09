(() => {
  'use strict';
  const cards = [...document.querySelectorAll('[data-pathway]')];
  const horizonTabs = [...document.querySelectorAll('[data-horizon-tab]')];
  const horizonContent = [...document.querySelectorAll('[data-horizon-content]')];
  const horizonPanel = document.getElementById('horizon-assessment-content');
  const juniorPanel = document.getElementById('junior-assessment-content');
  const heroTitle = document.getElementById('diagnostics-title');
  const heroLead = document.querySelector('.dd-hero .dd-lead');
  const heroFacts = document.querySelector('.dd-hero .dd-facts');
  const adultFacts = heroFacts.innerHTML;
  const adultIntro = document.querySelector('[data-pathway-intro]').textContent;
  const pathwayCopy = {
    male: {title: 'Horizon for Men.', lead: 'All nine areas, with a focus on prostate health. About 150 minutes.'},
    female: {title: 'Horizon for Women.', lead: 'All nine areas, plus menstrual, menopausal and bone health, and mammography where appropriate. About 150 minutes.'},
    junior: {title: 'Horizon for Children.', lead: 'Horizon for Children brings CogniLearn blood and genetic assessment together with growth, posture, movement, vision, hearing and dental checks. Testing is guided by clinical review, with results explained by your care team.'}
  };
  function choosePathway(value, updateURL = false, destination = 'stations') {
    const selectedPathway = ['male', 'female', 'junior'].includes(value) ? value : 'male';
    const junior = selectedPathway === 'junior';
    document.body.dataset.horizonPathway = selectedPathway;
    horizonPanel.hidden = junior;
    juniorPanel.hidden = !junior;
    document.querySelectorAll('[data-adult-only]').forEach(element => { element.hidden = junior; });
    heroTitle.textContent = pathwayCopy[selectedPathway].title;
    heroLead.textContent = pathwayCopy[selectedPathway].lead;
    document.title = pathwayCopy[selectedPathway].title.replace(/\.$/, '') + ' | Yoda Longevity';
    document.querySelector('[data-pathway-intro]').textContent = junior
      ? 'Six assessment areas, guided by your child’s clinical needs. Every completed report is reviewed with you.'
      : adultIntro;
    document.querySelectorAll('[data-switch-pathway]').forEach(link => {
      link.hidden = link.dataset.switchPathway === selectedPathway;
    });
    heroFacts.innerHTML = junior ? '<div><dt>Ages 7 to 17</dt><dd>Children and teenagers</dd></div><div><dt>About 150 minutes</dt><dd>Assessment duration</dd></div><div><dt>Development review</dt><dd>By a developmental paediatrician</dd></div>' : adultFacts;
    document.querySelector('.dd-next [data-register]').dataset.interest = {male: 'Male Horizon', female: 'Female Horizon', junior: 'Junior Horizon Care'}[selectedPathway];
    const headerRegister = document.getElementById('open-register-hdr'); // 3 Nov: the shared homepage header's Register button
    if (headerRegister) headerRegister.dataset.interest = {male: 'Male Horizon', female: 'Female Horizon', junior: 'Junior Horizon Care'}[selectedPathway];
    cards.forEach(card => {
      const selected = card.dataset.pathway === selectedPathway;
      card.hidden = !selected;
      card.classList.toggle('is-selected', selected);

    });
    horizonTabs.forEach(tab => {
      const selected = tab.dataset.horizonTab === selectedPathway;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    horizonContent.forEach(content => { content.hidden = content.dataset.horizonContent !== selectedPathway; });
    if (!junior) horizonPanel.setAttribute('aria-labelledby', 'horizon-tab-' + selectedPathway);
    document.dispatchEvent(new Event('horizonchange'));
    if (updateURL) {
      const url = new URL(location.href);
      url.searchParams.set('pathway', selectedPathway);
      url.hash = destination;
      history.replaceState(null, '', url);
    }
  }
  document.querySelectorAll('[data-switch-pathway]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      choosePathway(link.dataset.switchPathway, true);
      document.getElementById('horizon-tab-' + link.dataset.switchPathway)?.focus({preventScroll: true});
      document.getElementById('stations')?.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    });
  });
  horizonTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => choosePathway(tab.dataset.horizonTab, true));
    tab.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % horizonTabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index + horizonTabs.length - 1) % horizonTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = horizonTabs.length - 1;
      else return;
      event.preventDefault();
      choosePathway(horizonTabs[nextIndex].dataset.horizonTab, true);
      horizonTabs[nextIndex].focus({preventScroll: true});
    });
  });
  choosePathway(new URLSearchParams(location.search).get('pathway'));
  addEventListener('popstate', () => choosePathway(new URLSearchParams(location.search).get('pathway')));


})();
