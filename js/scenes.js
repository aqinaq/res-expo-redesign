// One hands-on scene per exhibition. Energy, air and money are drawn here; water is in aral.js.
// Only one scene exists at a time: Lab.mount() puts it on the homepage or on an event page.
window.Lab=(()=>{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,RATIO={res:.9,bat:.9,forum:1.08};
const T=()=>TEXT[document.documentElement.lang],TAU=Math.PI*2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-Math.pow(1-x,3),part=(x,a,b)=>clamp((x-a)/(b-a));
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const dec=n=>document.documentElement.lang=='kk'?n.toFixed(1).replace('.',','):n.toFixed(1);
let cx,cv,W,H,ink,night;
const poly=(c,...p)=>{cx.beginPath();p.forEach((q,i)=>cx[i?'lineTo':'moveTo'](q[0],q[1]));cx.closePath();cx.fillStyle=c;cx.fill()};
const disc=(x,y,r,c)=>{cx.beginPath();cx.arc(x,y,Math.max(0,r),0,TAU);cx.fillStyle=c;cx.fill()};

const mix=(a,b,k)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p=h(a),q=h(b);return'#'+p.map((x,i)=>Math.round(x+(q[i]-x)*clamp(k)).toString(16).padStart(2,'0')).join('')};
// ---------- energy: the Mirny wind farm, 150 turbines and 1 GW; each turbine drawn stands for 10 ----------
const energy=(()=>{const r=rnd(11);r();
 // far rows first, so near turbines overlap them
 const mills=[[.1,.5,.36],[.26,.495,.34],[.42,.5,.36],[.58,.495,.34],[.74,.5,.36],[.9,.495,.35],[.03,.55,.58],[.235,.555,.6],[.44,.55,.58],[.66,.555,.6],[.865,.55,.58],[.13,.63,.98],[.37,.64,1.02],[.61,.63,.98],[.84,.64,1.03]].map(([x,y,s])=>({x,y,s,p:r()*6}));
 const order=[8,3,12,0,10,5,14,1,7,11,4,9,13,2,6],at=[];order.forEach((m,k)=>at[m]=k);
 const homes=Array.from({length:13},(_,i)=>({x:.56+(i%7)*.066+(i>6?.03:0),y:i<7?.775:.825,w:.024+r()*.006,p:r(),c:['#e9c46a','#7fb7be','#f2a07b','#a6cf8a','#e6dfcf'][i%5]}));
 const herd=[[.06,.868,.4,1,.2],[.24,.885,.44,1,1.15],[.52,.875,.4,-1,1.1],[.8,.925,.52,-1,.25],[.19,.968,.6,1,0]],grass=Array.from({length:150},()=>[r(),r(),r()]),stars=Array.from({length:30},()=>[r(),r()*.36,r()]),gust=Array.from({length:7},()=>[r(),r(),r()]);
 const tulips=Array.from({length:16},(_,i)=>[(i*.0618*3+.05)%1,.9+r()*.09,r()]);
 function mill(m,g,t){if(g<.01)return;const e=out(g),h=H*.31*m.s*e,X=m.x*W,Y=m.y*H,w=W*.0085*m.s,far=m.s<.5?.72:1;cx.globalAlpha=far;poly(night?'#dfe8ee':'#ffffff',[X-w,Y],[X+w*.1,Y],[X+w*.05,Y-h],[X-w*.5,Y-h]);poly(night?'#a9bcc8':'#d3dfe6',[X+w*.1,Y],[X+w,Y],[X+w*.5,Y-h],[X+w*.05,Y-h]);
  cx.save();cx.translate(X,Y-h);cx.rotate(m.p+(calm?0:t/1100/Math.sqrt(m.s)));const l=H*.145*m.s*e;for(let i=0;i<3;i++){cx.rotate(TAU/3);cx.beginPath();cx.moveTo(-w*.3,0);cx.quadraticCurveTo(w*1.5,-l*.28,0,-l);cx.lineTo(-w*.3,0);cx.fillStyle=night?'#f4f8fa':'#ffffff';cx.fill()}cx.restore();disc(X,Y-h,w*.8,'#d5f25f');cx.globalAlpha=1}
 return{n:18,goal:(v,i)=>i<15?(v*15>=at[i]+.5?1:0):i==15?part(v,.08,.4):i==16?part(v,.4,.6):part(v,.6,1),value:v=>String(Math.round(v*100)*10).replace(/\B(?=(\d{3})+$)/g,' ')+' '+T().lab.mw,
 draw(t,v,g){const u=out(v);cx.save();cx.beginPath();cx.roundRect(0,0,W,H,Math.min(14,W*.03));cx.clip();
  const sky=cx.createLinearGradient(0,0,0,H*.52);sky.addColorStop(0,night?mix('#141d2b','#15304c',u):mix('#9fb3bd','#79bfe6',u));sky.addColorStop(.62,night?mix('#33303d','#6b4a63',u):mix('#c9d0cd','#cfe8f0',u));sky.addColorStop(1,night?mix('#5b4640','#e2885a',u):mix('#dcd6c8','#ffe0bd',u));cx.fillStyle=sky;cx.fillRect(0,0,W,H*.56);
  if(night)stars.forEach(q=>{cx.globalAlpha=.35+q[2]*.6;disc(q[0]*W,q[1]*H,1.2,'#fff')});cx.globalAlpha=1;
  cx.globalAlpha=.3+.7*u;disc(W*.73,H*(.475-.02*u),W*.088,night?'#ffb26b':'#fff2c4');cx.globalAlpha=1;
  // wind
  if(!calm)gust.forEach(q=>{const X=((q[0]+t/9000*(.6+q[2]))%1.4-.2)*W,Y=(.06+q[1]*.3)*H,l=W*(.1+q[2]*.1);cx.strokeStyle='#ffffff';cx.globalAlpha=.1+.22*u;cx.lineWidth=1.6;cx.lineCap='round';cx.beginPath();cx.moveTo(X,Y);cx.bezierCurveTo(X+l*.4,Y-5,X+l*.7,Y+5,X+l,Y-2);cx.stroke()});cx.globalAlpha=1;
  // low hills, then the steppe in three bands
  const band=(f,c)=>{cx.beginPath();cx.moveTo(0,H);for(let i=0;i<=40;i++)cx.lineTo(i/40*W,f(i/40)*H);cx.lineTo(W,H);cx.closePath();cx.fillStyle=c;cx.fill()};
  band(x=>.475+.014*Math.sin(x*6+2)+.008*Math.sin(x*15),night?'#4b4252':'#a9bcb4');band(x=>.496+.004*Math.sin(x*9),night?mix('#3b3a30','#4f5a3c',u):mix('#b9ae84','#c9cf86',u));mills.forEach((m,i)=>i<6&&mill(m,g[i],t));
  band(x=>.545+.006*Math.sin(x*7+1),night?mix('#33342a','#3a5238',u):mix('#aba274','#a6c070',u));mills.forEach((m,i)=>i>5&&i<11&&mill(m,g[i],t));
  band(x=>.63+.01*Math.sin(x*5+4),night?mix('#2a2c25','#22432f',u):mix('#968f68','#7fae62',u));mills.forEach((m,i)=>i>10&&mill(m,g[i],t));
  // power lines run to the town
  const l=g[16],py=[[.3,.735,.07],[.44,.74,.075],[.58,.745,.08]];if(l>.01){cx.strokeStyle=night?'#c9d6d0':'#33463d';py.forEach(([x,y,h],k)=>{const e=out(part(l,k*.25,k*.25+.5)),X=x*W,Y=y*H,z=h*H*e;if(!e)return;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(X-W*.012,Y);cx.lineTo(X,Y-z);cx.lineTo(X+W*.012,Y);cx.moveTo(X-W*.02,Y-z*.8);cx.lineTo(X+W*.02,Y-z*.8);cx.moveTo(X-W*.007,Y-z*.42);cx.lineTo(X+W*.007,Y-z*.42);cx.stroke()});
   const pts=[[.2,.72],...py.map(q=>[q[0],q[1]-q[2]*.8]),[.68,.745]];cx.globalAlpha=part(l,.6,1);cx.lineWidth=1;for(let k=0;k<4;k++){const a=pts[k],b=pts[k+1];cx.beginPath();cx.moveTo(a[0]*W,a[1]*H);cx.quadraticCurveTo((a[0]+b[0])/2*W,((a[1]+b[1])/2+.022)*H,b[0]*W,b[1]*H);cx.stroke();if(!calm&&v>.5){const q=(t/1500+k*.3)%1,n=1-q;disc((n*n*a[0]+2*n*q*(a[0]+b[0])/2+q*q*b[0])*W,(n*n*a[1]+2*n*q*((a[1]+b[1])/2+.022)+q*q*b[1])*H,2.6,'#d5f25f')}}cx.globalAlpha=1}
  // batteries fill up
  const b=g[15];if(b>.01)for(let k=0;k<5;k++){const e=out(part(b,k*.08,k*.08+.3)),X=W*(.035+k*.034),Y=H*.762,w=W*.028,h=H*.05*e;cx.fillStyle=night?'#dbe6e1':'#f7faf7';cx.fillRect(X,Y-h,w,h);cx.fillStyle='#0b2e26';cx.fillRect(X+w*.25,Y-h*.86,w*.5,h*.72);const c=part(b*5-k*.6,1,2.6);cx.fillStyle='#d5f25f';cx.fillRect(X+w*.25,Y-h*.14-h*.72*c,w*.5,h*.72*c)}
  // town: lights come on house by house
  homes.forEach(q=>{const on=part(g[17]*1.5-q.p*.9,0,.3),X=q.x*W,Y=q.y*H,w=q.w*W,h=H*.028;cx.fillStyle=mix(night?'#2b2f2c':'#8d8a78',night?mix('#2b2f2c',q.c,.62):q.c,on);cx.fillRect(X-w,Y-h,w*2,h);poly(mix(night?'#1d211f':'#6b6858','#1f6a50',on),[X-w*1.2,Y-h],[X,Y-h*1.9],[X+w*1.2,Y-h]);cx.fillStyle=mix('#3a3f3a','#ffe08a',on);cx.fillRect(X-w*.6,Y-h*.72,w*.42,h*.42);cx.fillRect(X+w*.18,Y-h*.72,w*.42,h*.42);if(on>.1&&night){cx.globalAlpha=.16*on;disc(X,Y-h*.5,w*1.9,'#ffd98a');cx.globalAlpha=1}});
  // foreground: feather grass, tulips and saigas
  grass.forEach(q=>{const X=q[0]*W,Y=(.86+q[1]*.15)*H,l=H*(.014+q[2]*.016),k=(calm?.4:Math.sin(t/700+q[0]*9))*3*(.4+u);cx.strokeStyle=night?(q[2]>.5?'#3f7a4f':'#5b7a4a'):(q[2]>.5?'#5f9a4e':'#d9dca0');cx.lineWidth=1.3;cx.beginPath();cx.moveTo(X,Y);cx.quadraticCurveTo(X,Y-l*.6,X+k,Y-l);cx.stroke()});
  tulips.forEach((q,i)=>{const e=out(part(u*1.4-q[2]*.4,.1,.6)),X=q[0]*W,Y=q[1]*H,z=W*.008*e;if(!e)return;cx.strokeStyle='#3f9c5f';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X,Y-z*3.4);cx.stroke();poly(['#e0452f','#f0b429','#ee6c44'][i%3],[X-z,Y-z*4.8],[X-z*.4,Y-z*4.1],[X,Y-z*5],[X+z*.4,Y-z*4.1],[X+z,Y-z*4.8],[X+z*.8,Y-z*3.4],[X,Y-z*3],[X-z*.8,Y-z*3.4])});
  if(window.Pal)herd.forEach(([x,y,z,f,hd],i)=>{const come=i<2?1:out(part(g[17],i*.12,i*.12+.45));if(come<=0)return;const walk=(come<1&&!calm)||hd<.15,k=z*W/520,dx=(1-come)*-f*.7,drift=hd<.15&&!calm?((t/26000+i*.4)%1.5-.25-x)*(f>0?1:-1):0,X=hd<.15&&!calm?(f>0?x+drift:1-(x+drift)*1):x+dx;cx.save();cx.translate(X*W,y*H);cx.scale(k*f,k);Pal.figure(cx,walk&&!calm,t/170+i,hd<.15?0:hd+(calm?0:Math.sin(t/480+i)*.06),0);cx.restore()});
  cx.restore()}}})();

