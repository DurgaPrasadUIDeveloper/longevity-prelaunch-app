// Scroll units are viewport heights. Expansion completes before any image enters.
const clamp=value=>Math.max(0,Math.min(1,value));
export const careTiming={intro:.55,hold:.4,transition:.8,between:.55,tail:.65};
export function careFrame(position,count=3){
 const {intro,hold,transition,between}=careTiming;
 const expansion=clamp((position+.5)/(intro+.5));
 const images=Array.from({length:count},(_,i)=>i===0?1:clamp((position-intro-hold-(i-1)*(transition+between))/transition));
 const opacity=images.map((p,i)=>{
  const entering=i===0?1:clamp((p-.4)/.6);
  return entering*(i<count-1?1-clamp(images[i+1]*2):1);
 });
 const active=images.reduce((n,p,i)=>p>=.5?i:n,0);
 return {expansion,images,opacity,active};
}
export function carePanelPosition(index){return index===0?careTiming.intro+.2:careTiming.intro+careTiming.hold+(index-1)*(careTiming.transition+careTiming.between)+careTiming.transition+.1;}
export function careTravel(count=3){return careTiming.intro+careTiming.hold+(count-1)*careTiming.transition+Math.max(0,count-2)*careTiming.between+careTiming.tail;}
