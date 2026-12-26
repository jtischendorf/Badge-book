{
const BK=window.BOOK,B=BK.badges.map(([id,name,c,page,sy,goal,t,unit])=>({id,name,c,page,sy,goal,t:t||1,unit}));
const by=Object.fromEntries(B.map(b=>[b.id,b]));
const IC={woman:'<path fill-rule="evenodd" d="M12 1a3.4 3.4 0 0 1 3 5c3 1 5 4 5 7.500C20 19 16 23 12 23S4 19 4 13.500C4 10 6 7 9 6a3.400 3.400 0 0 1 3-5ZM6.500 13v3h4.500v-3Zm6.500 0v3h4.500v-3Z"/>',wolf:'<path d="M3 2l5 5h8l5-5-1 11-5 4-3 5-3-5-5-4z"/>',tree:'<path d="M12 1l5 7h-3l4 6h-3l4 5h-6v4h-2v-4H5l4-5H6l4-6H7z"/>',boot:'<path d="M6 2h9v9l7 4v4H6zM6 20h16v2H6z"/>',book:'<path d="M1 4c4-1 7 0 10 2v15c-3-2-6-3-10-2zM23 4c-4-1-7 0-10 2v15c3-2 6-3 10-2z"/>',star:'<path d="M12 1l3.200 7 7.500.8-5.600 5.100 1.600 7.500L12 17.600 5.300 21.400l1.600-7.500L1.300 8.800 8.800 8z"/>',grid:'<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>',porpoise:'<path d="M1 16C5 8 9 7 11 7l3-4 1 5c4 1 6 4 8 4-3 3-5 3-8 3l-2 5-2-4c-4 1-7 1-10 0z"/>',ok:'<path d="M9 19L2.500 12.500 5 10l4 4L19 4l2.500 2.500z"/>'};
const CI=['<circle cx="24" cy="22" r="17"/><path d="M10 13c10 2 20 10 25 22M8 22c8 1 15 7 19 16M19 6c9 3 17 11 21 21M38 34c4 4 2 8-4 8H10"/>','<ellipse cx="24" cy="17" rx="13" ry="14"/><ellipse cx="24" cy="17" rx="8.500" ry="9.500"/><path d="M21 31l-1 13c0 3 8 3 8 0l-1-13M21 14l5-4"/>','<path d="M16 24h16M11 13h5v22h-5zM32 13h5v22h-5zM6 18h5v12H6zM37 18h5v12h-5z"/>','<path d="M17 21h14v19H17zM10 40h28M24 21v-4M24 3c5 6 5 9 0 14-5-5-5-8 0-14M17 27c3 0 2 5 5 5"/>','<path d="M9 20h30v15c0 4-3 7-7 7H16c-4 0-7-3-7-7zM6 20h36M9 26H4M39 26h5M18 14c-3-3 3-5 0-9M25 14c-3-3 3-5 0-9M32 14c-3-3 3-5 0-9"/>','<path d="M24 12c-5-4-12-5-19-3v28c7-2 14-1 19 3 5-4 12-5 19-3V9c-7-2-14-1-19 3zM24 12v28M10 17c3-.500 6 0 9 1M10 24c3-.500 6 0 9 1M29 18c3-1 6-1.500 9-1M29 25c3-1 6-1.500 9-1"/>','<rect x="8" y="10" width="21" height="30" rx="3" transform="rotate(-10 18 25)"/><path d="M27 10l12 4c2 .600 2 2 2 3l-7 23c-.600 2-2 2-4 1.500M19 19c4 4 6 6 5 9-1 2-3 2-4 1l1 4M19 19c-3 5-4 8-2 10 1 1 3 1 3-1"/>','<path d="M24 4l9 12h-5l8 10h-6l9 12H9l9-12h-6l8-10h-5zM21 38v6h6v-6"/>','<path d="M12 42L31 13M16 44L34 16M27 9c4-6 10-5 15-1-4 3-5 8-3 14-6 0-12-3-15-7zM12 42l4 2"/>','<path d="M24 41C10 31 5 24 5 17 5 8 18 5 24 15 30 5 43 8 43 17c0 7-5 14-19 24zM16 22l5 5 10-10"/>','<path d="M4 18h15v14c0 4-3 6-6 6H9c-3 0-5-2-5-6zM29 18h15v14c0 4-2 6-5 6h-4c-3 0-6-2-6-6zM19 22c6 0 6 9 0 9M29 22c-6 0-6 9 0 9M11 12c-2-2 2-3 0-6M36 12c-2-2 2-3 0-6"/>','<path d="M4 35h40M10 42h28M12 35c0-16 24-16 24 0M24 15V6M11 21l-6-6M37 21l6-6M7 29H3M45 29h-4"/>'];
const CC=['#c4242f','#d4573f','#1f7a8c','#bd7200','#b8461f','#2f6272','#8c2f52','#3f7f4b','#8a5a2b','#c2416b','#c96a12','#5a5fa8'],bg=k=>`style="background:${CC[k]||CC[7]}"`;
const CN=["yarn", "mirror", "dumbbell", "candle", "pot", "book", "cards", "pine", "axe", "heart", "mugs", "sunrise"],cat=c=>Math.max(0,CN.indexOf(BK.categories[c].icon));
const ci=k=>`<svg class="c" viewBox="0 0 48 48" aria-hidden="true">${CI[k]||CI[7]}</svg>`;
const CAT=BK.categories.map(c=>[c.name,c.tagline]),RANK=BK.ranks.map(x=>x.name),AT=BK.ranks.map(x=>x.at),TOP=AT.length-1,DATED=BK.dates||[],SY=Object.fromEntries(Object.entries(BK.symbols).map(([k,v])=>[k,v.name]));
const rk=n=>{let r=0;while(r<TOP&&n>=AT[r+1])r++;return r};
const LONG=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[BK.symbols[k]?.icon]||IC[k]||IC.star}</svg>`;
const p2=n=>String(n).padStart(2,'0'),today=()=>{const d=new Date;return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const nice=s=>{const [y,m,d]=String(s).split('-').map(Number);return y&&m&&d?new Date(y,m-1,d).toLocaleDateString('en-US',{month:'short',day:'numeric'}):''};
const say=(t)=>{$('msg').hidden=!t;$('msgt').textContent=t||''};
let tt;const toast=(t,undo)=>{const e=$('toast');e.textContent=t;if(undo){const b=document.createElement('button');b.type='button';b.textContent='Undo';b.onclick=()=>{undo();e.hidden=true};e.append(b)}($('dlg').open?$('dlg'):document.body).append(e);e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,undo?9000:4500)};
// ---- state: P = my private records, M = everyone's shared record
let P={},M={},uid=null,db=null,okP=false,okM=false,local=false,view='badges',open=null;
const ready=()=>local||(okP&&okM);
const SH={};for(const k in BK.sharedCounters||{})for(const i of BK.sharedCounters[k])SH[i]=k;const nk=b=>SH[b.id]||b.id,rec=b=>P[b.id]||{},val=b=>+(P[nk(b)]||{}).n||0;
const done=()=>B.filter(b=>rec(b).done),OWN=new Set(BK.ownGoal||[]),label=b=>OWN.has(b.id)?b.name+': '+CAT[b.c][0]:b.name;
const pend={},busy={};
async function save(path,data){if(local||!db)return;pend[path]=data;if(busy[path])return;busy[path]=1;let tries=0;
 while(pend[path]){const x=pend[path];delete pend[path];
  try{await db.doc(path).set(x);tries=0;if(!okSave){okSave=true;say('')}}catch(e){
   if(!pend[path]&&(e.code==='unavailable'||e.code==='resource_exhausted')&&tries++<2){pend[path]=x;await new Promise(r=>setTimeout(r,900+Math.random()*900));continue}
   okSave=false;say(e.code==='invalid_argument'?"You can look around, but your changes aren't being saved. Ask whoever shared this to invite you as an Editor.":"That change didn't save. Check your connection and try it again.")}}
 busy[path]=0}
let okSave=true;
const LOCK=()=>today()>BK.ends||today()<BK.starts;window.BOOK_LOCKED=LOCK;
const put=(id,ch)=>{if(LOCK()){toast(today()>BK.ends?`${BK.title} has finished. Your badges are on your banner.`:`${BK.title} hasn't started yet.`);return false}if(!ready()){toast('Still opening your saved badges. Try again in a moment.');return false}P[id]={...P[id],...ch};save('data/users/'+uid+'/'+id,P[id]);return true};
const mine=()=>M[uid]||{};
function share(ch={}){const feed={};for(const b of done()){const r=rec(b);if(r.share!==false)feed[b.id]={at:r.at||0,d:r.done,s:r.snote||''}}
 M[uid]={cheers:[],posts:[],...mine(),count:done().length,feed,...ch};save('members/'+uid,M[uid]);
 const s={title:BK.title,starts:BK.starts,rank:RANK[rk(done().length)],count:done().length,patches:pats().filter(p=>p[2]>=p[3]).map(p=>p[1])};if(!LOCK()&&key(s)!==key(P.summary||{})){P.summary=s;save('data/users/'+uid+'/summary',s)}}