// ---------- air: Almaty. World Bank, 2022: of about 60 µg/m³ of PM2.5 a year, large plants cause about 25 and home coal stoves about 15 ----------
const air=(()=>{const r=rnd(29);r();
 // x, top, half width: the Tian Shan south of the city
 const peaks=[[.02,.25,.25],[.37,.21,.22],[.7,.23,.23],[1,.21,.26],[.17,.17,.26],[.86,.17,.25],[.53,.1,.31]];
 const blocks=[];for(let x=.27;x<.99;){const w=.036+r()*.034;blocks.push({x,w,h:.06+r()*.1,win:Array.from({length:40},()=>r())});x+=w+.005}
 const homes=Array.from({length:11},(_,i)=>({x:i<5?.09+i*.205:.0+(i-5)*.2,y:i<5?.805:.895,s:i<5?.85:1.05,p:r(),c:['#e9c46a','#7fb7be','#f2a07b','#a6cf8a','#d9d2c0'][i%5]}));
 const cars=[0,1,2,3],trees=Array.from({length:12},(_,i)=>({x:(i*.089+.03)%1,y:i%2?.835:.915,s:.8+r()*.5})),stars=Array.from({length:26},()=>[r(),r()*.3,r()]);
 // 0 power plant, 1-11 homes, 12-15 traffic, 16 factory filter, 17 sensors
 const goal=(v,i)=>i==0?part(v,.03,.4):i<12?(v>=.4+(i-.5)/11*.25?1:0):i<16?(v>=.65+(i-11.5)/4*.15?1:0):i==16?part(v,.8,.9):part(v,.9,1);
 const pm=v=>v<=.4?60-25*v/.4:v<=.65?35-15*(v-.4)/.25:20-15*(v-.65)/.35;
 function smoke(x,y,a,z,t,p,c,wind=1){if(a<.02)return;for(let k=0;k<7;k++){const q=((calm?0:t/5200)+k/7+p)%1;cx.globalAlpha=Math.min(1,q*5)*(1-q)*.55*a;disc(x+(q*q*.2*wind+Math.sin(q*6+p*9)*.007)*W*z,y-q*H*.15*z,W*(.009+q*.038)*z,c)}cx.globalAlpha=1}
 return{n:18,at:[.4,.65,.8,.9,1],goal,value:v=>Math.round(pm(v))+' '+T().lab.pm,
 draw(t,v,g){const bad=clamp((pm(v)-5)/55),ok=1-bad,B=H*.72;cx.save();cx.beginPath();cx.roundRect(0,0,W,H,Math.min(14,W*.03));cx.clip();
  // sky
  const sky=cx.createLinearGradient(0,0,0,H*.62);sky.addColorStop(0,mix(night?'#2f2c28':'#a89d8b',night?'#102c46':'#7fc0e4',ok));sky.addColorStop(1,mix(night?'#64543f':'#cbbb9f',night?'#c4745c':'#fbe3cf',ok));cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  if(night&&ok>.4){stars.forEach(q=>{cx.globalAlpha=(ok-.4)*1.5*(.4+q[2]*.6);disc(q[0]*W,q[1]*H,1.2,'#fff')});cx.globalAlpha=1}
  // mountains: a lit and a shaded face, then the snow
  peaks.forEach(([x,y,w])=>{const X=x*W,Y=y*H,w2=w*W,F=H*.52,at=(k,s)=>[X+s*w2*k,Y+(F-Y)*k];
   poly(night?'#4c6a80':'#8fb0c4',[X,Y],[X-w2,F],[X+w2*.14,F],at(.42,.12));poly(night?'#304c62':'#6b90a8',[X,Y],at(.42,.12),[X+w2*.14,F],[X+w2,F]);
   poly(night?'#dfeaf2':'#ffffff',[X,Y],at(.46,-1),at(.36,-.62),at(.52,-.4),at(.38,-.1),at(.5,.06));poly(night?'#a9c1d2':'#d5e4ee',[X,Y],at(.5,.06),at(.36,.36),at(.5,.6),at(.42,1))});
  // foothills and Kok-Tobe
  const hill=(f,c)=>{cx.beginPath();cx.moveTo(0,H);for(let i=0;i<=40;i++)cx.lineTo(i/40*W,f(i/40)*H);cx.lineTo(W,H);cx.closePath();cx.fillStyle=c;cx.fill()};
  hill(x=>.47+.022*Math.sin(x*7+1)+.012*Math.sin(x*17),mix(night?'#3c4436':'#8d8a68',night?'#23574a':'#6fae7c',ok));
  const kok=x=>.57-.15*Math.exp(-Math.pow((x-.83)/.13,2))+.01*Math.sin(x*11);hill(kok,mix(night?'#363a2c':'#79785a',night?'#1b4a3b':'#4a9464',ok));
  // television tower
  const tx=W*.83,ty=kok(.83)*H+3,th=H*.25,tw=W*.013;poly('#d8dcd8',[tx-tw,ty],[tx+tw,ty],[tx+tw*.32,ty-th*.72],[tx-tw*.32,ty-th*.72]);cx.fillStyle='#8a938f';for(const k of [.38,.52])cx.fillRect(tx-tw*1.25,ty-th*k,tw*2.5,th*.05);
  for(let k=0;k<5;k++){cx.fillStyle=k%2?'#f4f6f1':'#d9422e';cx.fillRect(tx-tw*.22,ty-th*(.72+.056*(k+1)),tw*.44,th*.057)}if(night)disc(tx,ty-th,2.4,'#ff6b52');
  // cable car
  const ca=[W*.5,H*.6],cb=[W*.78,kok(.78)*H],wire=k=>[ca[0]+(cb[0]-ca[0])*k,ca[1]+(cb[1]-ca[1])*k+Math.sin(k*Math.PI)*H*.018];cx.strokeStyle=night?'#ffffff66':'#0b221c77';cx.lineWidth=1;cx.beginPath();cx.moveTo(...ca);for(let k=1;k<=12;k++)cx.lineTo(...wire(k/12));cx.stroke();
  for(const o of [0,.5]){const k=calm?.3+o*.8:(1+Math.sin(t/7000+o*TAU))/2,q=wire(k);cx.fillStyle='#d9422e';cx.fillRect(q[0]-W*.009,q[1]+3,W*.018,H*.014)}
  // smog lies over the mountains, under the skyline
  const fog=(a,y0,y1,y2)=>{const z=cx.createLinearGradient(0,y0*H,0,y2*H),c=night?'#6b5b46':'#b5a68b';z.addColorStop(0,c+'00');z.addColorStop((y1-y0)/(y2-y0),c);z.addColorStop(1,c+'99');cx.globalAlpha=a;cx.fillStyle=z;cx.fillRect(0,y0*H,W,(y2-y0)*H);cx.globalAlpha=1};fog(Math.min(.97,bad*1.05),-.3,.2,.75);
  // city
  const wall=mix(night?'#38342d':'#857c6c',night?'#17352f':'#dfe6df',ok),dark=mix('#5e5648',night?'#0f2823':'#b9c7bd',ok);
  blocks.forEach((b,n)=>{const X=b.x*W,w=b.w*W,h=b.h*H,Y=B-h;cx.fillStyle=n%2?wall:dark;cx.fillRect(X,Y,w,h);const c=3,rh=H*.019;for(let k=0;k<Math.min(39,Math.floor((h-6)/rh)*c);k++){cx.fillStyle=night?(b.win[k]<.55?'#ffd98a':'#ffffff14'):(n%2?'#5f8791':'#456c76');cx.globalAlpha=night?.9:.55;cx.fillRect(X+w*(.14+(k%c)*.27),Y+5+(k/c|0)*rh,w*.17,rh*.5)}cx.globalAlpha=1});
  // Hotel Kazakhstan with its crown
  const hx=W*.56,hw=W*.042,hh=H*.235,hy=B-hh;poly(mix('#8f8470',night?'#28514a':'#f3ead6',ok),[hx-hw,B],[hx-hw,hy],[hx+hw,hy],[hx+hw,B]);for(let k=0;k<11;k++){cx.fillStyle=night?(k%3?'#ffd98a':'#ffd98a66'):'#7c9aa0';cx.fillRect(hx-hw*.86,hy+H*.012+k*H*.019,hw*1.72,H*.006)}
  cx.fillStyle='#e6b13c';for(let k=0;k<5;k++)poly('#e6b13c',[hx-hw+k*hw*.4,hy],[hx-hw+(k+.5)*hw*.4,hy-H*.03],[hx-hw+(k+1)*hw*.4,hy]);
  // power plant: coal until it moves to gas
  const e=g[0];smoke(W*.055,H*.43,1-e,1.5,t,.1,night?'#4a4136':'#5d5346');smoke(W*.115,H*.41,1-e,1.6,t,.45,night?'#4a4136':'#5d5346');smoke(W*.175,H*.43,1-e,1.5,t,.75,night?'#4a4136':'#5d5346');if(e>.7)smoke(W*.235,H*.6,(e-.7)*1.3,.5,t,.3,'#ffffff');
  [[.055,.43],[.115,.41],[.175,.43]].forEach(([x,y])=>{const X=x*W,Y=y*H,h=B-Y,w=W*.0095;poly(mix('#8d7f6d','#e8eee8',e),[X-w*1.35,B],[X+w*1.35,B],[X+w*.8,Y],[X-w*.8,Y]);for(const k of [.02,.13,.24])poly('#d0533b',[X-w*(.82+k*.5),Y+h*k],[X+w*(.82+k*.5),Y+h*k],[X+w*(.86+k*.5),Y+h*(k+.055)],[X-w*(.86+k*.5),Y+h*(k+.055)])});
  cx.fillStyle=mix('#5b5145',night?'#1f4a41':'#8fb3a4',e);cx.fillRect(W*.012,B-H*.065,W*.2,H*.066);cx.fillStyle=mix('#4b4238','#d5f25f',e);cx.fillRect(W*.012,B-H*.072,W*.2,H*.01);
  cx.beginPath();cx.moveTo(W*.205,B);cx.quadraticCurveTo(W*.224,B-H*.07,W*.212,B-H*.115);cx.lineTo(W*.258,B-H*.115);cx.quadraticCurveTo(W*.246,B-H*.07,W*.265,B);cx.closePath();cx.fillStyle=mix('#93887a',night?'#5e7f78':'#eef2ec',e);cx.fill();
  // small factory with a filter
  const f=g[16],fx=W*.93;smoke(fx+W*.02,H*.6,1-f,.7,t,.6,'#5d5346',.5);cx.fillStyle=mix('#6b5f50',night?'#2a5c50':'#a9c4b6',f);cx.fillRect(fx-W*.03,B-H*.045,W*.08,H*.046);cx.fillStyle=mix('#7a5a48','#eef2ec',f);cx.fillRect(fx+W*.013,H*.6,W*.014,B-H*.6);if(f>.02){cx.fillStyle='#d5f25f';cx.fillRect(fx+W*.02-W*.013*f,H*.592,W*.026*f,H*.016)}
  // yards, then the homes and their stoves
  cx.fillStyle=mix(night?'#38342a':'#857b62',night?'#16402f':'#6cb27c',ok);cx.fillRect(0,B,W,H-B);
  trees.forEach((q,n)=>{const k=clamp(ok*1.6-.45-n*.02),X=q.x*W,Y=q.y*H,z=W*.02*q.s;cx.strokeStyle='#4a3a2a';cx.lineWidth=2;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X,Y-z);cx.stroke();if(k>0){disc(X,Y-z*1.4,z*k,night?'#2f7a52':'#3f9c5f');for(const [a,b] of [[-.4,-1.2],[.35,-1.6],[.1,-1]])disc(X+a*z,Y+b*z,z*.17*k,'#e0452f')}});
  homes.forEach((q,n)=>{const k=g[n+1],X=q.x*W,Y=q.y*H,w=W*.05*q.s,h=H*.036*q.s;smoke(X+w*.55,Y-h*2.2,1-k,.55*q.s,t,q.p,night?'#574c3e':'#6a5f50',.8);cx.fillStyle=mix('#6d6252','#f4f6f1',k*.8);cx.fillRect(X+w*.42,Y-h*2.2,w*.24,h);cx.fillStyle=mix('#a09380',q.c,k);cx.fillRect(X-w*.85,Y-h,w*1.7,h);poly(mix('#5a4c3e',night?'#1f6a50':'#2c7f4c',k),[X-w,Y-h],[X,Y-h*2],[X+w,Y-h]);cx.fillStyle=night||k<.5?'#ffd98a':'#3b6470';cx.fillRect(X-w*.55,Y-h*.75,w*.34,h*.42);cx.fillRect(X+w*.2,Y-h*.75,w*.34,h*.42)});
  // traffic
  cx.fillStyle='#26302c';cx.fillRect(0,H*.93,W,H*.07);cx.fillStyle='#ffffff55';for(let k=0;k<9;k++)cx.fillRect(W*(k*.12+.02),H*.964,W*.05,2);
  cars.forEach(n=>{const k=g[12+n],X=((n/4+.06+(calm?0:t/21000))%1.24-.12)*W,w=W*(.075+.045*k),h=H*(.02+.016*k),Y=H*.988;smoke(X-3,Y-h*.4,1-k,.42,t,n*.23,'#776b5b',-.8);cx.fillStyle=k>.5?'#d5f25f':['#8a8f8c','#a45a44','#6f7d86','#9b8c6c'][n];cx.beginPath();cx.roundRect(X,Y-h,w,h,3);cx.fill();if(k<=.5){cx.beginPath();cx.roundRect(X+w*.2,Y-h*1.7,w*.55,h,3);cx.fill()}else{cx.fillStyle='#0b2e26';for(let m=0;m<4;m++)cx.fillRect(X+w*(.07+m*.225),Y-h*.82,w*.17,h*.4)}disc(X+w*.22,Y,H*.006,'#e9f3ec');disc(X+w*.78,Y,H*.006,'#e9f3ec')});
  // air sensors
  const q=g[17];if(q>.02)for(const x of [.31,.72]){const X=x*W,Y=H*.93;cx.globalAlpha=q;cx.fillStyle='#e9f3ec';cx.fillRect(X-1.5,Y-H*.07,3,H*.07);disc(X,Y-H*.075,W*.012,'#d5f25f');cx.strokeStyle='#d5f25f';cx.lineWidth=2;const z=calm?.5:t/1800%1;cx.globalAlpha=q*(1-z);cx.beginPath();cx.arc(X,Y-H*.075,W*(.014+.035*z),0,TAU);cx.stroke();cx.globalAlpha=1}
  fog(bad*.42,.4,.62,1);cx.restore()}}})();

