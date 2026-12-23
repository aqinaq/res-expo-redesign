// Motion: smooth scroll, stripe page wipe, reveals, counters, steppe.
window.Motion=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=(s,r=document)=>[...r.querySelectorAll(s)],W=ms=>new Promise(r=>setTimeout(r,ms));
let lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({lerp:.095,wheelMultiplier:1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const jump=y=>{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}scrollTo({top:y,behavior:'instant'})};
const topOf=e=>e.getBoundingClientRect().top+scrollY-58;
const to=y=>{if(lenis){lenis.resize();lenis.scrollTo(y,{duration:1.3,easing:t=>1-Math.pow(1-t,4)})}else scrollTo({top:y,behavior:calm?'instant':'smooth'})};

// Page change: the eight stripes of the logo close and open again.
const wipeEl=document.createElement('div');wipeEl.id='wipe';wipeEl.setAttribute('aria-hidden','true');wipeEl.innerHTML='<i></i>'.repeat(8);document.body.append(wipeEl);
let phase=0;
async function wipe(change){
 if(calm)return change();
 if(phase==1)return;               // still closing: the newest address is read when it has closed
 if(phase==2)return change();      // already covered
 phase=1;const s=[...wipeEl.children],run=(a,b,o)=>s.map((e,i)=>{e.style.transformOrigin=o;return e.animate([{transform:`scaleY(${a})`},{transform:`scaleY(${b})`}],{duration:380,delay:i*32,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'})});
 run(0,1,'bottom');await W(640);phase=2;try{change()}finally{await W(90);phase=0;run(1,0,'top')}
}

// Things that wake up when they enter the screen.
const io=!calm&&'IntersectionObserver'in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);wake(e.target)}},{rootMargin:'0px 0px -8% 0px',threshold:0}):null;
function wake(el){
 if(el.dataset.n)return count(el);
 el.classList.add('in');setTimeout(()=>el.classList.remove('rv','in','rt','ru','rc','rp','rw','rr','rf'),el.id=='field'?2900:2000)}
function count(el){
 const full=el.dataset.n,m=full.match(/\d[\d\s,.]*\d|\d/);delete el.dataset.n;const raw=m[0],dec=(raw.match(/\.(\d+)$/)||[,''])[1].length,end=parseFloat(raw.replace(/[\s,]/g,'')),sep=(raw.match(/\d([\s,])\d{3}/)||[])[1]||'',t0=performance.now();
 const step=t=>{if(!el.isConnected)return;const k=Math.min(1,(t-t0)/1300),v=end*(1-Math.pow(1-k,4));if(k==1){el.textContent=full;return}
  let s=v.toFixed(dec);if(sep)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,sep);el.textContent=full.replace(raw,s);requestAnimationFrame(step)};requestAnimationFrame(step)}
function scan(root,quiet){
 $$('.title h1,.title h2,.split h2',root).forEach(h=>{if(h.children.length==0&&/\p{L}\+$/u.test(h.textContent))h.innerHTML=`<span class="tw">${h.textContent.slice(0,-1)}</span><span class="plus">+</span>`});
 if(!io||quiet)return;
 const add=(sel,kind)=>$$(sel,root).forEach(e=>{const row=[...e.parentNode.children].indexOf(e);e.style.setProperty('--i',Math.min(row,7));e.classList.add('rv',kind);io.observe(e)});
 add('.title','rt');add('.ev>img,.mosaic button,.split:not(.hero)>img','rc');add('.lgs>*','rp');add('.b2b,.demo','rw');add('.rail figure','rr');add('#field','rf');
 $$('.grid,.strips,.mosaic,.rail,.calc,.field,.split:not(.hero)>div,.sea>.col,details,form',root).forEach(e=>{if(!e.classList.contains('rv')){e.classList.add('rv','ru');io.observe(e)}});
 $$('#field i',root).forEach((e,i)=>e.style.setProperty('--d',(i*7%43)*14+i*1.6+'ms'));
 $$('.num .big,.lead .big,.ev .big',root).forEach(e=>{const t=e.textContent;if(/\d/.test(t)&&!/^20\d\d$/.test(t.trim())){e.dataset.n=t;io.observe(e)}})}

