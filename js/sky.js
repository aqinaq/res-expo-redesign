// The site follows the real sun over Astana. The clock button previews other times of day.
// one span per letter, so labels can move letter by letter; the button itself keeps the full name for screen readers
window.letters=s=>`<span class="ls" aria-hidden="true">${[...s].map(c=>`<b>${c}</b>`).join('')}</span>`;
window.Sky=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rad=Math.PI/180;let flip=false;
function sun(t){ // altitude of the sun in degrees, and whether it is morning
 const d=t/864e5-10957.5,g=(357.529+.98560028*d)*rad,L=(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))*rad,e=23.439*rad,dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L));
 let H=((18.697374558+24.06570982441908*d)*15+71.43)*rad-ra;H=Math.atan2(Math.sin(H),Math.cos(H));const la=51.13*rad;
 return{alt:Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(H))/rad,am:H<0}}
const real=(t=Date.now())=>sun(t).alt>0?'dawn':'dusk'; // light while the sun is up, dark when it is down
const clock=()=>new Date(Date.now()+5*36e5).toISOString().slice(11,16); // Kazakhstan is UTC+5
const now=()=>flip?(real()=='dawn'?'dusk':'dawn'):real();
function paint(){const s=now(),r=document.documentElement;if(r.dataset.sky!=s){r.dataset.sky=s;window.Globe?.redraw()}
 const b=document.getElementById('sky');if(b&&window.TEXT){const T=TEXT[r.lang]||TEXT.en;const label=flip?T.skyNames[s]:`${T.astana} ${clock()}`;if(b.dataset.s!=label){b.dataset.s=label;b.innerHTML='<i></i>'+letters(label);window.Pal?.measure()}b.title=T.skyHint;b.setAttribute('aria-label',`${flip?T.skyNames[s]:T.astana+' '+clock()+', '+T.skyNames[s]}. ${T.skyHint}`)}}
document.addEventListener('click',e=>{if(!e.target.closest('#sky'))return;flip=!flip;paint()});
paint();setInterval(paint,2e4);return{paint,now,real,sun,calm}})();
