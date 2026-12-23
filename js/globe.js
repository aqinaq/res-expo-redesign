// Opening scene: globe in the headline -> Kazakhstan -> Astana -> orbiting photos -> statement.
window.Globe=(()=>{
const $=i=>document.getElementById(i),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>{const t=cl((p-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ok=!!(window.d3&&d3.geoOrthographic);
// longitude, latitude of large cities outside Kazakhstan, lit at night; Astana has its own marker
const LIGHTS=[[69.3,41.3],[74.6,42.9],[68.8,38.6],[58.4,37.9],[49.9,40.4],[37.6,55.8],[30.3,59.9],[60.6,56.8],[82.9,55],[92.9,56],[131.9,43.1],[30.5,50.5],[21,52.2],[13.4,52.5],[2.35,48.9],[-.1,51.5],[-3.7,40.4],[12.5,41.9],[23.7,38],[29,41],[32.9,39.9],[44.4,33.3],[51.4,35.7],[46.7,24.7],[55.3,25.2],[31.2,30],[3.4,6.5],[-.2,5.6],[36.8,-1.3],[39.2,-6.8],[38.7,9],[32.5,15.6],[28,-26.2],[18.4,-33.9],[13.2,-8.8],[15.3,-4.3],[7.5,9.1],[-7.6,33.6],[-17.4,14.7],[67,24.9],[74.3,31.5],[77.2,28.6],[72.9,19.1],[77.6,13],[88.4,22.6],[90.4,23.8],[80.3,13.1],[87.6,43.8],[104.1,30.7],[106.5,29.6],[116.4,39.9],[121.5,31.2],[113.3,23.1],[108.9,34.3],[114.3,30.6],[127,37.6],[139.7,35.7],[135.5,34.7],[100.5,13.8],[106.7,10.8],[103.8,1.35],[106.8,-6.2],[121,14.6],[151.2,-33.9],[145,-37.8],[-74,40.7],[-87.6,41.9],[-118.2,34],[-99.1,19.4],[-46.6,-23.5],[-43.2,-22.9],[-58.4,-34.6],[-70.7,-33.4],[-74.1,4.7],[-77,-12]];
// every city becomes a loose cluster: one bright light and a few small ones around it
let sd=17;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const DOTS=LIGHTS.flatMap(c=>[[c,.75+rnd()*.75],...Array.from({length:7},()=>{const a=rnd()*6.28,d=.5+rnd()*rnd()*3.4;return[[c[0]+Math.cos(a)*d/Math.cos(c[1]*.01745),c[1]+Math.sin(a)*d],.2+rnd()*.35]})]);
const glow=document.createElement('canvas');glow.width=glow.height=48;{const g=glow.getContext('2d'),q=g.createRadialGradient(24,24,0,24,24,24);q.addColorStop(0,'#fff6d8');q.addColorStop(.14,'#ffe0a0');q.addColorStop(.3,'#ffb95a66');q.addColorStop(1,'#ff9a3c00');g.fillStyle=q;g.fillRect(0,0,48,48)}
let cv,cx,tiles=[],W=0,H=0,g0,land,kz,idle=0,last=0,dirty=true,prev=-1,soft=0,born=0,px=0,py=0,tx=0,ty=0;
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&!calm){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}},{passive:true});
const ASTANA=[71.43,51.13];
const proj=ok&&d3.geoOrthographic().clipAngle(90).precision(.6);
function size(){if(!cv||!$('pin').clientWidth)return;const d=Math.min(2,devicePixelRatio||1);W=$('pin').clientWidth;H=$('pin').clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
 const a=$('gap').getBoundingClientRect(),b=$('pin').getBoundingClientRect();g0={x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2,r:a.width*.43};if(ok)proj.clipExtent([[-5,-5],[W+5,H+5]]);dirty=true}
function mount(){cv=$('globe');cx=cv.getContext('2d');tiles=[...document.querySelectorAll('.tile')];prev=-1;size()}
function draw(ts){
 requestAnimationFrame(draw);const st=$('stage');if(!st||!W)return;
 const box=st.getBoundingClientRect();if(!box.height||box.bottom<0)return;
 const dt=Math.min(50,ts-last);last=ts;let p=cl(-box.top/(box.height-H));if(calm)p=p<.4?0:.8;else{const d=p-soft;soft=Math.abs(d)<.0003||Math.abs(d)>.5?p:soft+d*(1-Math.exp(-dt/85));p=soft}
 born+=dt;const pop=calm?1:1-Math.pow(1-cl(born/1300),4);px+=(tx-px)*.07;py+=(ty-py)*.07;if(Math.abs(tx-px)+Math.abs(ty-py)>.004)dirty=true;
 if(!calm&&p<.3)idle+=dt*(.006+.16*(1-pop));else if(p===prev&&!dirty)return;prev=p;dirty=false;
 const z=cl(p/.5),m=seg(p,0,.14),turn=seg(p,.02,.3),go=seg(p,.25,.41),r=g0.r*Math.pow(Math.hypot(W,H)*6/g0.r,Math.pow(z,1.15))*mix(.15+.85*pop,1,m)*mix(1,2,seg(p,.32,.5)),x=mix(g0.x,W/2,m),y=mix(g0.y,H/2,m);
 cx.clearRect(0,0,W,H);
 if(z<1){cx.beginPath();cx.arc(x,y,r,0,7);const q=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);const night=document.documentElement.dataset.sky=='dusk';q.addColorStop(0,night?'#12525a':'#1f8a78');q.addColorStop(1,night?'#03161b':'#0b3b3a');cx.fillStyle=q;cx.fill();
  if(ok&&land){const from=((20-idle+180)%360+360)%360-180;let dl=67.3-from;if(dl>180)dl-=360;if(dl<-180)dl+=360;
   proj.scale(r).translate([x,y]).rotate([-(from+dl*turn+(ASTANA[0]-67.3)*go),-(mix(14,48.3,turn)+(ASTANA[1]-48.3)*go)]);const path=d3.geoPath(proj,cx);
   for(const[o,c]of[[land,night?'#1f5447':'#74bd83'],[kz,'#d5f25f']]){cx.beginPath();path(o);cx.fillStyle=c;cx.fill()}
   if(night){const mid=proj.invert([x,y]),a=1-seg(p,.36,.46),b=Math.min(2.6,.5+r/520);if(mid&&a>0)for(const [c,z] of DOTS){if(d3.geoDistance(c,mid)>1.45)continue;const q=proj(c);cx.globalAlpha=a;const g=b*z*7;cx.drawImage(glow,q[0]-g/2,q[1]-g/2,g,g)}
cx.globalAlpha=1}
   // the zoom lands on Astana: its dot and name grow as we get closer
   const near=seg(p,.22,.34);if(near){const q=proj(ASTANA),d=mix(2.5,Math.min(13,W*.016+4),seg(p,.26,.44));cx.globalAlpha=near;cx.fillStyle='#0b2e26';cx.beginPath();cx.arc(q[0],q[1],d,0,7);cx.fill();cx.strokeStyle='#0b2e26';cx.lineWidth=2;cx.globalAlpha=near*.45;cx.beginPath();cx.arc(q[0],q[1],d*mix(1,2.3,seg(p,.3,.44)),0,7);cx.stroke();
    const f=mix(15,Math.min(64,W*.09),seg(p,.27,.44));cx.globalAlpha=near;cx.font=`500 ${f}px Geologica,sans-serif`;cx.textAlign='center';cx.textBaseline='alphabetic';cx.fillText(TEXT[document.documentElement.lang].astana,q[0],q[1]-d*2.3-f*.35);cx.globalAlpha=1}}}
 const fill=seg(p,.44,.5);if(fill){cx.globalAlpha=fill;cx.fillStyle='#d5f25f';cx.fillRect(0,0,W,H);cx.globalAlpha=1}
 $('under').style.opacity=$('over').style.opacity=1-seg(p,.17,.26);$('over').style.clipPath=`circle(${Math.min(r,4000)}px at ${x}px ${y}px)`;
 const out=seg(p,.48,.64),leave=seg(p,.92,1),spin=p*4.2,small=W<700;
 tiles.forEach((t,i)=>{const a=i/tiles.length*Math.PI*2+spin,k=out*(1+leave*.9),n=(i*37%10)/10,s=(.35+.65*out)*(.84+.3*n),far=-(24+70*n);t.style.opacity=out;t.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*(small?W*.42:W*.4)*k+px*far}px,${Math.sin(a)*H*.36*k+34+py*far}px) scale(${s})`});
 const say=seg(p,.68,.76);$('mark').style.opacity=seg(p,.5,.56)*(1-say);$('say').style.opacity=say}
addEventListener('resize',size);document.fonts?.ready.then(size);requestAnimationFrame(draw);
if(ok&&window.topojson)import('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json/+esm').then(m=>{const w=m.default||m,c=w.objects.countries;land=topojson.merge(w,c.geometries);kz=topojson.feature(w,c.geometries.find(g=>g.id==='398'));dirty=true}).catch(()=>{});
return{mount,size,redraw(){dirty=true}}})();