// ---- drawing
const HT=[150,172,140,180,158,168,144,176,154,186],HC=['#b8323a','#e8a33d','#f3ead6','#3f7f6b','#d9694a','#5b9bb5','#8c2f39','#f0c84b','#dfe7e2','#2f6272'];
function house(k,n){const at=AT[k],step=AT[k+1]-at,li=Math.floor((n-at)/step*5+1e-9),hc=HC[k%10],y=220-HT[k%10],m=y+48,g=(172-m)/2,f=k%3===1,w=(x,yy,i)=>`<rect x="${x}" y="${yy}" width="19" height="25" fill="${li>i?'#fff3a0':'#23343b'}" stroke="#fff" stroke-width="3"/><path d="M${x+9.500} ${yy}v25" stroke="#fff" stroke-width="1.500"/>`;
 const wall=f?`M2 221V${y+40}L17 ${y}H83L98 ${y+40}V221Z`:`M2 221V${y+40}L50 ${y}L98 ${y+40}V221Z`;
 return `<svg viewBox="0 0 100 220" preserveAspectRatio="none">${k%2?`<path d="M72 ${y+24}V${y-4}h11v32z" fill="#7a2b22"/>`:''}<path d="${wall}" fill="${hc}"/>${f?`<path d="M2 ${y+40}L17 ${y}H83L98 ${y+40}Z" fill="#17303a" opacity=".55"/>`:''}<path d="M86 ${y+30}L98 ${y+40}V221H86Z" fill="#000" opacity=".14"/><path d="${f?`M1 ${y+41}H99`:`M0 ${y+42}L50 ${y}L100 ${y+42}`}" fill="none" stroke="#fff" stroke-width="6"/>${w(40.500,y+(f?8:20),4)}${w(18,m+8,2)}${w(63,m+8,3)}${w(18,m+g+4,0)}${w(63,m+g+4,1)}<path d="M41 221v-29c0-10 18-10 18 0v29z" fill="#17303a"/></svg>`}
