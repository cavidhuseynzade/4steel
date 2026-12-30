{
const PHONE='994503569057',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LG=['az','tr','en','ru'];let lang='az';
try{const l=localStorage.getItem('lang');if(LG.includes(l))lang=l}catch{}
const t=s=>lang=='az'?s:(L[s]?.[LG.indexOf(lang)-1]??s);
const num=v=>{const s=(+v.toFixed(1)).toString();return lang=='en'?s:s.replace('.',',')};
const wa=s=>`https://wa.me/${PHONE}?text=${encodeURIComponent(s)}`;
const texts=$$('[t]').map(e=>[e,e.textContent]);

/* ---------- building ---------- */
const SIZES=[[6,2.4],[7,3]],WALL=[['ağ','#e6e7e3'],['açıq boz','#bfc4c4'],['antrasit','#434a4e'],['ağac','#917356'],['tünd yaşıl','#46564e']],FRAME=[['antrasit','#2d3337'],['boz','#858d90'],['tünd göy','#2c4462'],['ağ','#d9dcda']];
const OPEN=['pəncərə','qapı','vitrin','panel'];
const b={size:0,n:3,f:2,wall:0,frame:0,face:{'0,0':2,'1,0':1,'2,0':2,'0,1':0,'1,1':2,'2,1':0}};
const H=2.6,X=[88,25],Y=[-64,30],svg=$('#svg');let fresh=null,vb=null,raf=0;
const P=(x,y,z)=>[x*X[0]+y*Y[0],x*X[1]+y*Y[1]-z*100];
const pts=a=>a.map(p=>P(...p).map(v=>v.toFixed(1)).join()).join(' ');
const mx=(a,o)=>`matrix(${a.join()},0,-100,${o.map(v=>v.toFixed(1)).join()})`;
const R=(x,y,w,h,f,o='')=>`<rect x="${x.toFixed(3)}" y="${y.toFixed(3)}" width="${w.toFixed(3)}" height="${h.toFixed(3)}" fill="${f}" ${o}/>`;
const ribs=(x,y,w,h)=>{let d='';for(let i=x+.15;i<x+w-.02;i+=.15)d+=`M${i.toFixed(2)} ${y}v${h}`;return`<path d="${d}" stroke="#000" stroke-opacity=".07" stroke-width=".016"/>`};
const glass=(x,y,w,h,fr,cols=2,rail=0)=>{let s=R(x-.045,y-.045,w+.09,h+.09,fr)+R(x,y,w,h,'url(#gl)')+R(x,y+h-.09,w,.09,'#000','fill-opacity=".28"')+`<path d="M${x+w*.12} ${y}L${x+w*.5} ${y+h}H${x+w*.72}L${x+w*.34} ${y}Z" fill="#fff" fill-opacity=".09"/>`;
 for(let i=1;i<cols;i++)s+=R(x+w*i/cols-.02,y,.04,h,fr);if(rail)s+=R(x,y+rail-.02,w,.04,fr);return s};
const door=(x,fr)=>R(x-.06,.13,1.02,2.12,fr)+R(x,.13,.9,2.05,'#d6dad9')+R(x+.14,1.05,.62,.95,'url(#gl)')+R(x+.74,.95,.06,.24,'#22292d');
function face(W,k,wall,fr,o){
 let s=R(0,0,W,H,fr)+R(.07,.12,W-.14,H-.22,wall)+ribs(.07,.12,W-.14,H-.22)+R(.07,H-.24,W-.14,.14,'#000','fill-opacity=".1"');const c=W/2;
 if(o==0)s+=glass(c-.62,.95,1.24,1.2,fr);
 if(o==1)s+=door(.34,fr)+glass(1.56,1.05,W-1.56-.3,1.1,fr,1);
 if(o==2)s+=glass(.2,.22,W-.4,H-.43,fr,3,1.75);
 for(const[x,y]of[[0,0],[W-.1,0],[0,H-.1],[W-.1,H-.1]])s+=R(x,y,.1,.1,'#000','fill-opacity=".25"');
 return s}
function view(){const[Ln,W]=SIZES[b.size],n=Math.max(b.n,2),f=b.f,st=b.f>1?2.6:.9,c=[P(-.9,Ln+1,0),P(n*W+st,Ln+.9,-.5),P(n*W+st,0,0),P(0,0,f*H),P(n*W,0,f*H),P(-.9,Ln,f*H)],xs=c.map(p=>p[0]),ys=c.map(p=>p[1]);
 const x=Math.min(...xs)-20,y=Math.min(...ys)-30;return[x,y,Math.max(...xs)+20-x,Math.max(...ys)+45-y]}
function zoom(){const to=view(),from=vb||to,s=performance.now();cancelAnimationFrame(raf);const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const step=n=>{const k=still||!vb?1:Math.min(1,(n-s)/320),e=1-(1-k)**3;const now=to.map((v,i)=>from[i]+(v-from[i])*e);svg.setAttribute('viewBox',now.map(v=>v.toFixed(1)).join(' '));if(k<1)raf=requestAnimationFrame(step);else vb=to};
 if(vb)raf=requestAnimationFrame(step);else step(s)}
function draw(){
 const[Ln,W]=SIZES[b.size],{n,f}=b,wall=WALL[b.wall][1],fr=FRAME[b.frame][1],nW=n*W,FX=[X[0],X[1]],SX=[-Y[0],-Y[1]];
 let s=`<defs><linearGradient id="gl" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#7d8f98"/><stop offset="1" stop-color="#2b363c"/></linearGradient></defs>`;
 
 for(let q=0;q<6;q++){const e=q*.17,m=f*1.05-.45+e;s+=`<polygon points="${pts([[-e,Ln+e,0],[nW+e*.4,Ln+e,0],[nW+m,Ln-1.1+e,0],[nW+m,-1.1-e,0],[nW-.4,-.6-e,0]])}" fill="#1c2226" fill-opacity=".075"/>`}
 for(let k=0;k<f;k++){
  let g=R(0,0,Ln,H,fr)+R(.07,.12,Ln-.14,H-.22,wall)+ribs(.07,.12,Ln-.14,H-.22);
  for(let u=1;u<Ln-.3;u+=(Ln/6))g+=R(u-.02,.14,.04,H-.27,'#000','fill-opacity=".13"');
  g+=glass(1.1,.95,1.15,1.2,fr);g+=k?door(Ln-1.75,fr):glass(Ln-2.4,.95,1.15,1.2,fr);
  g+=R(0,0,Ln,H,'#10161a','fill-opacity=".26"');
  s+=`<g ${fresh&&fresh.f==k?'class="new"':''}><g transform="${mx(SX,P(nW,Ln,k*H))}">${g}</g></g>`;
  for(let i=0;i<n;i++){const o=b.face[i+','+k]??0,nw=fresh&&(fresh.n==i||fresh.f==k);
   s+=`<g class="mod${nw?' new':''}" tabindex="0" role="button" data-m="${i},${k}" aria-label="${t('Modul')} ${i+1}, ${t('Mərtəbə')} ${k+1}: ${t(OPEN[o])}"><g transform="${mx(FX,P(i*W,Ln,k*H))}">${face(W,k,wall,fr,o)}<rect class="hl" x=".04" y=".04" width="${W-.08}" height="${H-.08}" fill="#fff" fill-opacity="0"/></g></g>`}
 }
 let r=R(0,0,nW,Ln,fr)+R(.1,.1,nW-.2,Ln-.2,'#cfd4d4');for(let i=1;i<n;i++)r+=R(i*W-.03,.1,.06,Ln,'#b9c0c1');for(let v=1;v<Ln;v++)r+=R(.12,v,nW-.24,.025,'#bfc6c7');
 s+=`<g ${fresh?'class="new"':''}><g transform="matrix(${FX},${SX},${P(0,Ln,f*H)})">${r}</g></g>`;
 const seg=(a,c,w,o=1)=>{const p=P(...a),q=P(...c);return`<path d="M${p}L${q}" stroke="${fr}" stroke-width="${w}" stroke-opacity="${o}"/>`};
 for(let k=1;k<f;k++){const z=k*H,a=nW,e=nW+1,o=nW+1.95,y0=Ln-.4,y1=Ln-3.7,N=12;
  s+=`<polygon points="${pts([[a,Ln,z],[e,Ln,z],[e,0,z],[a,0,z]])}" fill="#a9b0b2"/><polygon points="${pts([[a,Ln,z],[e,Ln,z],[e,Ln,z-.13],[a,Ln,z-.13]])}" fill="${fr}"/><polygon points="${pts([[e,Ln,z],[e,0,z],[e,0,z-.13],[e,Ln,z-.13]])}" fill="${fr}"/>`;
  s+=seg([e,Ln-.05,z-.1],[e,Ln-.05,z-H],7);
  s+=seg([e,y0,z-H],[e,y1,z],7);
  for(let i=N-1;i>=0;i--){const y=y0+(y1-y0)*i/N,zz=z-H+H*(i+1)/N;s+=`<polygon points="${pts([[e,y,zz],[o,y,zz],[o,y-.3,zz],[e,y-.3,zz]])}" fill="#b9c0c1"/><polygon points="${pts([[e,y,zz],[o,y,zz],[o,y,zz-.07],[e,y,zz-.07]])}" fill="${fr}"/>`}
  s+=seg([o,y0,z-H],[o,y1,z],9)+seg([o,y0,z-H+1],[o,y1,z+1],5);for(let i=0;i<=4;i++){const y=y0+(y1-y0)*i/4,q=z-H+H*i/4;s+=seg([o,y,q],[o,y,q+1],4)}
  for(let y=0;y<=y1;y+=y1/3)s+=seg([e,y,z],[e,y,z+1],4);s+=seg([e,0,z+1],[e,y1,z+1],5)+seg([e,0,z+.5],[e,y1,z+.5],3)+seg([a,Ln,z+1],[e,Ln,z+1],5)+seg([e,Ln,z],[e,Ln,z+1],4)+seg([e,Ln,z+1],[e,y0-.2,z+1],5)}
 const fs=Math.max(27,view()[2]*(svg.clientWidth<500?.04:.024)),dim=(a,c,x)=>{x=x<0?-fs*.4:fs*1.12;const p=P(...a),q=P(...c),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],an=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
  return`<g stroke="#5b656a" stroke-width="2"><path d="M${p}L${q}"/>${[p,q].map(v=>`<path d="M${v[0]-9} ${v[1]+9}l18 -18"/>`).join('')}</g><text transform="translate(${m}) rotate(${an<-80?-90:an})" y="${x}" text-anchor="middle" fill="#262c30" font-family="On,sans-serif" font-weight="600" font-size="${fs.toFixed(0)}">`};
 s+=dim([0,Ln+.75,0],[nW,Ln+.75,0],46)+num(nW)+' m</text>';
 const dx=nW+(f>1?2.45:.75);s+=dim([dx,Ln,0],[dx,0,0],46)+num(Ln)+' m</text>';
 s+=dim([-.55,Ln,0],[-.55,Ln,f*H],-16)+num(f*H)+' m</text>';
 const h=P(nW*.16,Ln+1.5,0);s+=`<g transform="translate(${h})" fill="#262c30" fill-opacity=".62"><ellipse cx="14" cy="0" rx="34" ry="8" fill-opacity=".35"/><circle cy="-160" r="13"/><path d="M-21-139q21-9 42 0l5 62-9 2-5-38-1 46-3 67h-9l-2-62-2 62h-9l-3-67-1-46-5 38-9-2z"/></g>`;
 const ff=document.activeElement?.dataset?.m;svg.innerHTML=s;if(ff)svg.querySelector(`[data-m="${ff}"]`)?.focus({preventScroll:true});fresh=null;zoom();
 $('#o-n').value=n;$('#o-f').value=f;$$('[data-s]').forEach(e=>{const[k,d]=e.dataset.s.split(',');e.disabled=k=='n'?(d<0?n<2:n>5):(d<0?f<2:f>2)});
 const cnt=n*f,ar=cnt*Ln*W,o=[0,0,0,0];for(let k=0;k<f;k++)for(let i=0;i<n;i++)o[b.face[i+','+k]??0]++;
 $('#area').textContent=num(ar)+' m²';$('#desc').textContent=`${cnt} ${t('modul')}, ${f} ${t('mərtəbə')}`;
 $('#ask').href=wa(`${t('Salam! Bu bina üçün qiymət istəyirəm:')}\n${cnt} ${t('modul')} (${num(Ln)} × ${num(W)} m), ${f} ${t('mərtəbə')}, ${num(ar)} m²\n${t('Divar')}: ${t(WALL[b.wall][0])}\n${t('Karkas')}: ${t(FRAME[b.frame][0])}\n${t('Ön tərəf')}: ${o.map((v,i)=>v?v+' × '+t(OPEN[i]):'').filter(Boolean).join(', ')}`);
}
function controls(){
 $('#c-size').innerHTML=SIZES.map((s,i)=>`<button data-k="size,${i}" aria-pressed="${b.size==i}">${num(s[0])} × ${num(s[1])} m</button>`).join('');
 const sw=(a,k)=>a.map((c,i)=>`<button data-k="${k},${i}" style="--c:${c[1]}" title="${t(c[0])}" aria-label="${t(c[0])}" aria-pressed="${b[k]==i}"></button>`).join('');
 $('#c-wall').innerHTML=sw(WALL,'wall');$('#c-frame').innerHTML=sw(FRAME,'frame')}
