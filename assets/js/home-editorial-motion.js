// Masked heading reveals and bounded image depth, without scroll interception.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  const headings = document.querySelectorAll('#care .cf-h,#care .cf-t,#programs .pg-h,#myhealth .mh-h,#about h2,#faq .faq-h,#final-cta .fc-h,#beyond .bh-h');
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      reveal.unobserve(entry.target);
    });
  }, {rootMargin:'0px 0px -8% 0px',threshold:0});
  function watch(element) {
    if(element.getBoundingClientRect().top < innerHeight * .92) element.classList.add('is-revealed');
    else reveal.observe(element);
  }
  headings.forEach(heading => {
    const label = heading.textContent.replace(/\s+/g,' ').trim();
    heading.setAttribute('aria-label',label);
    const walker = document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    const nodes=[];let node;
    while((node=walker.nextNode())) nodes.push(node);
    let index=0;
    nodes.forEach(text => {
      const fragment=document.createDocumentFragment();
      text.textContent.split(/(\s+)/).filter(Boolean).forEach(word => {
        if(/^\s+$/.test(word)) { fragment.appendChild(document.createTextNode(word));return; }
        const mask=document.createElement('span'),inner=document.createElement('span');
        mask.className='neo-word-mask';mask.setAttribute('aria-hidden','true');
        inner.className='neo-word';inner.style.setProperty('--word-index',String(index++));inner.textContent=word;
        mask.appendChild(inner);fragment.appendChild(mask);
      });
      text.replaceWith(fragment);
    });
    heading.classList.add('neo-words');watch(heading);
  });
  document.querySelectorAll('#care .cf-d,#care .cf-chips,#care .cf-register,#care .cf-intro,#programs .pg-intro,#myhealth .mh-lead,#about article,#faq .faq-item').forEach((element,i)=>{
    element.classList.add('neo-enter');element.style.setProperty('--entry-delay',`${Math.min(i%3,2)*65}ms`);watch(element);
  });
  const figures=[...document.querySelectorAll('#care .cf-fig')];
  figures.forEach(watch);
  const closing=document.getElementById('final-cta');
  const active=new Set();let frame=0;
  function draw() {
    frame=0;
    if(reduced.matches||document.hidden) return;
    active.forEach(element=>{
      const rect=element.getBoundingClientRect();
      const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)));
      if(element===closing) element.style.setProperty('--neo-close-scale',String(1.08-.08*progress));
      else element.style.setProperty('--neo-image-y',`${(progress-.5)*(innerWidth<768?24:56)}px`);
    });
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(draw);}
  const visibility=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){active.add(entry.target);entry.target.setAttribute('data-parallax-active','');}
      else {active.delete(entry.target);entry.target.removeAttribute('data-parallax-active');}
    });schedule();
  });
  [...figures,closing].filter(Boolean).forEach(element=>visibility.observe(element));
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  document.addEventListener('visibilitychange',schedule);
  function syncMotion(){root.classList.toggle('home-motion-enabled',!reduced.matches);schedule();}
  reduced.addEventListener('change',syncMotion);syncMotion();
  const rail=document.querySelector('#beyond .bh-list-8');
  rail?.addEventListener('keydown',event=>{
    if(event.target!==rail||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    const step=rail.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap);
    const left=event.key==='Home'?0:event.key==='End'?rail.scrollWidth:rail.scrollLeft+(event.key==='ArrowRight'?step:-step);
    rail.scrollTo({left,behavior:reduced.matches?'instant':'smooth'});
  });
})();