function head(){const n=done().length,r=rk(n),a=new Date,d=Math.round((LONG(BK.ends)-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
 $('rib').textContent=RANK[r];$('rank').textContent=`${n?n+(n===1?' badge':' badges'):'No badges yet'}${r<TOP?`, ${AT[r+1]-n} to ${RANK[r+1]}`:', the highest rank'}. ${BK.id==='none'?'Waiting for the first workbook.':d>0?d+' days left.':d===0?'Last day to log badges.':`${BK.title} has closed.`}`;
 $('houses').innerHTML=AT.slice(1).map((_,k)=>`<div>${house(k,n)}</div>`).join('');$('houses').setAttribute('role','img');$('houses').setAttribute('aria-label',`Rank ${r} of ${TOP}: ${RANK[r]}`);
 $('nums').innerHTML=AT.slice(1).map((x,k)=>`<b class="${n>=x?'on':''}" title="${esc(RANK[k+1])}">${x}</b>`).join('');
 const me=M[uid];$('meb').hidden=!me?.name;if(me?.name)$('meb').innerHTML=`<span>${esc(me.name)}</span><i class="em" ${bg(+me.emblem)}>${ci(+me.emblem)}</i>`;$('meb').setAttribute('aria-label','Edit your name and emblem')}
const row=b=>{const r=rec(b),v=val(b);return `<button class="row ${r.done?'done':r.plan?'plan':''}" id="r-${b.id}" data-b="${b.id}"><span class="dot">${r.done?ic('ok'):''}</span><span class="x"><strong>${esc(b.name)}</strong><span class="soft">${esc(r.goal||b.goal)}</span>${r.done?`<span class="sm" style="display:block">Earned ${esc(nice(r.done))}</span>`:b.unit?`<span class="sm soft" style="display:block">${Math.min(v,b.t)} of ${b.t} ${b.unit}</span>${v?`<span class="bar" style="display:block"><i style="width:${Math.min(100,v/b.t*100)}%"></i></span>`:''}`:''}</span><span class="ic">${[...b.sy].map(ic).join('')}</span></button>`};
const fold=s=>s.toLowerCase().replace(/ø/g,'o').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function match(){const q=fold($('q').value.trim()),c=$('cat').value,s=$('st').value,y=$('sy').value;return B.filter(b=>{const r=rec(b);return(!q||fold(b.name+' '+b.goal+' '+(r.goal||'')+' '+CAT[b.c][0]).includes(q))&&(c===''||b.c==c)&&(!y||b.sy.includes(y))&&(!s||(s==='done'?r.done:s==='todo'?!r.done:s==='plan'?r.plan&&!r.done:val(b)>0&&!r.done))})}
const ARR='<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round"><path d="M15 4l-8 8 8 8"/></svg>';
function list(){const c=$('cat').value,f=$('q').value.trim()||$('st').value||$('sy').value,home=c===''&&!f;$('tiles').hidden=!home;$('list').hidden=home;$('bar').hidden=home;if(view==='badges')document.body.dataset.view=home?'badges':'list';
 for(const x of $('chips').children)x.setAttribute('aria-pressed',x.dataset.st===$('st').value);next();goal();
 if(home){$('tiles').innerHTML=CAT.map(([n],i)=>{const g=B.filter(b=>b.c===i),d=g.filter(b=>rec(b).done).length;return `<button id="t-${i}" data-c="${i}" class="${d?'has':''}"><i ${bg(cat(i))}>${ci(cat(i))}</i><span class="se">${esc(n)}</span><span class="soft sm" style="font-weight:400">${d?d+' of '+g.length:g.length+' badges'}</span></button>`}).join('');return}
 const m=match(),y=$('sy').value,q=$('q').value.trim(),s=$('st').value,back=history.state?.p==='patches'?'Patches':'All categories',what=[c!==''?CAT[c][0]:'',y?SY[y]+' patch':'',{plan:'My picks',prog:'Started',done:'Earned',todo:'Not earned'}[s]||'',q?`“${q}”`:''].filter(Boolean).join(', ');
 $('bar').innerHTML=`<button data-back>${ARR}${back}</button><span><b>${esc(what)}</b> <span class="soft">${m.length}</span></span>`;$('list').innerHTML=(CAT.map(([n,j],i)=>{const g=m.filter(b=>b.c===i);return g.length?`<div class="ch"><i ${bg(cat(i))}>${ci(cat(i))}</i><div><h2>${esc(n)}</h2><p class="soft">${esc(j)}</p></div></div><ul>${g.map(b=>`<li>${row(b)}</li>`).join('')}</ul>`:''}).join('')||`<p style="padding:30px 0">${$('st').value==='plan'?'No picks yet. Open any badge and tick "Save to My picks" to keep it here.':'Nothing here yet. Try a different word or filter.'}</p>`)}
function next(){if(LOCK()){$('next').hidden=false;if(BK.id==='none'){$('next').innerHTML='<span>The first workbook has not been added yet.</span>';return}$('next').innerHTML=`<span><strong>${esc(BK.title)} ${today()>BK.ends?'has finished.':'has not started yet.'}</strong> ${today()>BK.ends?'Your badges are on your banner, and the next workbook opens here when it starts.':'Have a look around while you wait.'}</span>`;return}const x=suggest();$('next').hidden=!x||!$('tiles')||$('tiles').hidden;if(!x||$('next').hidden)return;
 $('next').innerHTML=`<div><b class="why">${esc(x.why)}</b><strong>${esc(label(x.b))}</strong><span>${esc(rec(x.b).goal||x.b.goal)}</span></div><div class="nb"><button data-b="${x.b.id}">Open</button><button data-skip="${x.b.id}">Not now</button></div>`}
// What to suggest, most useful first: a date that's close, something nearly finished, one of her picks, then a badge toward her closest patch.
const days=(a,b)=>Math.round((LONG(b)-LONG(a))/864e5);
function suggest(){const t=today(),ok=b=>b&&!rec(b).done&&!(rec(b).skip&&days(rec(b).skip,t)<30),left=B.filter(ok),day=days('2026-01-01',t);
 for(const [d,id,n] of DATED){const w=days(t,d);if(w>=0&&w<=14&&ok(by[id]))return{b:by[id],why:w?`Coming up ${n}, ${w===1?'tomorrow':`in ${w} days`}`:`Today: ${n}`}}
 const going=left.filter(b=>b.unit&&!SH[b.id]&&val(b)>0).sort((a,b)=>val(b)/b.t-val(a)/a.t)[0];
 if(going){const v=val(going);return{b:going,why:v>=going.t?'Ready to mark as earned':`Keep going: ${v} of ${going.t} ${going.unit}`}}
 const pick=left.filter(b=>rec(b).plan);if(pick.length)return{b:pick[day%pick.length],why:'From My picks'};
 // Health, beauty and spiritual badges are personal, so they are never suggested out of the blue.
 const easy=left.filter(b=>!b.unit&&!OWN.has(b.id)&&!DATED.some(d=>d[1]===b.id)&&!['dumbbell','mirror','sunrise'].includes(BK.categories[b.c].icon));
 for(const p of pats().filter(p=>p[5].symbol&&p[2]<p[3]).sort((a,b)=>b[2]/b[3]-a[2]/a[3])){const c=easy.filter(b=>b.sy.includes(p[5].symbol));if(c.length)return{b:c[day%c.length],why:p[2]?`${p[3]-p[2]} more for the ${p[1]} patch`:`An idea for today, for the ${p[1]} patch`}}
 return easy.length?{b:easy[day%easy.length],why:'An idea for today'}:null}
function books(y){const s=new Set;for(const b of done())if(b.sy.includes(y))s.add(fold((rec(b).book||'').trim())||'#'+b.id);return s.size}
const pats=()=>{const d=done();return BK.patches.map(p=>[p.icon,p.name,p.rule==='any'?d.length:p.rule==='categories'?new Set(d.map(b=>b.c)).size:p.rule==='books'?books(p.symbol):d.filter(b=>b.sy.includes(p.symbol)).length,p.need,p.note,p])};
function patches(){$('pat').innerHTML=pats().map(([k,n,v,t,w,p])=>`<article class="${v>=t?'won':''}">${ic(k)}<h3>${esc(n)}</h3><p class="big">${v>=t?'Earned':`${v} of ${t}`}</p><p class="soft">${esc(w)}</p><div class="bar"><i style="width:${Math.min(100,v/t*100)}%"></i></div>${p.rule==='categories'?`<p class="sm soft">${(m=>m.length&&m.length<CAT.length?'Still needed: '+m.join(', '):'')(CAT.filter((_,i)=>!done().some(b=>b.c===i)).map(c=>esc(c[0])))}</p>`:p.symbol?`<button data-sy="${p.symbol}">See these badges</button>`:''}</article>`).join('');
 const r=rk(done().length);$('ranks').innerHTML=RANK.map((n,i)=>`<li class="${i<=r?'on':''}">${esc(n)}, ${AT[i]}</li>`).join('');
 const o=done().filter(b=>!rec(b).off);$('off').innerHTML=o.map(b=>`<label class="ck"><input type="checkbox" id="off-${b.id}" data-off="${b.id}"><span>${esc(label(b))} <span class="soft">earned ${esc(nice(rec(b).done))}</span></span></label>`).join('')||`<p style="padding:14px 0"><strong>${done().length?'All caught up.':'Badges you earn will be listed here.'}</strong></p>`;$('copy').hidden=!o.length}
// The banner: every badge ever earned. Finished seasons come from window.PAST (account.js) and can't be changed.
function banner(){const now={title:BK.title,starts:BK.starts,rank:RANK[rk(done().length)],patches:pats().filter(p=>p[2]>=p[3]).map(p=>p[1]),open:1,items:done().map(b=>({...rec(b),id:b.id,nm:label(b),ic:BK.categories[b.c].icon}))};
 SEAS=[now,...(window.PAST||[])];const tot=SEAS.reduce((a,s)=>a+s.items.length,0);$('bn-n').textContent='Every badge you earn is pinned here and stays for good. Finished seasons hang below this one.';
 $('bn-s').innerHTML=[['This season',now.items.length],['Lifetime',tot],['Seasons',SEAS.filter(s=>s.items.length).length]].map(([a,b])=>`<div><b>${b}</b><span class="soft sm">${a}</span></div>`).join('');
 $('bn').innerHTML=SEAS.map((s,i)=>`<section><p class="se rb">${esc(s.title)}</p><p class="rkk">${esc(s.rank)}, ${s.items.length} ${s.items.length===1?'badge':'badges'}</p>${s.patches.length?`<p class="pt">${s.patches.map(p=>`<b>${ic('star')} ${esc(p)}</b>`).join('')}</p>`:''}<div class="pins">${s.items.sort((a,b)=>(a.at||0)-(b.at||0)).map(x=>{const k=Math.max(0,CN.indexOf(x.ic));return `<button data-pin="${i}|${esc(x.id)}"><i ${bg(k)}>${ci(k)}</i><span>${esc(x.nm)}</span></button>`}).join('')||'<p class="none">Your first badge of the season goes here.</p>'}</div></section>`).join('')}
let SEAS=[];
function pin(v){const [i,id]=v.split('|'),s=SEAS[i],x=s?.items.find(z=>z.id===id);if(!x)return;if(s.open&&!LOCK())return show(id);open=null;
 $('d').innerHTML=`<div class="dbar"><button data-x>${ARR}Back</button></div><div class="hd"><div><h2 id="dt">${esc(x.nm)}</h2><p class="soft">${esc(s.title)}, earned ${esc(nice(x.done))}</p></div></div>${x.goal?`<p>${esc(x.goal)}</p>`:''}${x.book?`<p><strong>Book:</strong> ${esc(x.book)}</p>`:''}${x.note?`<p style="white-space:pre-wrap">${esc(x.note)}</p>`:'<p class="soft">No field notes for this one.</p>'}`;$('dlg').showModal()}
window.REDRAW=()=>{if(view==='banner')banner()};
const nm=id=>String(M[id]?.name||'').slice(0,40)||'New member',av=id=>`<i class="em" ${bg(+M[id]?.emblem)}>${ci(+M[id]?.emblem)}</i>`;
function club(){const ids=Object.keys(M).sort((a,b)=>(M[b].count||0)-(M[a].count||0)||(a<b?-1:1));
 $('say').hidden=LOCK();$('mem').innerHTML=ids.map(i=>{const n=+M[i].count||0;return `<div>${av(i)}<div><strong>${esc(nm(i))}</strong> <span class="soft">${RANK[rk(n)]}, ${n}</span>${M[i].about?`<span class="ab">${esc(M[i].about)}</span>`:''}<div class="bar"><i style="width:${Math.min(100,n/AT[TOP]*100)}%"></i></div></div></div>`}).join('')||'<p class="soft">Members show up here once they earn a badge or post.</p>';
 const F=[];for(const i of ids){for(const [b,x] of Object.entries(M[i].feed||{}))if(by[b])F.push({i,b,at:+x.at||0,d:x.d,s:x.s});for(const x of Array.isArray(M[i].posts)?M[i].posts:[])F.push({i,at:+x.at||0,t:x.t})}
 F.sort((a,b)=>b.at-a.at);const ch={};for(const i of ids)for(const k of Array.isArray(M[i].cheers)?M[i].cheers:[])ch[k]=(ch[k]||0)+1;const me=mine().cheers||[];
 $('feed').innerHTML=F.slice(0,80).map(x=>{const k=x.i+'|'+(x.b||x.at),n=ch[k]||0;return `<li>${av(x.i)}<div><strong>${esc(nm(x.i))}</strong> ${x.b?`earned ${esc(label(by[x.b]))}`:''} <span class="soft sm">${esc(x.d?nice(x.d):new Date(x.at).toLocaleDateString('en-US',{month:'short',day:'numeric'}))}</span>${x.t||x.s?`<q>${esc(x.t||x.s)}</q>`:''}</div>${x.i===uid?(x.b?`<span class="soft sm">${n?n+(n===1?' cheer':' cheers'):''}</span>`:`<button data-del="${x.at}">Delete</button>`):`<button data-ch="${esc(k)}" class="${me.includes(k)?'me':''}" aria-pressed="${me.includes(k)}">Cheer${n?' '+n:''}</button><button class="more" data-more="${esc(x.i)}" data-item="${esc(k)}" aria-label="Report or hide">More</button>`}</li>`}).join('')||'<li>No news yet. Earn a badge or say hello.</li>'}
function all(){head();if(view==='badges')list();if(view==='patches')patches();if(view==='club')club();if(view==='banner')banner();if(view==='profile')profile(false)}
function touch(b){head();for(const x of SH[b.id]?B.filter(z=>SH[z.id]===SH[b.id]):[b]){const e=$('r-'+x.id);if(e)e.outerHTML=row(x)}if(view!=='badges'||!$('tiles').hidden)all()}
function go(v){view=v;document.body.dataset.view=v;for(const s of['badges','patches','banner','club','profile']){$('v-'+s).hidden=s!==v;$('n-'+s).setAttribute('aria-current',s===v)}all();if(v==='profile')profile()}
// ---- one badge
function steps(b){const v=val(b);if(!b.unit)return'';
 return `<div><p style="font-weight:600;margin-bottom:6px">${v} of ${b.t} ${b.unit}${nk(b)!==b.id?' (this count is shared by related badges)':''}</p>${b.unit==='hours'||b.unit==='miles'?`<div id="num"><button data-add="-1" aria-label="One less">−</button><input type="number" id="nv" min="0" step="0.25" value="${v}" aria-label="${b.unit} so far"><button data-add="1" aria-label="One more">+</button></div>`:`<div id="boxes">${Array.from({length:b.t},(_,i)=>`<button data-n="${i+1}" class="${i<v?'on':''}" aria-pressed="${i<v}">${i+1}</button>`).join('')}</div>`}${v?'<button data-clear style="margin-top:10px">Clear steps</button>':''}</div>`}
function show(id){const b=by[id],r=rec(b);open=id;const ly=OWN.has(id);
 $('d').innerHTML=`<div class="dbar"><button data-x>${ARR}Back</button></div><div class="hd"><div><h2 id="dt">${esc(b.name)}</h2><p class="soft">${esc(CAT[b.c][0])}, workbook page ${b.page}</p></div></div>${r.done?`<div class="won2"><span>${ic('ok')} Earned ${esc(nice(r.done))}</span><button id="undo">Remove badge</button></div>`:''}<p style="font-size:18px">${esc(b.goal)}</p>${b.sy?`<div class="tags">${[...b.sy].map(k=>`<span>${ic(k)} ${SY[k]}</span>`).join('')}</div>`:''}
 ${ly?`<label class="f">Your goal<input type="text" id="f-goal" maxlength="200" value="${esc(r.goal)}"></label>`:''}${[...b.sy].some(y=>BK.patches.some(p=>p.rule==='books'&&p.symbol===y))?`<label class="f">Which book<input type="text" id="f-book" maxlength="200" value="${esc(r.book)}"></label>`:''}
 <div id="steps">${steps(b)}</div>
 ${r.done?`<label class="f">Earned on<input type="date" id="f-done" value="${esc(r.done)}" min="${BK.starts}" max="${BK.ends}"></label><label class="ck"><input type="checkbox" id="f-off" ${r.off?'checked':''}><span>Logged on the club's Merit Tracker</span></label>`:`<label class="ck"><input type="checkbox" id="f-plan" ${r.plan?'checked':''}><span>Save to My picks</span></label>`}
 <label class="f">Field notes, only you can see these<textarea id="f-note" rows="3" maxlength="4000">${esc(r.note)}</textarea></label>
 <label class="ck"><input type="checkbox" id="f-share" ${r.share===false?'':'checked'}><span>Show in the club feed when earned</span></label>
 <label class="f" id="sn" ${r.share===false?'hidden':''}>A line for the club (optional)<input type="text" id="f-snote" maxlength="280" value="${esc(r.snote)}"></label>
 ${r.done?'':'<button id="earn" class="go">I earned this badge</button>'}`;
 if(LOCK()){document.querySelectorAll('#d input,#d textarea,#steps button').forEach(e=>e.disabled=true);for(const k of['earn','undo'])$(k)?.remove()}
 if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
let ft;const field=e=>{const k=e.id.slice(2),b=by[open];if(!b)return;const v=e.type==='checkbox'?e.checked:e.value;if(k==='done'&&(!v||!e.checkValidity()))return;if(rec(b)[k]===v)return;if(put(b.id,{[k]:v})){if(rec(b).done&&/^(share|snote|done)$/.test(k))share();touch(b);if(k==='share')$('sn').hidden=!v}};
const flush=()=>{clearTimeout(ft);if(!open||LOCK())return;document.querySelectorAll('#d [id^=f-]').forEach(e=>{if(!/checkbox/.test(e.type)&&(e.value||rec(by[open])[e.id.slice(2)]))field(e)})};
$('d').addEventListener('input',e=>{if(e.target.id.startsWith('f-')&&e.target.type!=='checkbox'){clearTimeout(ft);ft=setTimeout(()=>field(e.target),700)}});
$('d').addEventListener('change',e=>{if(e.target.id.startsWith('f-')){clearTimeout(ft);field(e.target)}if(e.target.id==='nv')setN(+e.target.value)});
function setN(n){const b=by[open];n=Math.max(0,Math.min(9999,Math.round((n||0)*100)/100));if(put(nk(b),{n})){$('steps').innerHTML=steps(b);touch(b);if(n>=b.t&&!rec(b).done)toast('You reached the goal. Mark it earned when it feels right.')}}
$('d').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const b=by[open];
 if('x'in t.dataset){$('dlg').close();return}
 if(t.dataset.n){const n=+t.dataset.n;setN(val(b)>=n?n-1:n);$('boxes').children[n-1].focus();return}
 if('clear'in t.dataset){const was=val(b);setN(0);toast('Steps cleared.',()=>{if(put(nk(b),{n:was})){touch(b);if(open===b.id)$('steps').innerHTML=steps(b)}});return}
 if(t.dataset.add){const a=t.dataset.add;setN(val(b)+ +a);document.querySelector(`[data-add="${a}"]`).focus();return}
 if(t.id==='earn'){flush();const was=pats().map(x=>x[2]>=x[3]),n0=done().length;if(!put(b.id,{done:today()<BK.starts?BK.starts:today()>BK.ends?BK.ends:today(),at:Date.now(),nm:label(b),ic:BK.categories[b.c].icon}))return;share();touch(b);const n=done().length,p=pats().filter((x,i)=>x[2]>=x[3]&&!was[i]).map(x=>x[1]);$('dlg').close();toast((p.length?`Patch earned: ${p.join(' and ')}! `:'')+(rk(n)>rk(n0)?`You've reached ${RANK[rk(n)]}, with ${n} badges.`:`${label(b)} earned. That's ${n}.`));return}
 if(t.id==='undo'){flush();const was={...rec(b)},own=nk(b)===b.id;if(put(b.id,{done:null,off:false,...(own?{n:0}:{})})){share();open=null;$('dlg').close();touch(b);if(view!=='badges')all();toast(`${label(b)} removed.`,()=>{if(put(b.id,{done:was.done,at:was.at||Date.now(),off:!!was.off,...(own?{n:was.n||0}:{})})){share();touch(b);if(view!=='badges')all()}})}}});
$('dlg').addEventListener('close',()=>{document.body.append($('toast'));flush();open=null});$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
// ---- page events
const top_=()=>{const h=innerWidth<=700&&document.body.dataset.view!=='badges'?0:document.querySelector('header').offsetHeight+($('msg').hidden?0:$('msg').offsetHeight);if(scrollY>h)scrollTo(0,h)};
const FL=['cat','q','st','sy'],where=()=>({v:view,...Object.fromEntries(FL.map(i=>[i,$(i).value]))}),inList=()=>view==='badges'&&FL.some(i=>$(i).value.trim()),reset=()=>{for(const i of FL)$(i).value=''};
const hist=(how,x)=>{try{history[how](x,'')}catch{}};
// A new page or opening a list adds a step to go back to. Changing a filter inside a list doesn't.
function move(change,keep){const a=where(),wasList=inList(),p=view==='badges'?'home':view;hist('replaceState',{...history.state,...a,y:scrollY});change();const b=where();
 if(key(a)===key(b)){if(!keep)scrollTo({top:0,behavior:'smooth'});return}
 const step=a.v!==b.v||(inList()&&!wasList);hist(step?'pushState':'replaceState',{...b,p:step?p:history.state?.p,y:0});go(view);if(!keep)top_()}
function back(){if(history.state?.p)history.back();else{reset();hist('replaceState',where());go('badges');top_()}}
addEventListener('popstate',e=>{const x=e.state;if($('dlg').open){$('dlg').close();hist('pushState',{...where(),p:inList()?'home':undefined,y:scrollY});return}if(!x?.v)return;for(const i of FL)$(i).value=x[i]||'';go(x.v);scrollTo(0,x.y||0)});
// Swipe right to go back, from anywhere on the screen. If the phone does its own back swipe, it cancels the touch and this stays out of the way.
{let t=null,pops=0;addEventListener('popstate',()=>pops++);const tip=document.createElement('div');tip.id='swipe';tip.setAttribute('aria-hidden','true');tip.innerHTML=ARR;
 const can=()=>!document.body.classList.contains('locked')&&($('dlg').open||(!document.querySelector('dialog[open]')&&(history.state?.p||inList()))),end=()=>{t=null;tip.remove()};
 addEventListener('touchstart',e=>{end();const f=e.touches[0];if(e.touches.length>1||!can()||(e.target===document.activeElement&&e.target.matches('input,textarea')))return;t={x:f.clientX,y:f.clientY,p:pops,d:0}},{passive:true});
 addEventListener('touchmove',e=>{if(!t)return;const f=e.touches[0],dx=f.clientX-t.x,dy=Math.abs(f.clientY-t.y);if(e.touches.length>1||(!t.on&&dy>12&&dy>dx))return end();if(dx>16&&dx>dy*1.5)t.on=1;if(!t.on)return;t.d=dx;
  if(!tip.isConnected)($('dlg').open?$('dlg'):document.body).append(tip);const k=Math.max(0,Math.min(1,dx/80));tip.style.transform=`translateX(${-56+k*68}px)`;tip.classList.toggle('go',k===1)},{passive:true});
 addEventListener('touchend',()=>{const hit=t?.on&&t.d>=80&&t.p===pops;end();if(!hit)return;if($('dlg').open)$('dlg').close();else back()});addEventListener('touchcancel',end)}
document.querySelector('nav').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v)move(()=>{reset();view=v})};
for(const i of['q','sy'])$(i).addEventListener('input',e=>{const el=e.target,v=el.value;el.value=history.state?.[el.id]||'';move(()=>el.value=v,true)});
document.querySelector('main').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.b)show(d.b);if(d.skip){const b=by[d.skip],was=rec(b).skip||null;if(put(b.id,{skip:today()})){next();toast('Hidden for a month.',()=>{if(put(b.id,{skip:was}))next()})}}if(d.pin)pin(d.pin);if('goal'in d){move(()=>{reset();view='profile'},true);$('gf').scrollIntoView({block:'center'});$('g-n').focus({preventScroll:true})}
 if(d.sy)move(()=>{reset();$('sy').value=d.sy;view='badges'});
 if(d.c)move(()=>$('cat').value=d.c);
 if('back'in d)back();
 if('st'in d&&$('st').value!==d.st)move(()=>$('st').value=d.st,true);
 if(d.ch){if(!ready())return toast('Still opening the club. Try again in a moment.');const c=mine().cheers||[];share({cheers:c.includes(d.ch)?c.filter(x=>x!==d.ch):[...c,d.ch]});club()}
 if(d.del&&ready()){share({posts:(mine().posts||[]).filter(x=>x.at!=d.del)});club()}});
$('pick').onclick=()=>{const m=match().filter(b=>!rec(b).done);m.length?show(m[Math.floor(Math.random()*m.length)].id):toast('No unearned badges match these filters.')};
$('off').addEventListener('change',e=>{const id=e.target.dataset.off;if(id){if(put(id,{off:true})){patches();toast('Marked as logged.')}else e.target.checked=false}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(done().filter(b=>!rec(b).off).map(b=>`${CAT[b.c][0]}: ${b.name}, ${rec(b).done}`).join('\n'));toast('List copied.')}catch{toast('Copying is blocked here.')}};
$('say').onsubmit=e=>{e.preventDefault();const t=$('post').value.trim();if(!t)return;if(!ready())return toast('Still opening the club. Try again in a moment.');share({posts:[...(mine().posts||[]),{t,at:Date.now()}].slice(-40)});$('post').value='';club()};
window.EMBLEMS=g=>CN.map((n,i)=>`<label title="${esc(n)}" ${bg(i)}><input type="radio" name="${g}" value="${i}" aria-label="${esc(n)}" ${i===7?'checked':''}>${ci(i)}</label>`).join('');$('ems').insertAdjacentHTML('beforeend',window.EMBLEMS('em'));
// ---- membership
// ---- profile page and season goal
function profile(fill=true){const m=mine(),g=P.goal||{},n=done().length;$('ph').innerHTML=`<i class="em" ${bg(+m.emblem)}>${ci(+m.emblem)}</i><div><h2>${esc(m.name)}</h2><p class="soft">${esc(RANK[rk(n)])}, ${n} ${n===1?'badge':'badges'} this season</p></div>`;$('g-x').hidden=!g.n;$('gf').hidden=LOCK();
 if(fill){$('jn').value=m.name||'';$('jm').value=m.about||'';const e=document.querySelector(`#ems [value="${+m.emblem||0}"]`);if(e)e.checked=true;$('g-n').value=g.n||'';$('g-w').value=g.why||''}}
function goal(){const g=P.goal||{},n=done().length;$('goal').hidden=$('tiles').hidden||LOCK();$('goal').innerHTML=g.n?`<button class="gb" data-goal><span><b>Season goal</b><b>${n} of ${g.n}</b></span><i class="bar"><i style="width:${Math.min(100,n/g.n*100)}%"></i></i><small class="soft" style="display:block;font-size:14px;margin-top:8px">${n>=g.n?'You did it! Goal reached.':`${g.n-n} to go`}</small></button>`:'<button data-goal>Set a season goal</button>'}
$('meb').onclick=()=>move(()=>{reset();view='profile'});
$('jf').onsubmit=e=>{e.preventDefault();const n=$('jn').value.trim().replace(/\s+/g,' ');if(!n){$('jn').value='';$('jn').reportValidity();return}share({name:n,about:$('jm').value.trim(),emblem:+document.querySelector('#ems :checked').value});head();profile();toast('Profile saved.')};
$('gf').onsubmit=e=>{e.preventDefault();const n=Math.round(+$('g-n').value);if(n>0&&put('goal',{n,why:$('g-w').value.trim()})){profile();toast(`Goal set: ${n} ${n===1?'badge':'badges'} this season.`)}};
$('g-x').onclick=()=>{if(put('goal',{n:0,why:''})){profile();toast('Goal removed.')}};
$('sy').innerHTML+=Object.entries(SY).map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
// ---- start
function boot(s){s=s||{};for(const i of['q','cat','st','sy','post'])if(s[i])$(i).value=s[i];go(['badges','patches','banner','club','profile'].includes(s.view)?s.view:'badges');hist('replaceState',where());const o=s.open,f=s.f;if(o&&by[o])wait.push(()=>{show(o);for(const k in f||{})if($(k)){$(k).value=f[k];field($(k))}});connect()}
const key=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort((a,b)=>a[0]<b[0]?-1:1)):v);const wait=[];const opened=()=>{if(ready()){say('');while(wait.length)wait.shift()()}};
async function connect(){const c=window.BB_DATA; // provided by account.js
 const [d,u]=c?.use?await Promise.all([c.use('db'),c.use('user')]):[null,null];
 uid=u?await u.id():null;if(!d||!uid){local=true;uid='me';all();opened();say('Not connected. Nothing you try here is saved.');return}
 db=d;const slow=setTimeout(()=>say("Your saved badges can't be reached yet. Still trying."),10000);
 const dead=e=>{clearTimeout(slow);say('The badge book lost its connection. Close it and open it again.')};
 const fin=()=>{if(okP&&okM){clearTimeout(slow);opened()}};
 db.collection('data/users/'+uid).onSnapshot(s=>{const base='data/users/'+uid+'/',N={};for(const x of s.docs)N[x.id]=x.data();for(const k in P)if(pend[base+k]||busy[base+k])N[k]=P[k];const ch=key(N)!==key(P);P=N;if(!s.metadata.fromCache)okP=true;if(ch)all();fin()},dead);
 db.collection('members').onSnapshot(s=>{const N={};for(const x of s.docs)N[x.id]=x.data();const k='members/'+uid;if((pend[k]||busy[k])&&M[uid])N[uid]=M[uid];const ch=key(N)!==key(M);M=N;if(!s.metadata.fromCache)okM=true;fin();if(ch){head();if(view==='club')club()}},dead)}
window.HOUSES=n=>AT.slice(1,9).map((_,k)=>house(k,n).replace('<svg ',`<svg x="${k*100}" y="0" width="100" height="220" `)).join('');
window.START_APP=boot;
$('bk-t').textContent=BK.title;$('q').placeholder=`Search all ${B.length} badges`;$('b-close').textContent=BK.closing;if(/^https:\/\//.test(BK.trackerUrl||''))$('b-link').href=BK.trackerUrl;
}