$('#ctl').addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;
 if(q.dataset.s){const[k,d]=q.dataset.s.split(',');b[k]+=+d;fresh=d>0?{[k]:b[k]-1}:null}
 if(q.dataset.k){const[k,i]=q.dataset.k.split(',');b[k]=+i;controls();$(`[data-k="${k},${i}"]`)?.focus()}draw()});
const turn=e=>{const g=e.target.closest('.mod');if(!g)return;b.face[g.dataset.m]=((b.face[g.dataset.m]??0)+1)%4;draw()};
svg.addEventListener('click',turn);svg.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();turn(e)}});

/* ---------- lists ---------- */
const PL1=[['Tək otaqlı modul',''],['WC və duşlu modul',''],['Ofis və sanitar qovşaq',''],['Ofis konteyneri','42 m²'],['Ofis konteyneri','84 m²'],['Yeməkxana konteyneri','84 m²']],
PL2=[['Prefabrik ofis','49 m²'],['Prefabrik ofis','102 m²'],['Prefabrik ofis','146 m²'],['Prefabrik yeməkxana','53 m²'],['Prefabrik yeməkxana','98 m²'],['Prefabrik yeməkxana','217 m²']],
IN=['ic2','ic3','ofisic','lounge','yemek2','ic6','ic4','ist6','ic1','ist5','zal'],EV=[47,58,69,91,107,130,128,132,144,146,150,169],
PJ=[['Şuşa','CCN kampı',['susa','susa2','susa3']],['Xanoba','Gömrük postları',['xanoba','xanoba2','xanoba3']],['Cəbrayıl','Konteyner kamp',['ceb1','ceb2','ceb3']],['Kalyon Group','İşçi kampı',['kalyon']],['Qubadlı','Konteyner bina',['qubadli','qubadli2']],['Dürüm İstanbul','Restoran, Tır park',['durum','durum2']],['İsser Group','Ofis və anbar',['isser']],['İstirahət modulları','Hovuz kənarı və dağ evləri',['ist2','ist4','ist1']],['Market binaları','Araz market və ticarət binası',['araz','market']],['Digər işlər','Ofis, yaşayış və prefabrik',['kabin','ofis4','ofis5','prefab2','ist3','karkas']]];
let ff=0,set=[],at=0;
const im=(n,a='')=>`<img src="img/${n}.webp" alt="${a}" loading="lazy">`;
function lists(){
 const pl=(id,a,p)=>$(id).innerHTML=a.map(([n,m],i)=>{const c=t(n)+(m?', '+m:'');return`<button data-l="${p}${i+1}" data-c="${c}">${im(p+(i+1),c)}<span>${c}</span></button>`}).join('');
 pl('#pl1',PL1,'plan');pl('#pl2',PL2,'pplan');
 $('#in').innerHTML=IN.map(n=>`<button data-l="${n}" data-c="${t('İçəridən görünüş')}">${im(n,t('İçəridən görünüş'))}</button>`).join('');
 $('#ev').innerHTML=EV.map((m,i)=>[m,i]).filter(([,i])=>!ff||(ff==1)==(i<6)).map(([m,i])=>{const c=m+' m², '+t(i<6?'Birmərtəbəli':'İkimərtəbəli');return`<button class="ev" data-e="${i+1}" data-c="${c}">${im('ev'+(i+1),c)}${im('evp'+(i+1),c)}<span><b class="big">${m} m²</b>${t(i<6?'Birmərtəbəli':'İkimərtəbəli')}</span></button>`}).join('');
 $('#pj').innerHTML=PJ.map(([a,k,g])=>`<section class="pj n${g.length}"><div><h2>${t(a)}</h2><span>${t(k)}</span></div>${g.map(n=>`<button data-l="${n}" data-c="${t(a)}">${im(n,t(a))}</button>`).join('')}</section>`).join('')}
