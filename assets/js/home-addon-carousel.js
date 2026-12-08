// One visible card; native swipe, keyboard controls, and pausable on-screen playback.
(() => {
 const section=document.getElementById('beyond'),gallery=section?.querySelector('.yl-addon-gallery');
 if(!gallery)return;
 const cards=[...gallery.children],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,timer=0,settle=0,visible=false,hovered=false,focused=false,paused=reduced.matches,renderedPause=null;
 gallery.setAttribute('aria-roledescription','carousel');
 const controls=document.createElement('div');controls.className='bh-carousel-controls';
 const dots=document.createElement('div');dots.className='bh-carousel-dots';dots.setAttribute('role','group');dots.setAttribute('aria-label','Choose an optional test');
 const toggle=document.createElement('button');toggle.type='button';toggle.className='bh-carousel-toggle';
 const status=document.createElement('span');status.className='sr-only';status.setAttribute('aria-live','polite');
 const buttons=cards.map((card,i)=>{
  const button=document.createElement('button');button.type='button';button.className='bh-carousel-dot';button.setAttribute('aria-label',`Show ${card.querySelector('h3').textContent}`);
  button.addEventListener('click',()=>{paused=true;go(i,true);});dots.append(button);return button;
 });
 controls.append(dots,toggle);gallery.after(controls,status);
 function playing(){return !paused&&!reduced.matches&&visible&&!hovered&&!focused&&!document.hidden;}
 function refresh(){
  clearTimeout(timer);timer=0;
  if(renderedPause!==paused){
  renderedPause=paused;
  toggle.setAttribute('aria-label',paused?'Play optional tests slideshow':'Pause optional tests slideshow');
  toggle.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3"/></svg>';
  }
  if(playing())timer=setTimeout(()=>go((index+1)%cards.length),5000);
 }
 function select(next,announce=false){
  index=next;
  buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
  cards.forEach((card,i)=>{card.inert=i!==index;card.setAttribute('aria-hidden',String(i!==index));});
  if(announce)status.textContent=`${index+1} of ${cards.length}: ${cards[index].querySelector('h3').textContent}`;
  refresh();
 }
 function go(next,announce=false){
  const wrapped=(next+cards.length)%cards.length;
  gallery.scrollTo({left:wrapped*gallery.clientWidth,behavior:reduced.matches||Math.abs(wrapped-index)>1?'instant':'smooth'});
  select(wrapped,announce);
 }
 toggle.addEventListener('click',()=>{paused=!paused;refresh();});
 gallery.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();paused=true;
  const next=event.key==='Home'?0:event.key==='End'?cards.length-1:index+(event.key==='ArrowRight'?1:-1);
  // Keep focus on the carousel while the old slide becomes inert.
  gallery.focus({preventScroll:true});go(next,true);
 });
 gallery.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>select(Math.max(0,Math.min(cards.length-1,Math.round(gallery.scrollLeft/gallery.clientWidth)))),140);},{passive:true});
 gallery.addEventListener('pointerdown',()=>{paused=true;refresh();},{passive:true});
 gallery.addEventListener('mouseenter',()=>{hovered=true;refresh();});gallery.addEventListener('mouseleave',()=>{hovered=false;refresh();});
 section.addEventListener('focusin',()=>{focused=gallery.contains(document.activeElement);refresh();});section.addEventListener('focusout',()=>{requestAnimationFrame(()=>{focused=gallery.contains(document.activeElement);refresh();});});
 document.addEventListener('visibilitychange',refresh);
 reduced.addEventListener('change',()=>{paused=true;refresh();});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh();},{threshold:.3}).observe(gallery);
 new ResizeObserver(()=>{gallery.scrollTo({left:index*gallery.clientWidth,behavior:'instant'});}).observe(gallery);
 select(0);
})();
