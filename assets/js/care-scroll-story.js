import {careFrame,carePanelPosition,careTravel} from './care-scroll-progress.js';
// Progressive enhancement: normal document cards on phones / reduced motion.
(() => {
  const section=document.getElementById('care');
  const list=section?.querySelector('.cf-list');
  if(!list) return;
  const panels=[...list.children];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(min-width:768px) and (min-height:640px)');
  // 4 Nov (Shali, after Neko's phone scan explainer): phones run the same story in a stacked layout (photo on top,
  // tabs with one progress line, copy below). Short screens keep the document cards.
  const phone=matchMedia('(max-width:767px) and (min-height:560px)');
  const runway=document.createElement('div'),stage=document.createElement('div'),canvas=document.createElement('div');
  runway.className='care-runway';stage.className='care-stage';canvas.className='care-canvas';
  list.before(runway);runway.append(stage);stage.append(canvas);canvas.append(list);
  const labels=panels.map(p=>p.querySelector('.cf-t').textContent.trim());
  const navs=panels.map((panel,i)=>{
    panel.style.setProperty('--care-index',i);
    const nav=document.createElement('nav');nav.className='care-story-nav';nav.setAttribute('aria-label','Care services');
    labels.forEach((label,index)=>{
      const button=document.createElement('button');button.type='button';button.textContent=label;
      button.setAttribute('aria-pressed',String(index===i));button.setAttribute('aria-controls',panels[index].id);
      button.addEventListener('click',()=>{go(index);navs[index].children[index].focus({preventScroll:true});});
      nav.append(button);
    });
    panel.querySelector('.cf-body').prepend(nav);return nav;
  });
  let enabled=false,current=-1,frame=0,gutter=40;
  // 19 Nov (smoother scroll): a value is written only when it changes. Before, every scroll frame anywhere on the page
  // rewrote ~11 custom properties (one on the whole section), restyling Care even when it was far off screen.
  const written=new WeakMap();
  const put=(el,name,value)=>{let m=written.get(el);if(!m)written.set(el,m={});if(m[name]===value)return;m[name]=value;el.style.setProperty(name,value);};
  // ...and it is written on the element that uses it (photo, copy block, tab row), not on the whole panel / section, so
  // only that element is restyled. smooth-1119.css also stops these values inheriting into every child.
  const figs=panels.map(p=>p.querySelector('.cf-fig')||p),bodies=panels.map(p=>p.querySelector('.cf-body')||p);
  const forget=()=>[canvas,section,...panels,...figs,...bodies,...navs].forEach(el=>written.delete(el));
  const top=()=>runway.getBoundingClientRect().top+scrollY;
  function activate(index) {
    if(index===current)return;
    const focusInOld=current>=0&&panels[current].contains(document.activeElement);
    current=index;section.dataset.careActive=String(index);
    panels.forEach((panel,i)=>{
      panel.classList.toggle('care-current',i===index);panel.classList.toggle('care-past',i<index);
      panel.inert=enabled&&i!==index;
      if(enabled&&i!==index)panel.setAttribute('aria-hidden','true');else panel.removeAttribute('aria-hidden');
    });
    if(focusInOld)navs[index].children[index].focus({preventScroll:true});
  }
  function draw(){
    frame=0;if(!enabled||document.hidden)return;
    const state=careFrame((scrollY-top())/innerHeight,panels.length);
    const startScale=1-2*gutter/innerWidth;
    const isPhone=section.classList.contains('care-is-phone');
    put(canvas,'--care-scale',isPhone?'1':String(startScale+(1-startScale)*state.expansion));
    put(canvas,'--care-radius',isPhone?'0px':`${(1-state.expansion)*40}px`);
    const run=runway.offsetHeight-innerHeight;
    if(isPhone){const progress=String(Math.max(0,Math.min(1,run>0?(scrollY-top())/run:0)));navs.forEach(nav=>put(nav,'--care-progress',progress));} // only the phone tab line uses it
    // 17 Nov (Shali, mobile QC: blank copy and half-and-half photos mid-switch were confusing): phones switch in steps.
    // The scroll still decides which area is current; the photo then wipes in and the copy fades in (CSS transitions in
    // care-phone-steps-1117.css), so there is never an empty panel or two half photos.
    if(isPhone){
      const a=state.active;
      panels.forEach((panel,i)=>{put(figs[i],'--care-image-y',i<=a?'0%':'100%');put(bodies[i],'--care-copy-opacity',i===a?'1':'0');put(bodies[i],'--care-copy-offset','0px');});
      activate(a);return;
    }
    panels.forEach((panel,i)=>{
      put(figs[i],'--care-image-y',`${(1-state.images[i])*100}%`);
      // Phones: the old copy clears before the new copy arrives (Neko), so the two never sit on top of each other.
      const nextP=i<panels.length-1?state.images[i+1]:0,clamp=v=>Math.max(0,Math.min(1,v));
      const copy=isPhone?(i===0?1:clamp((state.images[i]-.55)/.45))*(1-clamp(nextP/.35)):state.opacity[i];
      put(bodies[i],'--care-copy-opacity',String(copy));
      put(bodies[i],'--care-copy-offset',`${(1-state.images[i])*18}px`);
    });
    activate(state.active);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
  function go(index){if(!enabled)return;window.scrollTo({top:top()+carePanelPosition(index)*innerHeight,behavior:'instant'});draw();}
  function fromHash(){const index=panels.findIndex(p=>'#'+p.id===location.hash);if(index>=0&&enabled)go(index);}
  function configure(){
    const wasEnabled=enabled;
    forget();gutter=parseFloat(getComputedStyle(section).getPropertyValue('--site-gutter'))||40;
    enabled=(desktop.matches||phone.matches)&&!reduced.matches;
    section.classList.toggle('care-is-pinned',enabled);
    section.classList.toggle('care-is-phone',enabled&&phone.matches);
    runway.style.setProperty('--care-runway-height',`${innerHeight*(1+careTravel(panels.length))}px`);
    // Long copy, browser zoom or large fonts must never be clipped in a pinned viewport.
    const fig=panels[0].querySelector('.cf-fig');
    const room=section.classList.contains('care-is-phone')?innerHeight-(fig?fig.getBoundingClientRect().height:innerHeight*.4)-36:innerHeight-128;
    if(enabled&&panels.some(p=>p.querySelector('.cf-body').getBoundingClientRect().height>room)){
      enabled=false;section.classList.remove('care-is-pinned','care-is-phone');
    }
    if(!enabled){
      runway.style.removeProperty('--care-runway-height');
      panels.forEach(p=>{p.inert=false;p.removeAttribute('aria-hidden');p.classList.remove('care-current','care-past');});
      canvas.style.removeProperty('--care-scale');canvas.style.removeProperty('--care-radius');
      [...panels,...figs,...bodies].forEach(p=>['--care-image-y','--care-copy-opacity','--care-copy-offset'].forEach(v=>p.style.removeProperty(v)));
      navs.forEach(nav=>nav.style.removeProperty('--care-progress'));
      delete section.dataset.careActive;current=-1;
    } else {current=-1;draw();if(!wasEnabled)fromHash();}
  }
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',configure);
  reduced.addEventListener('change',configure);desktop.addEventListener('change',configure);phone.addEventListener('change',configure);
  document.addEventListener('visibilitychange',schedule);addEventListener('hashchange',fromHash);
  document.addEventListener('click',event=>{
    if(!enabled||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const anchor=event.target.closest('a[href]');if(!anchor)return;
    const url=new URL(anchor.href,location.href);
    if(url.origin!==location.origin||url.pathname!==location.pathname)return;
    const index=panels.findIndex(p=>'#'+p.id===url.hash);if(index<0)return;
    event.preventDefault();event.stopImmediatePropagation();history.pushState(null,'',url.hash);go(index);
  },true);
  window.YLCareStory={land(id){const index=panels.findIndex(p=>p.id===id);if(!enabled||index<0)return false;go(index);return true;}};
  configure();document.fonts?.ready.then(configure);
})();
