{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],SITE='https://res-expo.com/';
let lang='en';try{lang=localStorage.getItem('res-lang')||'en'}catch{}if(!TEXT[lang])lang='en';
let T,D,back=0,order={basic:0,standard:1,premium:0,gala:0};
const EV=['res','bat','wama','forum'],NAME={res:'RES+ EXPO',bat:'BAT+ EXPO',wama:'WAMA+ EXPO',forum:'Green Investment Forum'};
const COVER={res:'res-cover-swiss',bat:'bat-cover',wama:'wama-cover-damu',forum:'forum-cover-panel'};
const STAND={res:[['gallery/99','LONGi, Solarway'],['event/res-stand-qaztehna','QazTehna'],['event/res-stand-allur','Allur']],bat:[['gallery/79','ERG'],['gallery/102','AuaSense'],['gallery/56','IGTIC']],wama:[['gallery/106','First Recycling'],['gallery/72','UNICEF']],forum:[['gallery/80','Freedom Bank'],['gallery/87','China Construction Bank'],['gallery/86','CEBC']]};
const ZONE=['energy','water','smart-city','waste','climate','esg','agro','construction'];
const FACE=['erlan_nysanbaev',...Array.from({length:16},(_,i)=>'speaker'+(i+1))];
const VID=['oshurbaev','kenesova','torebekov','wu','chan','sahmetov','sadirov','altaev','izbasarov','serikov'];
const NEWS=['page221633103','page139192823','page139165293'];
const NET={basic:[135e3,15e4],standard:[27e4,3e5],premium:[54e4,6e5],gala:[1e5,1e5]};
const isEarly=()=>Date.now()<Date.parse('2027-02-20T00:00:00+05:00');
const price=(k,i=isEarly()?0:1)=>Math.round(NET[k][i]*1.16),money=n=>n.toString().replace(/\B(?=(\d{3})+$)/g,' ')+' ₸';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=s=>s.toLowerCase().replace(/(^|[\s"«“-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
const img=(src,alt='',eager)=>`<img src="img/${src}.webp" alt="${esc(alt)}"${eager?'':' loading="lazy"'} decoding="async">`;
const sent=s=>(s.charAt(0)+s.slice(1).toLowerCase()).replace(/(?<!\p{L})(ai|esg|жи|res\+?|expo)(?!\p{L})/giu,m=>m.toUpperCase());
const btn=(href,t,hot)=>`<a class="btn${hot?' hot':''}" href="${href}"${/^http/.test(href)?' target="_blank" rel="noopener"':''}>${t}</a>`;
const title=(t,extra='',tag='h2')=>`<div class="title"><${tag}>${t}</${tag}>${extra}</div>`;
const num=(n,l)=>`<div class="num"><div class="big">${n}</div><p>${l}</p></div>`;
const person=i=>`<article class="ps"><figure><div class="im">${img('people/'+FACE[i],D.speakers.names[i])}</div><figcaption><small>${D.speakers.tags[i]}</small><h3>${D.speakers.names[i]}</h3><p>${D.speakers.roles[i]}</p></figcaption></figure></article>`;
const logo=([f,n,u])=>{const im=img('logo/'+f,n||'Logo');return u?`<a class="lg" href="${esc(u)}" target="_blank" rel="noopener">${im}</a>`:`<div class="lg">${im}</div>`};

// the logo cut into its own letters (x, y, width, height in the 600 x 209 image), nearest to the saiga first
const LOGO=`<span class="rs">${[[485,112,86,83],[562,5,33,34],[497,38,58,57],[436,112,48,83],[430,26,55,82],[368,112,65,83],[379,26,48,82],[320,112,47,83],[320,26,55,82],[13,26,284,170]].map(([x,y,w,h],i)=>`<i style="--x:${x};--y:${y};--w:${w};--h:${h}"${i==2?' class="pl"':''}></i>`).join('')}</span>`;
function chrome(){
 const nav=[['#events',T.events],['#speakers',T.speakers],['#gallery',T.gallery],['#partners',T.partners],['#tickets',T.tickets],['#register',T.register]];
 $('head').innerHTML=`<nav class="row" aria-label="${T.menu}"><a class="logo" href="#top" aria-label="RES+ EXPO">${LOGO}</a><button id="sky"></button>${nav.map(n=>`<a href="${n[0]}" aria-label="${n[1]}">${letters(n[1])}</a>`).join('')}<button id="lang" aria-label="${lang=='en'?'Қаз':'Eng'}" lang="${lang=='en'?'kk':'en'}">${letters(lang=='en'?'Қаз':'Eng')}</button><button class="burger" id="burger" aria-label="${T.menu}">${letters(T.menu)}</button><a class="cta" href="#stand" aria-label="${T.stand}">${letters(T.stand)}</a></nav>`;
 $('menu').setAttribute('aria-label',T.menu);
 $('menu').innerHTML=`<button class="x" aria-label="${T.close}">×</button><nav>${EV.map(e=>[`#${e}`,NAME[e]]).concat([['#lab',T.tLab]],nav.slice(1)).map((n,i)=>`<a style="--n:${i}" href="${n[0]}">${n[1]}</a>`).join('')}</nav>`;
 $('lang').onclick=()=>{lang=lang=='en'?'kk':'en';try{localStorage.setItem('res-lang',lang)}catch{}Motion.fade(()=>{const y=scrollY/document.documentElement.scrollHeight;all();Motion.jump(y*document.documentElement.scrollHeight)})};
 $('burger').onclick=()=>$('menu').showModal();$('menu').onclick=e=>{if(e.target.closest('a,.x'))$('menu').close()};
 const f=D.footer,so=[['Instagram','https://www.instagram.com/resplusexpo/'],['LinkedIn','https://www.linkedin.com/showcase/resplusexpo/'],['YouTube','https://www.youtube.com/@resplusexpo'],['Telegram','https://t.me/resplusexpo'],['Facebook','https://www.facebook.com/resplusexpo/'],['Threads','https://www.threads.com/@resplusexpo']];
 $('foot').innerHTML=`<div class="fcta"><div class="big">${D.hero.date}<br>${D.hero.venue}</div><div class="btns" style="color:var(--ink)">${btn('#stand',T.stand,1)}${btn('#register',T.register)}</div></div>
 <div class="fg"><div><h3>${T.events}</h3>${EV.map(e=>`<a href="#${e}">${NAME[e]}</a>`).join('')}<a href="#startups">${D.startupCompetition.title}</a></div><div><h3>${T.contact}</h3>${[[f.inqGeneral,'office@res-expo.com'],[f.inqSales,'sales@res-expo.com'],[f.inqMedia,'marketing@res-expo.com']].map(c=>`<a href="mailto:${c[1]}">${c[0]}<br><b>${c[1]}</b></a>`).join('')}<a href="https://wa.me/77750266688" target="_blank" rel="noopener">${f.inqPhone}<br><b>+7 775 026 66 88</b></a></div><div><h3>${T.follow}</h3>${so.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div><div><h3>${T.legal}</h3><a href="${SITE}policy" target="_blank" rel="noopener">${f.privacy}</a><a href="${SITE}oferta" target="_blank" rel="noopener">${f.oferta}</a><span>${f.requisites}</span></div></div>
 <div class="fine"><p>${T.source} <a href="#about">${T.aboutTitle}</a></p><p>${f.disclaimer}</p></div>`}

function home(){
 const a=D.about,z=D.thematic.zones,left=Math.max(0,Math.round((Date.UTC(2027,4,5)-Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()))/864e5)),G=['#1f7a4d','#3f9c5f','#79bf62','#b4dc5c'];
 const head=id=>`${T.h1} <span class="gap"${id}></span> ${T.h2}<br>${T.h3}`,L=DATA.logos,c=D.reg.choice.cards;
 $('home').innerHTML=`<div id="stage"><div class="pin" id="pin"><div class="txt" id="under"><h1 class="h">${head(' id="gap"')}</h1><p>${T.lead}</p></div><canvas id="globe" aria-hidden="true"></canvas><div class="txt" id="over" aria-hidden="true"><div class="h">${head('')}</div><p>${T.lead}</p></div><div aria-hidden="true">${['gallery/3','event/wama-10','gallery/20','event/res-01','gallery/85','event/res-04','gallery/77','gallery/84'].map(s=>`<div class="tile">${img(s,'',1)}</div>`).join('')}</div>${img('logo-white','',1).replace('<img','<img class="mark" id="mark"')}<p class="say" id="say">${T.say}</p></div></div>
 <section id="events">${title(T.tEvents,`<p>${D.dir.ui.homeLead}</p>`)}<div class="grid g4">${EV.map(e=>`<a class="ev" style="--c:var(--${e})" href="#${e}">${img('event/'+COVER[e])}<h3>${NAME[e]}</h3><p>${D.dir[e].tagline}</p><div class="big">${D.dir[e].market[0].num}</div><p>${D.dir[e].market[0].label}</p></a>`).join('')}</div></section>
 <section id="results">${title(T.tResults,btn('https://drive.google.com/drive/folders/1VCIN5dLyig12NlLoKUpv2EEnM4VWZ8C_?usp=sharing',T.report))}<div class="grid g2"><div class="lead"><p>${a.deals_text}</p><div><div class="big">${a.deals_amount}</div><p>${a.deals_label}, 2026</p></div></div><div class="nums five">${num(a.stat1_num,a.stat1_desc)}${num(a.stat_exhibitors_num,a.stat_exhibitors_desc)}${num(a.stat_countries_num,a.stat_countries_desc)}${num(a.stat_b2b_num,a.stat_b2b_desc)}${num(a.stat_mou_num,a.stat_mou_desc)}</div></div>
 <div class="field"><h3>${left?T.days(left):T.open}</h3><p class="soft">${T.grow}</p><div id="field" aria-hidden="true">${Array.from({length:365},(_,i)=>`<i${i<365-left?` style="background:${G[(i*7+(i>>3)*5)%4]}"`:''}></i>`).join('')}</div></div></section>
 <section id="themes">${title(T.tThemes)}<div class="strips">${z.map((x,i)=>`<button aria-pressed="${!i}">${img('zone/'+ZONE[i])}<span><b>${sent(x.title)}</b><i>${x.desc}</i></span></button>`).join('')}</div></section>
 <section id="lab"><div class="tabs" role="group" aria-label="${T.labPick}">${EV.map(e=>`<button data-lab="${e}" style="--c:var(--${e})"><b>${e=='wama'?T.tAral:T.lab[e].h}</b><span>${NAME[e]}</span></button>`).join('')}</div><div id="lab-home"></div></section>
 <section id="moments">${title(T.tGallery,`<div class="pair">${btn('https://www.youtube.com/watch?v=pnlASh029Rs',T.film)}${btn('#gallery',T.allPhotos,1)}</div>`)}<div class="mosaic">${[84,20,46,85,82,70,10,102].map(i=>`<button data-p="${i}" aria-label="${T.photo(i)}">${img('gallery/'+i)}</button>`).join('')}</div></section>
 <section id="people">${title(T.tSpeakers,btn('#speakers',T.allSpeakers,1))}<div class="grid g6">${[1,3,4,14,11,16].map(person).join('')}</div></section>
 <section id="voices">${title(T.tVoices,arrows('r1'))}<div class="rail" id="r1" tabindex="0">${D.reviews.list.map(r=>`<figure><blockquote>${r.text}</blockquote><cite><b>${r.name}</b>${r.title}</cite></figure>`).join('')}</div>
 <div class="title" style="padding-top:44px"><h3 style="font-size:32px">${T.invite}</h3><div style="display:flex;gap:10px;flex-wrap:wrap">${btn('https://www.youtube.com/@resplusexpo',T.yt)}${arrows('r2')}</div></div><div class="rail v" id="r2" tabindex="0">${D.partnersInvite.list.map((p,i)=>`<article>${img('video/'+VID[i],cap(p.name.replace(/\n/g,' ')))}<div><b>${cap(p.name.replace(/\n/g,' '))}</b><p>${T.roles[i]}</p></div></article>`).join('')}</div></section>
 <section id="startups" class="split" style="background:var(--lime)"><div><h2>${T.tStartup}</h2><div class="col"><h3>${D.startupCompetition.title}</h3><p>${D.startupCompetition.subtitle}. ${D.startupCompetition.limitedSlots}.</p><ul class="tags">${D.startupCompetition.focusAreas.map(x=>`<li>${x}</li>`).join('')}</ul></div>${btn('#stand-startup',D.startupCompetition.cta,1)}</div>${img('gallery/42')}</section>
 <section id="tickets">${title(T.tTickets,`<p>${D.dlg.subtitle}. ${isEarly()?D.dlg.early+'.':''}</p>`)}<div class="grid g3">${['basic','standard','premium'].map(k=>`<article class="pk"><h3>${D.dlg.names[k]}</h3><div><div class="big">${money(price(k))}</div><p class="soft">${isEarly()?D.dlg.regularFrom.replace('{p}',money(price(k,1))):D.dlg.inclVat}</p></div><p class="b2b">${D.dlg.meetings[NETB[k]]}</p>${D.dlg.plus[k]?`<p>${D.dlg.plus[k]}</p>`:''}<ul>${D.dlg.items[k].map(i=>`<li${i.muted?' class="no"':''}>${i.text||i}</li>`).join('')}</ul><button class="btn${k=='standard'?' hot':''}" data-add="${k}">${D.dlg.buy}</button></article>`).join('')}</div>
 <div class="calc" id="calc"></div></section>
 <section id="news">${title(T.tNews)}<div class="grid g3">${D.news.list.map((n,i)=>`<a class="nw" href="https://res2026expo.kz/${NEWS[i]}.html" target="_blank" rel="noopener">${img('news/news'+(i+1))}<h3>${n.title}</h3><p>${n.desc}</p></a>`).join('')}</div></section>
 <section id="sponsors">${title(T.tPartners,btn('#partners',T.allPartners,1))}<div class="grid lgs">${[...L.golden,...L.bronze,...L.exclusive,...L.film,...L.startup].map(logo).join('')}</div></section>
 <section id="visit">${title(T.tVisit,`<p>${D.location.address.replace(/<br ?\/?>/g,' ')}</p>`)}<div class="grid g4">${[['visitor','#register'],['buyer','#register-pro'],['media','#register-media']].map(([k,h],i)=>`<div class="col"><h3>${c[k].title}</h3><p>${c[k].text}</p>${btn(h,c[k].cta,!i)}</div>`).join('')}<div class="col"><h3>${T.programme}</h3><p>${D.program.title2027}. ${D.program.soon}</p>${btn(SITE+'#program2027',T.official)}</div></div>
 <div class="split">${img('gallery/75')}<div><h2 style="font-size:clamp(28px,3.4vw,46px)">${sent(D.about.title)}</h2>${D.about.text.split(/(?:<br ?\/?>)+/).map(p=>`<p>${p}</p>`).join('')}<div style="display:flex;gap:18px;align-items:center">${img('badge').replace('<img','<img style="width:92px"')}<p>${sent(D.smartPlastic)}</p></div></div></div></section>`;
 $('field').onpointerover=e=>{if(e.target.tagName!='I')return;e.target.style.background=G[Math.random()*4|0];if(!Motion.calm)e.target.animate([{scale:.3},{scale:1.35},{scale:1}],{duration:450,easing:'ease-out'})};
 const st=$$('.strips button');st.forEach(b=>{const on=()=>st.forEach(x=>x.setAttribute('aria-pressed',x==b));b.onclick=on;b.onpointerenter=e=>e.pointerType=='mouse'&&innerWidth>980&&on();b.onfocus=()=>innerWidth>980&&on()});
 $$('[data-add]').forEach(b=>b.onclick=()=>{order[b.dataset.add]=Math.max(1,order[b.dataset.add]);calc();Motion.to(Motion.topOf($('calc'))-60)});
 $$('[data-lab]').forEach(b=>b.onclick=()=>{if(b.dataset.lab==labKey)return;labKey=b.dataset.lab;tabs();Motion.swap($('lab-home'),()=>lab($('lab-home'),labKey))});
 calc();Globe.mount()}
// The scene lives in one place at a time: homepage tabs, or its own event page.
let labKey='wama';
const tabs=()=>$$('[data-lab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lab==labKey)),lab=(host,e,own)=>Lab.mount(host,e,own?btn('#stand',T.stand,1):btn('#'+e,`${T.seeEv} ${NAME[e]}`));
const NETB={basic:3,standard:5,premium:10};
const arrows=id=>`<div class="arrows"><button data-rail="${id}" data-d="-1" aria-label="${T.prev}">←</button><button data-rail="${id}" data-d="1" aria-label="${T.nxt}">→</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rail]');if(b){const r=$(b.dataset.rail);r.scrollBy({left:b.dataset.d*r.firstElementChild.offsetWidth,behavior:'smooth'})}const p=e.target.closest('[data-p]');if(p)light(+p.dataset.p,p)});

// Price calculator: figures roll like a meter, tickets fly from the row into the order.
let calcIO;
const sums=()=>{const k=Object.keys(order),tot=k.reduce((s,x)=>s+price(x)*order[x],0),net=k.reduce((s,x)=>s+NET[x][isEarly()?0:1]*order[x],0);return[net,tot-net,tot]};
function roll(el,text){ // characters are matched from the right, so units stay units
 const c=[...text].reverse(),old=[...el.children].reverse();
 c.forEach((ch,i)=>{const dg=/\d/.test(ch);let s=old[i];
  if(!s||(s.className=='dg')!=dg){const n=document.createElement('span');if(dg){n.className='dg';n.innerHTML='<i>'+[...'0123456789'].map(x=>`<b>${x}</b>`).join('')+'</i>'}else n.textContent=ch;s?s.replaceWith(n):el.prepend(n);s=n;s.offsetWidth}
  if(dg)s.firstChild.style.translate=`0 ${-ch*10}%`;else s.textContent=ch});
 old.slice(c.length).forEach(s=>s.remove())}
function calc(){const fig='<span class="sr"></span><span class="roll" aria-hidden="true"></span>';
 const row=k=>{const n=k=='gala'?T.gala:D.dlg.names[k];return `<div class="line pr" data-k="${k}"><div><b>${n}</b><br><span class="soft">${money(price(k))}</span></div><div class="step"><button data-s="${k}" data-d="-1" aria-label="${n}: ${T.less}">–</button><output>${fig}</output><button data-s="${k}" data-d="1" aria-label="${n}: ${T.more}">+</button></div></div>`};
 $('calc').innerHTML=`<div><h3>${T.calc}</h3>${Object.keys(order).map(row).join('')}<p class="soft" style="padding-top:12px">${D.dlg.galaText}</p></div><div><div><div class="line" style="border:0"><span>${T.net}</span><span class="fig">${fig}</span></div><div class="line"><span>${T.vat}</span><span class="fig">${fig}</span></div><p style="margin-top:28px">${T.total}</p><div class="big sum fig" aria-live="polite">${fig}</div></div><div class="stubs" aria-hidden="true"></div><div style="color:var(--ink)">${btn(SITE+'#delegates',T.buy)}</div></div>`;
 $$('[data-s]',$('calc')).forEach(b=>b.onclick=()=>{const k=b.dataset.s;order[k]=Math.min(20,Math.max(0,order[k]+ +b.dataset.d));bill(b);if(b.disabled)b.parentNode.querySelector('button:not(:disabled)').focus({preventScroll:true})});
 bill(null,!Motion.calm);
 if(!Motion.calm){calcIO?.disconnect();calcIO=new IntersectionObserver(([e])=>{if(e.isIntersecting){calcIO.disconnect();bill()}},{threshold:.25});calcIO.observe($('calc'))}}
function bill(from,zero){const c=$('calc'),v=sums();
 $$('.fig',c).forEach((f,i)=>{f.firstChild.textContent=money(v[i]);roll(f.lastChild,money(zero?0:v[i]))});
 $$('.pr',c).forEach(r=>{const n=order[r.dataset.k],o=r.querySelector('output'),[a,b]=r.querySelectorAll('button');o.firstChild.textContent=n;roll(o.lastChild,String(zero?0:n));a.disabled=!n;b.disabled=n>19;r.classList.toggle('on',!zero&&n>0)});
 if(!zero)stubs(from)}
function stubs(from){const box=$('calc').querySelector('.stubs'),want=[];for(const k in order)for(let i=0;i<order[k];i++)want.push(k+i);
 const have=new Map($$('.stub:not(.out)',box).map(e=>[e.dataset.id,e])),w=96,gap=Math.min(w+10,(box.clientWidth-w-6)/Math.max(1,want.length-1)),ease='cubic-bezier(.3,.8,.2,1)';
 have.forEach((e,id)=>{if(want.includes(id))return;e.classList.add('out');if(Motion.calm)return e.remove();e.animate([{},{transform:'translateY(70px) rotate(14deg)',opacity:0}],{duration:380,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove()});
 want.forEach((id,i)=>{let e=have.get(id);const k=id.replace(/\d+$/,''),fresh=!e;
  if(fresh){e=document.createElement('div');e.className='stub';e.dataset.id=id;e.dataset.k=k;e.innerHTML=`<b>${k=='gala'?T.gala:D.dlg.names[k]}</b><span>RES+ 2027</span>`;e.style.transition='none';box.append(e)}
  e.style.zIndex=i;e.style.translate=3+i*gap+'px 0';e.style.rotate=(i*37%7-3)*.8+'deg';if(fresh){e.offsetWidth;e.style.transition=''}
  if(!fresh||Motion.calm)return;
  if(from){const a=from.getBoundingClientRect(),b=box.getBoundingClientRect(),dx=a.left+a.width/2-b.left-3-i*gap-w/2,dy=a.top+a.height/2-b.top-b.height/2;
   e.animate([{transform:`translate(${dx}px,${dy}px) scale(.3) rotate(-25deg)`,opacity:0},{transform:`translate(${dx*.5}px,${dy*.5-60}px) scale(1.12) rotate(9deg)`,opacity:1,offset:.5},{transform:'none',opacity:1}],{duration:700,easing:ease})}
  else e.animate([{transform:'translateY(50px) rotate(12deg)',opacity:0},{transform:'none',opacity:1}],{duration:650,delay:250+i*90,easing:ease,fill:'backwards'})})}
addEventListener('resize',()=>{if($('calc')?.querySelector('.stub'))stubs()});

function eventPage(e){const d=D.dir[e],u=D.dir.ui,nx=EV[(EV.indexOf(e)+1)%4];let first=1;
 const items=d.groups.map(g=>(g.title?`<h3 style="padding:28px var(--pad) 16px;font-size:24px">${g.title}</h3>`:'')+(e=='forum'?`<ul class="grid mk">${g.items.map(i=>`<li><h3 style="font-size:26px">${i.title}</h3></li>`).join('')}</ul>`:g.items.map(i=>{const o=first?' open':'';first=0;return `<details${o}><summary>${i.title}</summary><div class="sec">${img(`event/${e}-${i.n}`)}<div><ul>${i.desc.split(/[;,] /).map(x=>`<li>${x}</li>`).join('')}</ul>${btn('#stand',T.stand)}</div></div></details>`}).join(''))).join('');
 return `<div class="page" style="--c:var(--${e})"><section class="split hero"><div><h1>${NAME[e]}</h1><div class="col"><p class="tl">${d.tagline}</p><p>${d.text}</p><p><b>${D.hero.date}, ${D.hero.venue}</b></p><div class="btns">${btn('#stand',T.stand,1)}${btn('#register',T.register)}</div></div></div>${img('event/'+COVER[e],'',1)}</section>
 <section id="lab-event"></section>
 <section>${title(T.tMarket)}<div class="grid mk">${d.market.map(m=>num(m.num,m.label)).join('')}</div>${d.source?`<p class="soft" style="padding:14px var(--pad)">${d.source}</p>`:''}</section>
 <section>${title(T.tSections,e=='forum'?`<p>${d.sectionsTitle}</p>`:'')}${items}</section>
 ${d.formats?`<section>${title(T.tFormats)}<div class="grid mk">${d.formats.map(f=>`<div class="col"><h3 style="font-size:25px">${f.title}</h3><p class="soft">${f.desc}</p></div>`).join('')}</div></section><section class="split" style="background:var(--deep);color:#e9f3ec"><div><h2 style="font-size:clamp(32px,4.2vw,60px)">${d.special.title}</h2><p>${d.special.text}</p><div style="color:var(--ink)">${btn('#stand',d.special.cta)}</div></div><div><ul class="list" style="--line:#ffffff2b">${d.special.topics.map(t=>`<li>${t.title}</li>`).join('')}</ul></div></section>`:''}
 <section>${title(T.tWho)}<div class="grid g2"><div class="col"><p class="soft">${u.forExhibitors}</p><h3>${u.exhibitHead}</h3><ul class="list">${d.visit.map(x=>`<li>${x}</li>`).join('')}</ul><p class="soft">${u.exhibitNote}</p>${btn('#stand',T.stand,1)}</div><div class="col"><p class="soft">${u.forVisitors}</p><h3>${u.visitHead}</h3><ul class="list">${d.exhibit.map(x=>`<li>${x}</li>`).join('')}</ul><p class="soft">${u.visitNote}</p>${btn('#register',T.register)}</div></div></section>
 <section>${title(T.tStands,`<p>${u.stands}</p>`)}<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))">${STAND[e].map((s,i)=>`<div class="nw">${img(s[0],s[1])}<h3>${s[1]}</h3><p>${d.stands[i]}</p></div>`).join('')}</div></section>
 <a class="lit" href="#${nx}" style="display:block;background:var(--${nx})"><div class="title"><div><p style="color:inherit">${T.next}</p><h2>${NAME[nx]}</h2></div><span class="big" style="font-size:60px" aria-hidden="true">→</span></div></a></div>`}

const P={
about(){$('view').innerHTML=`<div class="page">${title(T.aboutTitle,`<p>${T.aboutLead}</p>`,'h1')}<div class="grid g2">${T.about.map(([h,p])=>`<div class="col"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div><section>${title(T.aboutSee,`<div class="pair">${btn('#top',T.home,1)}${btn(SITE,T.official)}</div>`)}</section></div>`},
speakers(){const tags=[...new Set(D.speakers.tags)];let tag='';$('view').innerHTML=`<div class="page">${title(T.tSpeakers,`<p>${D.speakers.subtitle}</p>`,'h1')}<div class="tools"><input id="q-speakers" type="search" aria-label="${T.findSpeaker}" placeholder="${T.findSpeaker}">${['',...tags].map(t=>`<button class="chip" data-t="${t}" aria-pressed="${!t}">${t||T.all}</button>`).join('')}</div><p class="soft" id="cnt" aria-live="polite" style="padding:0 var(--pad) 14px"></p><div class="grid g4" id="res"></div><section>${title(D.speakers.becomeBtn,btn('#stand-speaker',D.speakers.becomeBtn,1))}</section></div>`;
 const go=()=>{const q=$('q-speakers').value.trim().toLowerCase(),r=FACE.map((_,i)=>i).filter(i=>(!tag||D.speakers.tags[i]==tag)&&(D.speakers.names[i]+D.speakers.roles[i]).toLowerCase().includes(q));$('res').innerHTML=r.map(person).join('')||`<p>${T.none}</p>`;$('cnt').textContent=T.count(r.length)};
 $('q-speakers').oninput=go;$$('[data-t]').forEach(b=>b.onclick=()=>{tag=b.dataset.t;$$('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x==b));go();Motion.cascade($('res'))});go()},
gallery(){$('view').innerHTML=`<div class="page">${title(T.tGallery,btn('https://www.youtube.com/watch?v=pnlASh029Rs',T.film),'h1')}<div class="wall">${DATA.gallery.map(([i,w,h])=>`<button data-p="${i}" aria-label="${T.photo(i)}"><img src="img/gallery/${i}.webp" width="${w}" height="${h}" style="height:auto" alt="" loading="lazy" decoding="async"></button>`).join('')}</div></div>`},
partners(){const L=DATA.logos,l=D.logos,tiers=[['org',l.organizers],['golden',l.golden],['bronze',l.bronze],['exclusive',l.exclusive],['film',l.astanaEcoFilm],['startup',l.ecoStartup],['vip',l.vipLounge],['official',l.officialPartner],['eco',l.ecosystem],['media',l.media]];
 const nice=s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
 $('view').innerHTML=`<div class="page">${title(T.tPartners,`<p>${l.headingMain} ${l.headingAccent}</p>`,'h1')}<div class="tools"><input id="q-partners" type="search" aria-label="${T.findPartner}" placeholder="${T.findPartner}"></div><div id="res"></div></div>`;
 const go=()=>{const q=$('q-partners').value.trim().toLowerCase(),hit=n=>!q||n.toLowerCase().includes(q);
  const names=L.part.filter(p=>p[0]&&hit(p[0])).sort((a,b)=>a[0].localeCompare(b[0]));
  $('res').innerHTML=(tiers.map(([k,n])=>{const r=L[k].filter(x=>hit(x[1]));return r.length?`<section><h2 style="font-size:28px;padding:32px var(--pad) 18px">${nice(n)}</h2><div class="grid lgs">${r.map(logo).join('')}</div></section>`:''}).join('')+(names.length?`<section><h2 style="font-size:28px;padding:32px var(--pad) 18px">${nice(l.participants)}</h2><ul class="names">${names.map(p=>`<li>${p[1]?`<a href="${esc(p[1])}" target="_blank" rel="noopener">${esc(p[0])}</a>`:esc(p[0])}</li>`).join('')}</ul></section>`:''))||`<p style="padding:32px var(--pad) 80px">${T.none}</p>`};
 $('q-partners').oninput=go;go()},
register(kind='visitor'){const c=D.reg.choice.cards,v=D.vis,tabs=[['visitor','#register'],['buyer','#register-pro'],['media','#register-media']],b=D.reg.buyer,m=D.reg.media;
 const base=[F('name',v.nameLabel),F('company',kind=='media'?m.outletLabel:v.companyLabel),F('job',kind=='media'?m.roleLabel:v.jobTitleLabel,kind=='media'?m.roles:0),F('city',v.cityLabel),F('email',v.emailLabel,0,'email'),F('phone',v.phoneLabel,0,'tel')].join('');
 const body=kind=='visitor'?set(v.whoAreYouTitle,O('cat',v.categories,1))+set(v.orgTitle,F('ind',v.industryLabel,v.industries)+F('size',v.companySizeLabel,v.companySizes))+set(v.interestsTitle,O('int',v.interests))+set(v.thematicsTitle,O('thm',v.thematics))+set(v.sideEventsTitle,O('side',v.sideEvents)):kind=='buyer'?set(b.roleTitle,F('lvl',b.levelLabel,b.levels)+F('pur',b.purchaseRoleLabel,b.purchaseRoles)+F('off',b.offerLabel,0,'area'))+set(b.sectionsLabel,O('sec',b.sections))+set(b.needsTitle,F('time',b.timelineLabel,b.timelines)+F('b2b',b.b2bLabel,b.b2b)+F('com',b.commentLabel,0,'area')):set(m.aboutTitle,F('type',m.typeLabel,m.types)+F('link',m.linkLabel)+F('aud',m.audienceLabel))+set(m.visitTitle,F('crew',m.crewLabel,0,'number')+F('cam',m.cameraLabel,m.camera)+F('plan',m.commentLabel,0,'area'));
 form(T.tRegister,kind=='visitor'?v.subtitle:c[kind].text,`<div class="tools" style="padding:0 0 28px">${tabs.map(([k,h])=>`<a class="chip" href="${h}"${k==kind?' style="background:var(--ink);color:#fff"':''}>${c[k].title}</a>`).join('')}</div>`,set(v.contactTitle,base)+body,kind=='visitor'?v.submitBtn:b.submitBtn,SITE+'#registration')},
stand(role='stand'){const a=D.app,R=[...a.roles];
 form(T.tStand,a.pageSubtitle,'',set(a.card2Title,O('role',R,0,role))+`<div data-if="stand">${set(a.exhibitorSectionTitle,F('area',a.standAreaLabel,0,'number')+F('stype',a.standTypeLabel,a.standTypes)+F('desc',a.standDescLabel,0,'area'))}</div><div data-if="speaker">${set(a.speakerSectionTitle,F('ven',a.speakerVenueLabel,a.speakerVenues)+F('topic',a.speakerTopicLabel,0,'area'))}</div>`+set(a.card1Title,F('company',a.companyLabel)+F('place',a.countryCityLabel)+F('name',a.nameLabel)+F('job',a.jobTitleLabel)+F('email',a.emailLabel,0,'email')+F('phone',a.phoneLabel,0,'tel'))+set(a.card3Title,O('thm',a.thematics))+set(a.card4Title,O('side',a.sideEvents))+set(a.card5Title,F('com',a.commentLabel,0,'area')),a.submitBtn.charAt(0)+a.submitBtn.slice(1).toLowerCase(),SITE+'#bookstand');
 const sync=q=>$$('[data-if]').forEach(x=>{const on=$('role-'+x.dataset.if).checked;if(q===true)x.hidden=!on;else if(x.hidden==on)Motion.fold(x,on)});$('form').addEventListener('change',sync);sync(true)}};
const REQ=['name','company','email','phone'];
const set=(l,b)=>`<fieldset><legend>${l}</legend>${b}</fieldset>`;
function F(id,label,opts,type='text'){const r=REQ.includes(id),at=`id="f-${id}" name="${id}"${r?' required':''} aria-describedby="e-${id}"`,ac={name:'name',company:'organization',email:'email',phone:'tel',job:'organization-title'}[id];
 return `<div class="f${type=='area'?' w':''}"><label for="f-${id}">${label}${r?' *':''}</label>${opts?`<select ${at}><option value="">${T.choose}</option>${opts.map(o=>`<option>${o.title||o}</option>`).join('')}</select>`:type=='area'?`<textarea ${at} rows="3"></textarea>`:`<input ${at} type="${type}"${ac?` autocomplete="${ac}"`:''}${type=='number'?' min="1"':''}>`}<span class="err" id="e-${id}"></span></div>`}
const O=(n,o,radio,on)=>`<div class="opts">${o.map((x,i)=>`<label><input id="${n}-${x.id||i}" type="${radio?'radio':'checkbox'}" name="${n}"${on&&on==x.id?' checked':''}><span>${x.title||x}</span></label>`).join('')}</div>`;
function form(t,lead,top,body,submit,official){const E=D.vis.errors;
 $('view').innerHTML=`<div class="page">${title(t,`<p>${lead}</p>`,'h1')}<form id="form" novalidate>${top}<p class="demo">${T.demo}</p>${body}<button class="btn hot" style="max-width:380px">${submit}</button></form></div>`;
 const check=i=>{const v=i.value.trim();let e='';if(i.required&&!v)e=E.fill;else if(i.type=='email'&&v&&!/^\S+@\S+\.\S{2,}$/.test(v))e=E.email;else if(i.type=='tel'&&v&&v.replace(/\D/g,'').length<10)e=E.phone;i.setAttribute('aria-invalid',!!e);$('e-'+i.name).textContent=e;return!e};
 const fs=$$('.f input,.f select,.f textarea',$('form'));fs.forEach(i=>i.onblur=()=>(i.value||i.getAttribute('aria-invalid')=='true')&&check(i));
 $('form').onsubmit=e=>{e.preventDefault();const bad=fs.filter(i=>!i.closest('[hidden]')&&!check(i));if(bad[0])return bad[0].focus();
  $('view').innerHTML=`<div class="page"><div class="done"><h2>${T.sent}</h2><p>${T.sentText}</p>${btn(official,T.goOfficial,1)}${btn('#top',T.home)}</div></div>`;Motion.jump(0);$('main').focus({preventScroll:true})}}

function light(id,from){const ids=DATA.gallery.map(g=>g[0]),d=$('light');let k=ids.indexOf(id);const show=()=>{d.innerHTML=`<button class="x" aria-label="${T.close}">×</button>${img('gallery/'+ids[k],T.photo(ids[k]),1)}<div><button data-g="-1" aria-label="${T.prevPhoto}">←</button><span>${k+1} / ${ids.length}</span><button data-g="1" aria-label="${T.nextPhoto}">→</button></div>`},step=n=>{k=(k+n+ids.length)%ids.length;show();Motion.slide(d.querySelector('img'),n);d.querySelector(`[data-g="${n}"]`).focus()};
 show();d.onclick=e=>{const g=e.target.closest('[data-g]');if(g)step(+g.dataset.g);else if(e.target.closest('.x')||e.target==d)d.close()};d.onkeydown=e=>{if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)};if(!d.open)d.showModal();if(from)Motion.zoom(from,d.querySelector('img'))}

function route(first){const h=location.hash.slice(1),[p,s]=h.split('-');
 const page=EV.includes(p)?()=>$('view').innerHTML=eventPage(p):p=='register'?()=>P.register(s=='pro'?'buyer':s=='media'?'media':'visitor'):p=='stand'?()=>P.stand(['speaker','startup'].includes(s)?s:'stand'):Object.hasOwn(P,p)?P[p]:null;
 if(page){if(!$('home').hidden)back=scrollY;$('home').hidden=true;$('view').hidden=false;page();if($('lab-event'))lab($('lab-event'),p,1);Motion.scan($('view'),first==='keep');if(first!=='keep')Motion.jump(0)}
 else{const was=$('home').hidden;$('home').hidden=false;$('view').hidden=true;$('view').innerHTML='';if(!$('lab-home').firstChild){tabs();lab($('lab-home'),labKey)}if(was)Globe.size();const t=h&&h!='top'&&$(h);if(first==='keep');else if(t&&$('home').contains(t))Motion.jump(Motion.topOf(t));else if(h=='top')Motion.jump(0);else if(was&&first!==true)Motion.jump(back)}
 $$('.row>a:not(.logo)').forEach(a=>a.getAttribute('href')=='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
function all(first){T=TEXT[lang];D=DATA[lang];document.documentElement.lang=lang;chrome();Sky.paint();home();if(!first)Pal.start();Motion.scan($('home'),!first);route(first||'keep')}
const isPage=h=>{const p=h.replace('#','').split('-')[0];return EV.includes(p)||p=='register'||p=='stand'||Object.hasOwn(P,p)};
addEventListener('hashchange',()=>{if($('home').hidden||isPage(location.hash))Motion.wipe(()=>route());else route()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||$('home').hidden)return;const h=a.getAttribute('href');if(isPage(h))return;const t=h=='#top'?null:$(h.slice(1));if(h!='#top'&&!t)return;e.preventDefault();if($('menu').open)$('menu').close();try{history.pushState(null,'',h)}catch{}Motion.to(t?Motion.topOf(t):0)});
all(true);Pal.start();
}
