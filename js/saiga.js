// A small saiga that walks on the reading line under the menu. The line ends at its feet.
// Menu letters step up one by one while it passes, and it greets the logo at the start. Drawing stops once it has settled, so an idle page costs nothing.
window.Pal=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,TAU=Math.PI*2,W=52,H=40,S=.3,TIP=42;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),night=()=>root.dataset.sky=='dusk';
const box=document.createElement('div');box.id='pal';box.setAttribute('aria-hidden','true');box.innerHTML='<i></i><canvas></canvas>';document.body.append(box);
const line=box.firstChild,cv=box.lastChild,cx=cv.getContext('2d');
let x=null,face=1,step=0,still=0,head=0,lie=0,run=false,last=0,from=0,cells=[];

// drawn from the ground up, 133 units long; also used in the wind farm scene
function figure(cx,moving,step,head,lie){
 cx.save();cx.lineCap=cx.lineJoin='round';
 const dn=lie*25-(moving?Math.abs(Math.sin(step))*3:0);
 const leg=(hx,ph,c,back)=>{const s=moving?Math.sin(step+ph):0,up=moving?Math.max(0,Math.cos(step+ph))*9:0,top=-36+dn,fx=hx+s*13+lie*(back?18:14),fy=-3-up,kx=hx+s*6+(back?-3:2)*(1-lie)+lie*(back?8:-4),ky=(top+fy)/2-up*.3;
  cx.strokeStyle=c;cx.lineWidth=7;cx.beginPath();cx.moveTo(hx,top);cx.lineTo(kx,ky);cx.stroke();cx.lineWidth=5;cx.beginPath();cx.moveTo(kx,ky);cx.lineTo(fx,fy);cx.stroke();cx.strokeStyle='#3a2a1e';cx.beginPath();cx.moveTo(fx,fy);cx.lineTo(fx+2,fy);cx.stroke()};
 leg(23,Math.PI,'#a87743',1);leg(78,0,'#a87743',0);
 // long barrel body with a pale belly
 cx.fillStyle='#d8a767';cx.beginPath();cx.moveTo(4,-50+dn);cx.bezierCurveTo(4,-67+dn,22,-66+dn,46,-62+dn);cx.bezierCurveTo(64,-60+dn,80,-69+dn,92,-62+dn);cx.bezierCurveTo(101,-54+dn,98,-36+dn,86,-31+dn);cx.bezierCurveTo(64,-26+dn,32,-27+dn,18,-31+dn);cx.bezierCurveTo(8,-35+dn,4,-42+dn,4,-50+dn);cx.fill();
 cx.fillStyle='#f3e3c6';cx.beginPath();cx.moveTo(18,-32+dn);cx.bezierCurveTo(36,-41+dn,66,-41+dn,88,-34+dn);cx.bezierCurveTo(68,-25+dn,36,-25+dn,18,-32+dn);cx.fill();cx.beginPath();cx.ellipse(6,-51+dn,4,7,.3,0,TAU);cx.fill();
 leg(15,0,'#d8a767',1);leg(86,Math.PI,'#d8a767',0);
 // neck and head turn around the shoulder
 cx.translate(86,-54+dn+head*9-lie*7);cx.rotate(head);cx.translate(-86,54);
 cx.fillStyle='#d8a767';cx.beginPath();cx.moveTo(74,-62);cx.quadraticCurveTo(90,-68,97,-82);cx.lineTo(112,-68);cx.quadraticCurveTo(108,-52,94,-38);cx.closePath();cx.fill();
 for(const [o,c] of [[6,'#b9822f'],[0,'#ecbb5c']]){cx.strokeStyle=c;cx.lineWidth=4.5;cx.beginPath();cx.moveTo(103+o,-86);cx.bezierCurveTo(98+o,-95,99+o,-104,104+o,-112);cx.stroke()}
 cx.fillStyle='#b98549';cx.beginPath();cx.ellipse(94,-82,7,3.4,-.3,0,TAU);cx.fill();
 // drooping, trunk-like nose
 cx.fillStyle='#e0b478';cx.beginPath();cx.moveTo(97,-81);cx.bezierCurveTo(100,-90,110,-90,115,-85);cx.bezierCurveTo(126,-84,133,-76,133,-66);cx.bezierCurveTo(133,-58,131,-54,127,-54);cx.bezierCurveTo(121,-54,120,-58,119,-62);cx.bezierCurveTo(110,-60,100,-66,97,-74);cx.closePath();cx.fill();
 cx.fillStyle='#4a3324';cx.beginPath();cx.ellipse(127.5,-55.5,4,2.4,-.2,0,TAU);cx.fill();
 cx.strokeStyle=cx.fillStyle='#2b1d14';if(lie>.5){cx.lineWidth=2.4;cx.beginPath();cx.moveTo(107,-76);cx.lineTo(113,-75);cx.stroke()}else{cx.beginPath();cx.arc(110,-77,3,0,TAU);cx.fill()}
 cx.restore()}
function saiga(moving){cx.clearRect(0,0,W,H);cx.save();cx.translate(1,H-1);cx.scale(S,S);figure(cx,moving,step,head,lie);cx.restore()}

