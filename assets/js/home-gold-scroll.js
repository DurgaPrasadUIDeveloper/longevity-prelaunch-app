// Restore the existing Yoda satin-gold black-hole model, driven only by scrolling.
const hero = document.getElementById('top');
const canvas = hero?.querySelector('.home-gold-canvas');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let render = null, state = {p:0,width:280,opacity:0}, loading = false;
async function mount() {
  if (loading || reduced.matches || !canvas || innerWidth < 768) return; // 4 Nov: no gold symbol on phones
  loading = true;
  try {
    const THREE = await import('three');
    const {createYodaBronze,MODEL_WIDTH} = await import('/assets/js/yoda-bronze-model.js?v=2');
    const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
    renderer.setClearColor(0,0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const model = createYodaBronze(renderer);
    const camera = new THREE.PerspectiveCamera(32,1,.1,20000);
    let oldW=0,oldH=0;
    render = () => {
      if (document.hidden || reduced.matches || state.opacity <= 0) return;
      const w=hero.clientWidth,h=hero.clientHeight;
      if(w!==oldW||h!==oldH) {
        oldW=w;oldH=h;renderer.setSize(w,h,false);camera.aspect=w/h;
        camera.position.set(0,0,h/(2*Math.tan(THREE.MathUtils.degToRad(16))));camera.updateProjectionMatrix();
      }
      const scale=state.width/MODEL_WIDTH;
      model.logo.scale.setScalar(scale);
      model.logo.position.set(0,-h*.1*(1-Math.min(1,state.p/.5)),0);
      model.logo.rotation.set(.12*(1-state.p),-.48*(1-state.p),.08*(1-state.p));
      model.syncLighting(scale);
      renderer.render(model.scene,camera);
      hero.dataset.goldRenderer='live';
    };
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();render=null;hero.dataset.goldRenderer='fallback';});
    canvas.addEventListener('webglcontextrestored',()=>{loading=false;renderer.dispose();model.dispose();mount();});
    render();
  } catch(error) { hero.dataset.goldRenderer='fallback'; }
}
if(hero&&canvas) {
  hero.addEventListener('yodaheroprogress',event=>{state=event.detail;if(!loading) mount();render?.();});
  document.addEventListener('visibilitychange',()=>render?.());
  // Warm up the model after the opening page has painted, without a render loop.
  if('requestIdleCallback' in window) requestIdleCallback(mount,{timeout:1800});
  else setTimeout(mount,700);
}