$('#ff').addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;ff=+q.dataset.f;$$('#ff button').forEach(x=>x.setAttribute('aria-pressed',x==q));lists()});
const lb=$('#lb'),show=()=>{const[n,c]=set[at],i=lb.querySelector('img');i.src=`img/${n}.webp`;i.alt=c;i.className=/plan|evp/.test(n)?'pn':'';lb.querySelector('span').textContent=c;lb.querySelectorAll('[data-g="-1"],[data-g="1"]').forEach(x=>x.hidden=set.length<2)};
const go=d=>{at=(at+d+set.length)%set.length;show()};
document.addEventListener('click',e=>{const q=e.target.closest('[data-l],[data-e]');if(!q)return;
 if(q.dataset.e)set=[['ev'+q.dataset.e,q.dataset.c],['evp'+q.dataset.e,q.dataset.c]],at=0;else{const a=[...q.parentNode.querySelectorAll('[data-l]')];set=a.map(x=>[x.dataset.l,x.dataset.c]);at=a.indexOf(q)}show();lb.showModal()});
lb.addEventListener('click',e=>{const g=e.target.dataset.g;if(g=='0'||e.target==lb)lb.close();else if(g)go(+g)});
lb.addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)});

/* ---------- contact, language, pages ---------- */
function form(){const v=i=>$(i).value.trim(),r=[t('Salam! Qiymət almaq istəyirəm.'),`${t('Bina növü')}: ${v('#f-t')}`];if(v('#f-p'))r.push(`${t('Yer')}: ${v('#f-p')}`);if(v('#f-a'))r.push(`${t('Sahə və ya ölçü')}: ${v('#f-a')}`);if(v('#f-m'))r.push(v('#f-m'));$('#f-go').href=wa(r.join('\n'))}
$('#fm').addEventListener('input',form);$('#fm').addEventListener('submit',e=>e.preventDefault());
function setLang(l){lang=l;document.documentElement.lang=l;$('#lang').value=l;for(const[e,s]of texts)e.textContent=t(s);$$('.wa').forEach(a=>a.href=wa(t('Salam! Qiymət almaq istəyirəm.')));controls();draw();lists();form()}
$('#lang').addEventListener('change',e=>{try{localStorage.setItem('lang',e.target.value)}catch{}setLang(e.target.value)});
const nav=$('#nav'),mb=$('#mb');mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open')));
function route(first){const h=location.hash.slice(1),p=$(`[data-p="${CSS.escape(h)}"]`)?h:'ana';$$('[data-p]').forEach(e=>e.classList.toggle('on',e.dataset.p==p));$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+p));nav.classList.remove('open');mb.setAttribute('aria-expanded',false);if(first!==true)scrollTo(0,0)}
addEventListener('hashchange',route);
$('#gob').addEventListener('click',()=>$('#hero').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
const ids=['f-t','f-p','f-a','f-m'];
const start=d=>{if(d?.b)Object.assign(b,d.b);setLang(lang);if(d?.f){ids.forEach((i,k)=>{if(i=='f-t')$('#'+i).selectedIndex=d.f[k];else $('#'+i).value=d.f[k]});form()}route(true)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({b,f:ids.map(i=>i=='f-t'?$('#'+i).selectedIndex:$('#'+i).value)}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