// The saiga butts the logo at the start of the line: the letters topple one after another and settle.
function kick(){document.querySelectorAll('.rs i').forEach((p,n)=>{const big=n==9,a=big?-3:-17+n*1.1,o={delay:n*55,duration:big?1100:900,easing:'ease-out'};
 if(p.className)p.animate([{transform:'none'},{transform:'translateY(-7px) rotate(-200deg)',offset:.4},{transform:'rotate(-360deg)'}],{...o,easing:'cubic-bezier(.3,.6,.4,1)'});
 else if(n==1)p.animate([{transform:'none'},{transform:'translate(-2px,-9px) rotate(-40deg)',offset:.35},{transform:'none',offset:.7},{transform:'translateY(-2px)',offset:.84},{transform:'none'}],o);
 else p.animate([{transform:'none'},{transform:`rotate(${a}deg)`,offset:.2},{transform:`rotate(${-a*.55}deg)`,offset:.45},{transform:`rotate(${a*.28}deg)`,offset:.68},{transform:`rotate(${-a*.1}deg)`,offset:.86},{transform:'none'}],o)})}
let bt=-1,met=false,off=0;
const home=()=>scrollY<4,greet=()=>{if(calm||bt>=0||!home()||Math.abs(x-from)>1)return;bt=0;wake()};
function butt(f){if(bt<0){off*=Math.pow(.8,f);return 0}if(!home()){bt=-1;return 0}
 if(lie>.15)return 0; // still getting up
 const was=bt;bt+=f*16.7;const q=(a,b)=>{const k=clamp((bt-a)/(b-a),0,1);return k*k*(3-2*k)};off=9*q(0,420)-20*q(460,580)+11*q(700,1050);
 if(was<570&&bt>=570)kick();if(bt>1900)bt=-1;return 1}

function draw(t){
 const f=clamp((t-last)/16.7,.2,6),ease=k=>1-Math.pow(1-k,f);last=t; // same speed at any frame rate
 const p=clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight),0,1),want=from+p*(innerWidth-from-TIP-4);if(x===null)x=want;
 const go=calm?want-x:clamp((want-x)*ease(.1),-14*f,14*f);x+=go;const moving=!calm&&Math.abs(go)>.12*f;
 if(moving){face=go>0?1:-1;step+=Math.min(.42*f,Math.abs(go)*.3);still=t}else if(calm&&go)face=go>0?1:-1;
 if(scrollY>innerHeight*.5)met=false;else if(home()&&!met&&!moving&&t-still>600){met=true;greet()}
 const o0=off,busy=bt>=0;butt(f);if(busy){face=-1;still=t}const shift=Math.abs(off-o0)>.15;if(shift)step+=Math.min(.42*f,Math.abs(off-o0)*.35);
 const rest=t-still;if(!busy&&rest>300&&home())face=1; // greeted: turn towards the page
 const sleep=!busy&&night()&&(calm||rest>4000),graze=!busy&&!calm&&!night()&&rest>1500,h=busy?(bt<600?.8:-.12):sleep?.55:graze?1.15+Math.sin(t/420)*.05:0;
 if(calm){lie=sleep?1:0;head=h}else{lie+=((sleep?1:0)-lie)*ease(busy?.2:.08);head+=(h-head)*ease(busy?.2:.08)}
 const at=x+off;saiga(moving||shift,t);cv.style.transform=face<0?`translateX(${at+TIP+2-W}px) scaleX(-1)`:`translateX(${at}px)`;line.style.transform=`scaleX(${(at+TIP)/innerWidth})`;
 // every letter lifts by itself as the saiga gets under it, and comes back down behind it
 for(const l of cells){const d=Math.max(at-l.x,l.x-at-TIP,0),k=clamp(1-d/24,0,1),to=k*k*(3-2*k);l.u=calm?to:l.u+(to-l.u)*ease(.28);if(Math.abs(to-l.u)<.004)l.u=to;const y=(-12*l.u).toFixed(1);if(y!=l.y){l.y=y;l.el.style.transform=y==0?'':`translateY(${y}px)`}}
 return moving||busy||rest<8000}
function loop(t){run=false;if(draw(t)&&!calm&&!document.hidden)wake()}
function wake(){if(!run){run=true;requestAnimationFrame(loop)}}
function measure(){cells=[...document.querySelectorAll('#head .ls b,#sky>i')].map(el=>{const r=el.getBoundingClientRect(),m=cells.find(l=>l.el==el);return{el,x:r.left+r.width/2,w:r.width,u:m?m.u:0,y:m?m.y:'0'}}).filter(l=>l.w);if(run||x!==null)wake()}
function start(){const d=Math.min(3,devicePixelRatio||1),l=document.querySelector('.rs').getBoundingClientRect();cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);from=l.right+4;x=null;bt=-1;off=0;still=performance.now();measure();wake()}
addEventListener('scroll',wake,{passive:true});addEventListener('hashchange',()=>{still=performance.now();wake()});addEventListener('resize',start);
document.addEventListener('click',e=>{if(e.target.closest('#sky')){still=performance.now();wake()}if(e.target.closest('.logo'))greet()});
document.addEventListener('pointerover',e=>{const l=e.pointerType=='mouse'&&e.target.closest?.('.logo');if(l&&!l.contains(e.relatedTarget))greet()});
document.addEventListener('visibilitychange',()=>document.hidden||wake());document.fonts?.ready.then(measure);
new ResizeObserver(wake).observe(document.body);
return{start,measure,figure}})();
