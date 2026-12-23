// Aral Sea: real 1960 and recent shorelines. Shapes between them are interpolated, and labelled so.
window.Aral=(()=>{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,X0=57.95,X1=62.15,Y0=43.2,Y1=47.05,K=Math.cos(45.2*Math.PI/180),GW=380,GH=Math.round(GW*(Y1-Y0)/((X1-X0)*K)),TOTAL=67500;
let F,bed,cum,buf,bx,cv,cx,v=calm?0:1,auto=0,played=calm,touched=false,seen=false,run=false,last=0,W=0,H=0;
const pt=([a,b],w,h)=>[(a-X0)/(X1-X0)*w,(Y1-b)/(Y1-Y0)*h];
function trace(c,polys,w,h){c.beginPath();for(const p of polys)for(const r of p){r.forEach((q,i)=>c[i?'lineTo':'moveTo'](...pt(q,w,h)));c.closePath()}}
function mask(polys){const c=document.createElement('canvas');c.width=GW;c.height=GH;const x=c.getContext('2d',{willReadFrequently:true});trace(x,polys,GW,GH);x.fill('evenodd');const d=x.getImageData(0,0,GW,GH).data;return Uint8Array.from({length:GW*GH},(_,i)=>d[i*4+3]>127)}
function dist(src){const d=new Float32Array(GW*GH).fill(1e6),S=Math.SQRT2;for(let i=0;i<d.length;i++)if(src(i))d[i]=0;
 const go=(i,x,y,dx,dy,c)=>{const a=x+dx,b=y+dy;if(a>=0&&a<GW&&b>=0&&b<GH){const n=d[b*GW+a]+c;if(n<d[i])d[i]=n}};
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x;go(i,x,y,-1,0,1);go(i,x,y,0,-1,1);go(i,x,y,-1,-1,S);go(i,x,y,1,-1,S)}
 for(let y=GH-1;y>=0;y--)for(let x=GW-1;x>=0;x--){const i=y*GW+x;go(i,x,y,1,0,1);go(i,x,y,0,1,1);go(i,x,y,1,1,S);go(i,x,y,-1,1,S)}return d}
function build(){const a=mask(ARAL.then),b=mask(ARAL.now),dn=dist(i=>b[i]),ds=dist(i=>!a[i]);F=new Float32Array(GW*GH).fill(9);const h=new Uint32Array(1001);
 for(let i=0;i<F.length;i++)if(b[i])F[i]=0;else if(a[i])F[i]=dn[i]/(dn[i]+ds[i]);
 for(const f of F)if(f<=1)h[Math.round(f*1000)]++;let s=0;cum=Array.from(h,n=>s+=n);
 bed=new Uint8ClampedArray(GW*GH*4);let q=9;for(let i=0;i<F.length;i++){q=(q*16807)%2147483647;const n=(q%100)/100,f=F[i];if(f>1)continue;const salt=.35+.65*(1-Math.abs(f-.55)*1.6)+n*.12;bed.set([214+30*salt,196+34*salt,160+56*salt,255],i*4)}
 buf=document.createElement('canvas');buf.width=GW;buf.height=GH;bx=buf.getContext('2d')}
const area=()=>v<=.001?7200:v>=.999?TOTAL:Math.round((7200+(TOTAL-7200)*(cum[Math.round(v*1000)]-cum[0])/(cum[1000]-cum[0]))/100)*100;
function boat(p,t,name,left){let x=Math.round((p[0]-X0)/(X1-X0)*GW),y=Math.round((Y1-p[1])/(Y1-Y0)*GH),best=1e9,at=0;
 for(let j=-26;j<=26;j++)for(let i=-26;i<=26;i++){const a=x+i,b=y+j;if(a<0||b<0||a>=GW||b>=GH)continue;const f=F[b*GW+a];if(f<=.9&&i*i+j*j<best){best=i*i+j*j;at=b*GW+a}}
 const f=F[at],px=at%GW/GW*W,py=Math.floor(at/GW)/GH*H,up=f<v,s=Math.max(.8,W/520);cx.save();cx.translate(px,py+(up&&!calm?Math.sin(t/500+x)*2:0));cx.save();cx.rotate(up?(calm?0:Math.sin(t/800+x)*.05):-.3);cx.scale(s,s);cx.fillStyle=up?'#fff':'#8a4b32';cx.beginPath();cx.moveTo(-17,-3);cx.lineTo(18,-5);cx.lineTo(12,6);cx.lineTo(-13,6);cx.closePath();cx.fill();cx.fillRect(-9,-11,11,8);cx.fillRect(3,-17,2,13);cx.restore();cx.restore();cx.save();
 cx.font=`500 ${Math.max(13,W/36)}px Onest,sans-serif`;cx.textAlign=left?'right':'left';cx.fillStyle=getComputedStyle(cv).color;const q=pt(p,W,H);cx.beginPath();cx.arc(q[0],q[1],3,0,7);cx.fill();cx.lineWidth=5;cx.lineJoin='round';cx.strokeStyle=getComputedStyle(document.body).backgroundColor;cx.strokeText(name,q[0]+(left?-9:9),q[1]+(left?-6:16));cx.fillText(name,q[0]+(left?-9:9),q[1]+(left?-6:16));cx.restore()}
function draw(t){
 const im=bx.createImageData(GW,GH),d=im.data;d.set(bed);
 for(let i=0,n=F.length;i<n;i++){const f=F[i];if(f>1)continue;const k=f==0?1:Math.min(1,Math.max(0,(v-f)*70));if(!k)continue;
  const x=i%GW,y=i/GW|0,w=calm?0:Math.sin(x*.16+t/700+Math.sin(y*.07+t/1300)*2)*Math.sin(y*.21-t/900)*7,sh=f>0&&v-f<.03?26:0,deep=Math.min(1,(v-f)*1.4+.15),o=i*4;
  const r=60-42*deep+w+sh,g=158-58*deep+w+sh,b=170-42*deep+w+sh;d[o]+=(r-d[o])*k;d[o+1]+=(g-d[o+1])*k;d[o+2]+=(b-d[o+2])*k}
 bx.putImageData(im,0,0);cx.clearRect(0,0,W,H);cx.save();trace(cx,[...ARAL.then],W,H);cx.clip();cx.imageSmoothingQuality='high';cx.drawImage(buf,0,0,W,H);cx.restore();
 if(v<.02){trace(cx,ARAL.now,W,H);cx.fillStyle='#2a7f8e';cx.globalAlpha=1-v*50;cx.fill('evenodd');cx.globalAlpha=1}
 trace(cx,ARAL.then,W,H);cx.setLineDash([5,5]);cx.lineWidth=1.4;cx.strokeStyle=getComputedStyle(cv).color;cx.stroke();cx.setLineDash([]);
 const T=TEXT[document.documentElement.lang];boat([59.02,43.77],t,T.moynaq,false);boat([61.67,46.8],t,T.aralsk,true)}
let shown='';
function read(){const T=TEXT[document.documentElement.lang],a=area(),s=a+document.documentElement.lang+(v<=.001)+(v>=.999);if(s==shown)return;shown=s;
 $('sea-km').textContent=a.toString().replace(/\B(?=(\d{3})+$)/g,' ')+' '+T.km2;$('sea-when').textContent=a<=7200?T.seaNow:v>=.999?T.seaThen:T.seaMid;
 const r=$('sea-in');if(document.activeElement!=r||auto)r.value=Math.round(v*100);r.style.setProperty('--v',v*100+'%');r.setAttribute('aria-valuetext',$('sea-km').textContent);
 document.querySelectorAll('#sea-list li').forEach((l,i)=>l.classList.toggle('on',played&&!auto&&v>=(i+1)*.2-.005))}
function loop(t){run=false;if(!cv.isConnected||!seen||!F)return;
 const dt=Math.min(60,t-last);last=t;
 if(auto){auto+=dt;const k=Math.min(1,auto/6000);v=k<.13?1:1-Math.pow((k-.13)/.87,.85);if(k==1){auto=0;v=0;played=true;shown='';$('lab-scene').classList.add('ready')}}
 draw(t);read();if(!calm){run=true;requestAnimationFrame(loop)}}
const kick=()=>{if(!run){run=true;requestAnimationFrame(loop)}};
function size(){if(!cv||!cv.clientWidth)return;const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);kick()}
let io;
function mount(){io?.disconnect();cv=$('sea');cx=cv.getContext('2d');shown='';if(played)$('lab-scene').classList.add('ready');
 io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen){if(!touched&&!calm){auto=0;played=false;v=1;shown='';$('lab-scene')?.classList.remove('ready');if(cv.isConnected)read()}return}if(!F)build();size();if(e.intersectionRatio>=.55&&!played&&!auto)auto=1},{threshold:[0,.55],rootMargin:'-58px 0px 0px'});io.observe(cv);
 $('sea-in').oninput=e=>{auto=0;played=touched=true;$('lab-scene').classList.add('ready');v=e.target.value/100;shown='';read();kick()}}
addEventListener('resize',size);return{mount,ratio:GW/GH,redraw:kick}})();
