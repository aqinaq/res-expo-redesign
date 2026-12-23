// "I have / I need" matcher and the growing badge.
window.Play=(()=>{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// what the visitor needs -> [event, section, next step]
const GO=[[['wama','11','pro'],['wama','10','pro'],['wama','11','stand']],[['wama','08','pro'],['wama','07','pro'],['wama','09','pro']],[['bat','06','pro'],['bat','05','pro'],['forum',0,'tickets']],[['res','02','pro'],['res','03','pro'],['wama','10','pro']],[['forum',0,'tickets'],['res','01','pro'],['forum',3,'tickets']],[['res',0,'stand'],['forum',0,'speaker'],['res',0,'startup']],[['res',0,'register'],['res',0,'media']]];
const HREF={pro:'#register-pro',stand:'#stand',tickets:'#tickets',speaker:'#stand-speaker',startup:'#stand-startup',register:'#register',media:'#register-media'};
const COL=['#d5f25f','#94d6ec','#c9b8f5','#f4ab82','#a6e3b4','#f3d56b','#7fc36a','#efe6d2'],TO=['res','wama','res','wama','res','forum','wama','res'];
let have=-1,need=-1,name='',picks=new Set(),cur=null,goal=null,cv,cx,alive=false;
const D=()=>DATA[document.documentElement.lang],T=()=>TEXT[document.documentElement.lang];
const matchHTML=t=>`<div class="mt"><div><h3>${t.have}</h3><div class="pick" id="m-have">${t.match.map((m,i)=>`<button data-h="${i}" aria-pressed="${i==have}">${m[0]}</button>`).join('')}</div></div><div><h3>${t.need}</h3><div class="pick" id="m-need"></div></div></div><div id="m-out" aria-live="polite"${need<0?' hidden':''}></div>`;
function needs(anim){const b=$('m-need'),t=T();b.innerHTML=have<0?`<p class="soft">${t.needFirst}</p>`:t.match[have][1].map((n,i)=>`<button data-w="${i}" aria-pressed="${i==need}">${n}</button>`).join('');if(anim)Motion.cascade(b)}
function answer(){if(have<0||need<0)return;const t=T(),d=D(),[e,s,go]=GO[have][need],ev=d.dir[e],it=ev.groups.flatMap(g=>g.items),sec=typeof s=='string'?it.find(x=>x.n==s):null;
 const photo=sec?`event/${e}-${s}`:go=='startup'?'gallery/42':go=='media'?'gallery/85':go=='speaker'?'gallery/22':go=='stand'?'gallery/79':go=='register'?'gallery/3':'event/forum-cover-panel';
 const generic=go=='register'||go=='media'||go=='startup'||go=='speaker'||(go=='stand'&&!sec),head=generic?t.goHead[go]:e=='forum'?'Green Investment Forum':{res:'RES+ EXPO',bat:'BAT+ EXPO',wama:'WAMA+ EXPO'}[e];
 $('m-out').innerHTML=`<div class="ans lit" style="--c:var(--${generic?'res':e})"><img src="img/${photo}.webp" alt=""><div><p>${t.match[have][0]} → ${t.match[have][1][need]}</p><h3>${head}</h3>${sec?`<p class="tl">${sec.title}</p><p>${sec.desc}</p>`:generic?`<p>${t.goText[go]}</p>`:`<p class="tl">${typeof s=='number'?it[s].title:ev.tagline}</p><p>${ev.text}</p>`}<div class="btns"><a class="btn hot" href="${HREF[go]}">${t.goBtn[go]}</a><a class="btn" href="${generic?'#events':'#'+e}">${generic?t.events:t.seeEvent}</a></div></div></div>`}
function mountMatch(){needs();answer();$('m-have').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;have=+b.dataset.h;need=-1;mark('m-have',b);needs(true);Motion.fold($('m-out'),false)};
 $('m-need').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;need=+b.dataset.w;mark('m-need',b);const o=$('m-out');if(o.hidden){answer();Motion.fold(o,true)}else Motion.swap(o,answer)}}
const mark=(id,b)=>$(id).querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));