// Steppe above the footer: grass and wild tulips that lean away from the pointer.
const cv=document.getElementById('steppe'),cx=cv.getContext('2d');let G=[],w=0,h=0,grow=0,seen=false,mx=-999,lx=0,push=0,run=false;
function plant(){const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;R();R();
 G=Array.from({length:Math.min(520,Math.round(w/2.6))},()=>({x:R()*w,l:(.36+.5*R())*h,b:R()*6.3,c:['#0b2e26','#0b2e26','#14513a','#1f7a4d','#5fae5a'][R()*5|0],t:0,k:0}));
 G.sort((a,b)=>b.l-a.l);G.forEach((g,i)=>{if(i%(w<700?17:23)==4){g.t=['#d9422e','#f0b429','#e8643c'][i%3];g.l=h*(.55+.25*R());g.c='#1f7a4d'}});}
function blow(t){cx.clearRect(0,0,w,h);push*=.94;grow=calm?1:Math.min(1,grow+.014);const e=1-Math.pow(1-grow,3);
 for(const g of G){const dx=g.x-mx,near=Math.exp(-dx*dx/9000),want=near*(Math.sign(dx)*26+push);g.k+=(want-g.k)*.09;
  const wind=calm?6:Math.sin(t/1100+g.x/170)*9+Math.sin(t/430+g.b)*2.5,l=g.l*e,tx=g.x+(wind+g.k)*(l/h)*1.7,ty=h-l+Math.abs(g.k)*.25;
  cx.beginPath();cx.moveTo(g.x-2,h);cx.quadraticCurveTo(g.x,h-l*.55,tx,ty);cx.quadraticCurveTo(g.x+2,h-l*.5,g.x+2.4,h);cx.fillStyle=g.c;cx.fill();
  if(g.t){const z=8*e;cx.save();cx.translate(tx,ty);cx.rotate((wind+g.k)/70);cx.beginPath();cx.moveTo(0,z);cx.bezierCurveTo(-z*1.3,z*.7,-z,-z*.7,-z*.8,-z*1.3);cx.lineTo(-z*.3,-z*.5);cx.lineTo(0,-z*1.5);cx.lineTo(z*.3,-z*.5);cx.lineTo(z*.8,-z*1.3);cx.bezierCurveTo(z,-z*.7,z*1.3,z*.7,0,z);cx.fillStyle=g.t;cx.fill();cx.restore()}}
 if(seen&&!calm)requestAnimationFrame(blow);else run=false}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen&&!run){run=true;requestAnimationFrame(blow)}}).observe(cv);
addEventListener('resize',()=>{if(cv.clientWidth!=w){plant();if(calm)blow(0)}});plant();
addEventListener('pointermove',e=>{const y=cv.getBoundingClientRect();mx=e.clientY>y.top-60&&e.clientY<y.bottom+60?e.clientX:-999;push=Math.max(-40,Math.min(40,push+(e.clientX-lx)*.25));lx=e.clientX},{passive:true});
// Opening and closing.
const ease='cubic-bezier(.2,.7,.1,1)';
function fold(el,show){if(calm){el.hidden=!show;return}if(!show&&el.hidden)return;el.getAnimations().forEach(a=>a.cancel());el.hidden=false;const h=el.offsetHeight,f=[{height:'0px',opacity:0,overflow:'clip'},{height:h+'px',opacity:1,overflow:'clip'}];const a=el.animate(show?f:f.reverse(),{duration:show?650:380,easing:ease});if(!show)a.onfinish=()=>{el.hidden=true};lenis?.resize()}
function swap(el,change){if(calm)return change();el.animate([{opacity:1},{opacity:0,translate:'0 -10px'}],{duration:160,fill:'forwards'}).onfinish=e=>{change();e.target.cancel();el.animate([{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}],{duration:480,easing:ease})}}
const cascade=el=>{if(!calm)[...el.children].slice(0,16).forEach((c,i)=>c.animate([{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}],{duration:480,delay:i*45,easing:ease,fill:'backwards'}))};
const slide=(el,n)=>{if(!calm)el.animate([{opacity:0,translate:n*70+'px 0'},{opacity:1,translate:'0 0'}],{duration:420,easing:ease})};
async function zoom(from,img){if(calm)return;const a=from.getBoundingClientRect();try{await img.decode()}catch{}const b=img.getBoundingClientRect(),s=Math.min((b.width-24)/img.naturalWidth,b.height/img.naturalHeight),k=Math.max(a.width/(img.naturalWidth*s),a.height/(img.naturalHeight*s));img.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${k})`},{transform:'none'}],{duration:620,easing:ease})}
const fade=f=>document.startViewTransition&&!calm?document.startViewTransition(f):f();
return{jump,to,topOf,wipe,scan,calm,fold,swap,cascade,slide,zoom,fade}})();