// ---------- money: starts at the solar plant paid for by the first green bond (2020); each new block is $100 million of today's $2.9 billion market ----------
const money=(()=>{let zoom=0;const N=[];for(let d=0;d<=10;d++)for(let c=0;c<6;c++){const r=d-c;if(r>=0&&r<5)N.push({c,r})}
 const tiles=N.slice(0,30),plaza=tiles.findIndex(p=>p.c==2&&p.r==2),kind=['home sun wind park home sun','park water home sun park wind','sun home park wind water home','wind home sun park park sun','home sun water park home park'].map(x=>x.split(' '));
 tiles.forEach((p,i)=>{p.k=i==plaza?'plaza':kind[p.r][p.c];p.h=.5+((p.c*7+p.r*11)%6)*.13});
 const live=tiles.filter((_,i)=>i!=plaza).sort((a,b)=>Math.hypot(a.c-2.4,a.r-2)-Math.hypot(b.c-2.4,b.r-2));live.forEach((p,i)=>p.at=i);
 return{n:30,goal:(v,i)=>i==plaza||v*29>=tiles[i].at+.5?1:0,value:v=>{const n=Math.round(v*29);return n<1?T().lab.usdm:T().lab.usd.replace('#',dec(n/10))},
 draw(t,v,g){const a=W*.082,b=a*.56,ox=W*.46,oy=H*.29;cx.save();cx.beginPath();cx.roundRect(0,0,W,H,Math.min(14,W*.03));cx.clip();const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,night?'#122b3c':'#a9d8ec');sky.addColorStop(1,night?'#6d4a4c':'#fbe3cf');cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  // the view opens up from one plant to the whole town
  const want=1.9*Math.pow(1-out(v),1.6);zoom=calm||Math.abs(want-zoom)<.002?want:zoom+(want-zoom)*.07;const zz=.96+zoom,fk=Math.min(1,zoom/1.9),F=[ox+0*a,oy+5*b];cx.translate(W/2,H/2);cx.scale(zz,zz);cx.translate(-(W/2+(F[0]-W/2)*fk),-(H/2+(F[1]-H/2)*fk));
  const P=(c,r,z=0)=>[ox+(c-r)*a,oy+(c+r)*b-z];
  const box=(c,r,m,h,top,left,right)=>{const p=(i,j,z)=>P(c+(i?1-m:m),r+(j?1-m:m),z);poly(left,p(0,1,0),p(1,1,0),p(1,1,h),p(0,1,h));poly(right,p(1,0,0),p(1,1,0),p(1,1,h),p(1,0,h));poly(top,p(0,0,h),p(1,0,h),p(1,1,h),p(0,1,h));return p};
  // base slab
  const e=[P(-.25,-.25),P(6.25,-.25),P(6.25,5.25),P(-.25,5.25)],th=H*.035;poly('#0f3b2f',e[3],e[2],[e[2][0],e[2][1]+th],[e[3][0],e[3][1]+th]);poly('#0b2e26',e[1],e[2],[e[2][0],e[2][1]+th],[e[1][0],e[1][1]+th]);poly(night?'#1b4a3b':'#cfe0cf',...e);
  const tree=(x,y,s)=>{cx.fillStyle='#0b2e26';cx.fillRect(x-1,y-s,2,s);disc(x,y-s*1.4,s*.85,'#3f9c5f');disc(x-s*.25,y-s*1.65,s*.45,'#79bf62')};
  tiles.forEach((p,i)=>{const {c,r}=p,q=g[i],grow=out(part(q,.4,1)),h=a*p.h*2*grow,mid=P(c+.5,r+.5);
   poly(grow>0?(night?'#2c7350':'#8fcb7e'):(night?'#153a2f':'#b7ccb9'),P(c+.06,r+.06),P(c+.94,r+.06),P(c+.94,r+.94),P(c+.06,r+.94));
   if(p.k=='plaza'){ // the first solar plant
    poly('#d5f25f',P(c+.02,r+.02),P(c+.98,r+.02),P(c+.98,r+.98),P(c+.02,r+.98));poly(night?'#2c7350':'#8fcb7e',P(c+.07,r+.07),P(c+.93,r+.07),P(c+.93,r+.93),P(c+.07,r+.93));
    for(let y=0;y<4;y++){const Y=r+.15+y*.19,L=c+.13,Q=c+.87,z=a*.09,q=(x,k)=>P(L+(Q-L)*x,Y+.13*k,z*(1-k));poly('#1c5f86',q(0,0),q(1,0),q(1,1),q(0,1));if(!calm){const f=(t/3200+y*.12)%1.6;if(f<.86)poly('#7fd3df',q(f,0),q(f+.14,0),q(f+.14,1),q(f,1))}cx.strokeStyle='#ffffff88';cx.lineWidth=.6;for(let x=0;x<=6;x++){cx.beginPath();cx.moveTo(...q(x/6,0));cx.lineTo(...q(x/6,1));cx.stroke()}for(const k of [0,.5,1]){cx.beginPath();cx.moveTo(...q(0,k));cx.lineTo(...q(1,k));cx.stroke()}}return}
   if(grow>0){if(p.k=='park')[[.3,.3],[.72,.35],[.4,.72],[.75,.75]].forEach(z=>{const m=P(c+z[0],r+z[1]);tree(m[0],m[1],a*.24*grow)});
    else if(p.k=='water'){const m=P(c+.5,r+.5),R=a*.5,hh=a*.42*grow;cx.fillStyle='#2a8d9c';cx.beginPath();cx.ellipse(m[0],m[1],R,R*.56,0,0,Math.PI);cx.lineTo(m[0]-R,m[1]-hh);cx.ellipse(m[0],m[1]-hh,R,R*.56,0,Math.PI,0,true);cx.fill();cx.fillStyle='#94d6ec';cx.beginPath();cx.ellipse(m[0],m[1]-hh,R,R*.56,0,0,TAU);cx.fill()}
    else if(p.k=='wind'){const hh=a*2.3*grow;cx.fillStyle='#f4f6f1';cx.strokeStyle='#0b2e2655';poly(night?'#f4f6f1':'#0b2e26',[mid[0]-3,mid[1]],[mid[0]+3,mid[1]],[mid[0]+1,mid[1]-hh],[mid[0]-1,mid[1]-hh]);cx.save();cx.translate(mid[0],mid[1]-hh);cx.rotate((calm?0:t/700)+i);for(let n=0;n<3;n++){cx.rotate(TAU/3);poly(night?'#f4f6f1':'#0b2e26',[-1.5,0],[2.5,-a*.3],[0,-a*.95])}cx.restore()}
    else{const sun=p.k=='sun',z=box(c,r,.14,h,sun?'#d5f25f':'#a6e3b4','#f4f6f1','#c4d3c9');const rows=Math.max(1,Math.floor(h/(a*.26)));cx.fillStyle='#1f7a4d';for(let n=0;n<rows;n++)for(const s of [0,1])for(const f of [.25,.62]){const y0=h*(n+.35)/rows,y1=y0+a*.11,q0=(u,y)=>s?P(c+.86,r+.14+.72*(1-u),y):P(c+.14+.72*u,r+.86,y);poly(s?'#1f7a4d':'#2a8d9c',q0(f-.08,y0),q0(f+.1,y0),q0(f+.1,y1),q0(f-.08,y1))}
     if(sun)for(const f of [.24,.5,.76])poly('#14506a',P(c+f-.09,r+.22,h),P(c+f+.09,r+.22,h),P(c+f+.09,r+.78,h),P(c+f-.09,r+.78,h))}}
   if(q>.01&&q<.5){const f=part(q,0,.42),y=mid[1]-(1-f*f)*H*.4;cx.globalAlpha=1-part(q,.42,.5);cx.fillStyle='#8fae2b';cx.beginPath();cx.ellipse(mid[0],y+4,a*.34,a*.2,0,0,TAU);cx.fill();cx.fillStyle='#d5f25f';cx.beginPath();cx.ellipse(mid[0],y,a*.34,a*.2,0,0,TAU);cx.fill();cx.fillStyle='#0b2e26';cx.font=`600 ${a*.3}px Geologica,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('$',mid[0],y+1);cx.globalAlpha=1}});
  cx.restore();
  // the pin stays on the first plant, so it can still be found in the town
  const p0=P(2.5,2.5),k=1-fk,X=W/2+zz*(p0[0]-W/2-(F[0]-W/2)*fk),E=H/2+zz*(p0[1]-H/2-(F[1]-H/2)*fk),f=Math.max(13,W*(.034-.008*k)),Y=H*(.27-.15*k),s=k>.6?'2020':T().lab.first;cx.font=`600 ${f}px Onest,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';const w=cx.measureText(s).width+f*1.5;cx.fillStyle='#d5f25f';cx.fillRect(X-1,Y+f*.9,2,E-Y-f*.9);disc(X,E,4,'#d5f25f');cx.beginPath();cx.roundRect(X-w/2,Y-f,w,f*2,f);cx.fill();cx.fillStyle='#0b221c';cx.fillText(s,X,Y+1)}}})();

const S={res:energy,bat:air,forum:money},seenIntro={},touched={};
let key='',s=null,g=[],v=0,auto=0,seen=false,run=false,shown='',io;
const done=()=>calm||seenIntro[key];
function read(){const L=T().lab[key],a=s.value(v),k=a+key+document.documentElement.lang+!!auto;if(k==shown)return;shown=k;
 $('sea-km').textContent=a;$('sea-when').textContent=v<=.004?L.start:v>=.996?L.end:L.mid;const r=$('sea-in');if(document.activeElement!=r||auto)r.value=Math.round(v*100);r.style.setProperty('--v',v*100+'%');r.setAttribute('aria-valuetext',a);
 document.querySelectorAll('#sea-list li').forEach((l,i)=>l.classList.toggle('on',!!done()&&!auto&&v>=(s.at?s.at[i]:(i+1)*.2)-.005))}
let last=0;
function loop(t){run=false;if(!s||!cv.isConnected||!seen||!W)return;const dt=Math.min(50,t-last)/16.7;last=t;
 if(auto){auto+=Math.min(60,dt*16.7);const k=clamp(auto/4600);v=k<.3?1:1-Math.pow((k-.3)/.7,.8);if(k==1){auto=0;v=0;seenIntro[key]=1;shown='';$('lab-scene').classList.add('ready')}}
 for(let i=0;i<s.n;i++){const d=s.goal(v,i)-g[i];g[i]=calm||Math.abs(d)<.004?s.goal(v,i):g[i]+clamp(d*.12,-.09,.035)*dt}
 ink=getComputedStyle(cv).color;night=document.documentElement.dataset.sky=='dusk';cx.clearRect(0,0,W,H);s.draw(t,v,g);read();if(!calm){run=true;requestAnimationFrame(loop)}}
const kick=()=>{if(s&&!run){run=true;requestAnimationFrame(loop)}};
function size(){if(!s||!cv?.clientWidth)return;const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);kick()}
addEventListener('resize',size);

// markup shared by all four
function mount(host,k,link){
 io?.disconnect();document.getElementById('lab-scene')?.remove();const t=T(),wama=k=='wama',L=wama?{h:t.tAral,lead:t.aralLead,drag:t.seaDrag,list:t.sea,src:t.seaSrc}:t.lab[k];
 host.innerHTML=`<div class="sea" id="lab-scene" data-e="${k}"><div class="col"><h2>${L.h}</h2><p class="tl">${L.lead}</p><div><p id="sea-when"></p><div class="big" id="sea-km"></div></div><div class="drag"><label for="sea-in">${L.drag}</label><input id="sea-in" type="range" min="0" max="100"></div><ul id="sea-list">${L.list.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>${link}<p class="src">${L.src}</p></div><canvas id="sea" aria-hidden="true" style="aspect-ratio:${wama?Aral.ratio:RATIO[k]}"></canvas></div>`;
 if(wama){s=null;Aral.mount();return}
 key=k;s=S[k];cv=$('sea');cx=cv.getContext('2d');shown='';auto=0;v=done()?(calm?1:0):1;g=Array.from({length:s.n},(_,i)=>s.goal(v,i));if(done())$('lab-scene').classList.add('ready');read();
 io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen){if(!touched[key]&&!calm&&cv.isConnected){auto=0;seenIntro[key]=0;v=1;g=g.map((_,i)=>s.goal(1,i));shown='';$('lab-scene').classList.remove('ready');read()}return}size();if(e.intersectionRatio>=.55&&!done()&&!auto)auto=1},{threshold:[0,.55],rootMargin:'-58px 0px 0px'});io.observe(cv);
 $('sea-in').oninput=e=>{auto=0;seenIntro[key]=touched[key]=1;$('lab-scene').classList.add('ready');v=e.target.value/100;shown='';read();kick()}}
return{mount,redraw:kick}})();