const badgeHTML=(t,d,esc)=>`<div class="bd"><canvas id="bdg" role="img" aria-label="${t.badgeAlt}"></canvas><div class="col"><h2>${t.tBadge}</h2><p>${t.badgeLead}</p><div class="f"><label for="b-name">${t.badgeName}</label><input id="b-name" maxlength="22" autocomplete="off" value="${esc(name)}"></div><div><p id="b-l">${t.badgePick}</p><div class="tags" role="group" aria-labelledby="b-l" id="b-z">${d.thematic.zones.map((z,i)=>`<button class="chip" data-z="${i}" style="--c:${COL[i]}" aria-pressed="${picks.has(i)}">${t.sent(z.title)}</button>`).join('')}</div></div><div id="b-go" aria-live="polite"></div><p class="soft">${t.badgeNote}</p></div></div>`;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function target(){let h=2166136261;const s=name.trim().toLowerCase()||'res+';const R=()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296};for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619);R();const c=[...picks].sort();
 return Array.from({length:8},(_,i)=>[(R()-.5)*1.5,R()*6.28,1+R()*2.6,.5+.5*R(),.35+.4*R(),(R()-.5)*1.1,...rgb(c.length?COL[c[i%c.length]]:['#1f7a4d','#5fae5a'][i%2])])}
function paint(){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;if(cv.width!=Math.round(w*d)){cv.width=w*d;cv.height=h*d}cx.setTransform(d,0,0,d,0,0);
 cx.fillStyle='#0b2e26';cx.fillRect(0,0,w,h);const base=h*.72,sw=w/8;cx.save();cx.beginPath();cx.rect(0,0,w,base);cx.clip();
 cur.forEach((p,i)=>{const top=base*(1-p[3]*.96),L=[],Rr=[];for(let k=0;k<=30;k++){const u=k/30,y=base+(top-base)*u,c=(i+.5)*sw+sw*(p[0]*Math.sin(u*p[2]*2+p[1])*u+p[5]*u*u*.6),half=sw*.46*(1-u*p[4])*(1-Math.pow(u,9));L.push([c-half,y]);Rr.unshift([c+half,y])}
  cx.beginPath();L.concat(Rr).forEach((q,k)=>cx[k?'lineTo':'moveTo'](...q));cx.closePath();cx.fillStyle=`rgb(${p.slice(6).map(Math.round)})`;cx.globalAlpha=.93;cx.fill()});cx.restore();cx.globalAlpha=1;
 cx.fillStyle='#f4f6f1';cx.fillRect(0,base,w,h-base);cx.fillStyle='#0b221c';const pad=w*.06,nm=name.trim()||T().badgeYou;let fs=w*.115;cx.font=`500 ${fs}px Geologica,sans-serif`;while(cx.measureText(nm).width>w-pad*2&&fs>12)cx.font=`500 ${--fs}px Geologica,sans-serif`;cx.textBaseline='alphabetic';cx.fillText(nm,pad,base+h*.105);
 cx.font=`500 ${w*.042}px Onest,sans-serif`;cx.fillText('RES+ EXPO 2027',pad,base+h*.17);cx.fillStyle='#4c6158';cx.fillText(T().badgeStamp,pad,base+h*.222)}
function grow(){if(!cv.isConnected){alive=false;return}let mv=0;cur.forEach((p,i)=>p.forEach((x,k)=>{const d=goal[i][k]-x;mv=Math.max(mv,Math.abs(d)/(k>5?90:1));p[k]+=d*(calm?1:.075)}));paint();if(mv>.002&&!calm)requestAnimationFrame(grow);else alive=false}
function morph(){goal=target();if(!alive){alive=true;requestAnimationFrame(grow)}}
function advise(){const e=[...new Set([...picks].map(i=>TO[i]))],N={res:'RES+ EXPO',bat:'BAT+ EXPO',wama:'WAMA+ EXPO',forum:'Green Investment Forum'};$('b-go').innerHTML=e.length?`<p>${T().badgeGo}</p><div class="tags">${e.map(x=>`<a class="chip lit" style="background:var(--${x})" href="#${x}">${N[x]}</a>`).join('')}</div>`:''}
let bio;
function mountBadge(){bio?.disconnect();cv=$('bdg');cx=cv.getContext('2d');alive=false;if(!cur){cur=target().map(p=>[0,p[1],p[2],.02,p[4],0,...p.slice(6)])}goal=target();advise();
 bio=new IntersectionObserver(([e])=>{if(e.isIntersecting)morph()},{threshold:.25});bio.observe(cv);
 $('b-name').oninput=e=>{name=e.target.value;morph()};$('b-z').onclick=e=>{const b=e.target.closest('[data-z]');if(!b)return;const i=+b.dataset.z;picks.has(i)?picks.delete(i):picks.add(i);b.setAttribute('aria-pressed',picks.has(i));advise();morph()}}
addEventListener('resize',()=>cv?.clientWidth&&cur&&paint());document.fonts?.ready.then(()=>cv?.clientWidth&&cur&&paint());
return{matchHTML,mountMatch,badgeHTML,mountBadge}})();
