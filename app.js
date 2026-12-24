(()=>{'use strict';
const D={"b":"/anisimovy-granit/","vk":"https://vk.me/club218436036","s":{"knigi":{"n":"Книги","src":"Гравировка с памятника, сентябрь 2026","r":[860,917],"w":72,"y":14,"t":58,"q":"Память о тебе всегда жива"},"golub":{"n":"Голубь","src":"Гравировка с памятника, август 2026","r":[900,796],"w":76,"y":15,"t":56,"q":"Помним, любим, скорбим"},"ohota1":{"n":"Охота","src":"Макет мастерской, март 2024","r":[720,979],"w":60,"y":13.5,"t":59,"q":"Светлая память"},"garmon":{"n":"Гармонь","src":"Гравировка с памятника, сентябрь 2025","r":[800,1200],"w":64,"y":10.5,"t":62,"q":"Память о тебе всегда жива"},"bereza":{"n":"Берёза","src":"Макет мастерской, январь 2025","r":[900,603],"w":78,"y":15,"t":52,"q":"Вечная память"},"samosval":{"n":"Самосвал","src":"Макет мастерской, май 2023","r":[900,637],"w":78,"y":17,"t":53,"q":"Спасибо, что дал всем повод встретиться"},"loshad":{"n":"Лошадь","src":"Гравировка мастерской, август 2025","r":[760,1520],"w":54,"y":8.5,"t":65,"q":"Светлая память"},"more":{"n":"Море","src":"Гравировка мастерской, март 2025","r":[760,1150],"w":62,"y":11,"t":62,"q":"Вечная память"},"hokkej":{"n":"Хоккей","src":"Макет мастерской, апрель 2026","r":[800,850],"w":72,"y":14.5,"t":57,"q":"Помним и любим"}}},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
const see=(el,f,o={})=>{if(!('IntersectionObserver'in window))return f(true);const i=new IntersectionObserver(e=>{for(const x of e){if(x.isIntersecting&&!o.keep)i.disconnect();if(x.isIntersecting||o.keep)f(x.isIntersecting)}},o);i.observe(el)};

/* окна */
const open=d=>{if(d.open)return;const bar=innerWidth-root.clientWidth;d.showModal();root.style.overflowY='hidden';if(bar)document.body.style.paddingRight=bar+'px'};
$$('dialog').forEach(d=>{let out=false;
  const off=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};
  d.addEventListener('pointerdown',e=>{out=off(e)});
  d.addEventListener('close',()=>{if($('dialog[open]'))return;root.style.overflowY='';document.body.style.paddingRight=''});
  d.addEventListener('click',e=>{if(out&&off(e)||e.target.closest('[data-close]')||e.target.closest('a[href^="#"]'))d.close()});
});
const menu=$('#menu'),ask=$('#ask'),askf=$('#askf'),msg=$('#msg'),askn=$('#askn'),note0=askn.textContent,modal=!!menu.showModal;
if(!modal)$('.burger').style.display='none';
let topic='';
const text=()=>{const v=k=>askf[k].value.trim().replace(/\s+/g,' '),w=v('who'),t=v('tel');return ['Здравствуйте!'+(w?' Меня зовут '+w+'.':''),topic||'Хочу узнать про памятник.',v('more'),t?'Мой телефон: '+t:''].filter(Boolean).join('\n')};
/* копируем до открытия ВК: после window.open страница теряет фокус и браузер запрещает запись в буфер */
const copy=t=>{const a=document.createElement('textarea'),f=document.activeElement;a.value=t;a.readOnly=true;a.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';(ask.open?ask:document.body).append(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(f)f.focus({preventScroll:true});return ok};
let more='',failed=false;
const ph0=askf.more.placeholder;
const order=(t,{add='',ph=ph0}={})=>{topic=t;askf.more.placeholder=ph;if(!modal){copy(text());location.href=D.vk;return}more=add&&' '+add;failed=false;msg.textContent=text();askn.textContent=note0+more;askn.classList.remove('ok');if(menu.open)menu.close();open(ask);if(mouse)askf.who.focus()};
askf.addEventListener('input',()=>{msg.textContent=text()});
askf.addEventListener('submit',async e=>{e.preventDefault();const t=text();let ok=copy(t);if(!ok)try{await navigator.clipboard.writeText(t);ok=true}catch{}
  askn.classList.add('ok');
  if(!ok&&!failed){failed=true;getSelection().selectAllChildren(msg);askn.textContent='Скопировать не вышло. Скопируйте выделенный текст сами и нажмите кнопку ещё раз, откроется чат ВК.';return}
  askn.textContent=(ok?'Текст скопирован. Вставьте его в открывшемся чате.':'Вставьте текст в открывшемся чате.')+more;
  const w=window.open(D.vk,'_blank');if(w)w.opener=null;else location.href=D.vk});
if(modal)$$('[data-order]').forEach(a=>a.setAttribute('aria-haspopup','dialog'));
document.addEventListener('click',e=>{const o=e.target.closest('[data-order]');if(o){e.preventDefault();return order(o.dataset.order&&o.dataset.order+'.',o.dataset)}if(e.target.closest('[data-open="menu"]'))open(menu)});

/* обложка: свет один раз проходит по резьбе, дальше только по наведению */
const ray=$('.ray');if(ray&&!calm)addEventListener('load',()=>setTimeout(()=>{const s=matchMedia('(max-width:1000px)').matches?D.b+'img/hml-780.webp':D.b+'img/hl-2160.webp',i=new Image;i.onload=()=>{ray.style.setProperty('--ray',`url(${s})`);ray.classList.add('go')};i.src=s;
  const again=()=>{if(ray.classList.contains('go')&&!ray.getAnimations({subtree:true}).some(a=>a.playState==='running')){ray.classList.remove('go');void ray.offsetWidth;ray.classList.add('go')}};$('.hero').addEventListener('pointerenter',()=>{if(mouse)again()})},700));

/* камень и гравировка */
if($('#face')){const face=$('#face'),eng=$('#eng'),engt=$('#engt'),laser=$('#laser'),src=$('#src'),words=$('#words'),btns=$$('.lab-c button');
let cur='knigi',own='',run=0,picked=false;
const nb=s=>s.replace(/(^|\s)([А-Яа-яё]{1,2})\s/g,'$1$2\u00a0');
const line=()=>own||D.s[cur].q;
/* при крупном системном шрифте слова уменьшаются, пока не поместятся на камне */
const size=()=>{const l=line(),n=Math.max(l.length,l.split('\n').length*13);let f=n>62?3.9:n>40?4.4:n>26?4.9:5.4;const set=()=>engt.style.setProperty('--fs',f.toFixed(1)+'cqw');set();while(f>2&&engt.offsetTop+engt.offsetHeight>face.clientHeight*.98){f-=.3;set()}};
const put=()=>{engt.textContent=nb(line());size()};
const burn=async()=>{const id=++run;if(calm||!face.animate){eng.style.clipPath=engt.style.clipPath='none';return}
  const s=D.s[cur],h=s.w/100*s.r[1]/s.r[0]*.5,T=900+h*3600,o={duration:T,easing:'linear',fill:'both'},W=face.clientWidth,H=face.clientHeight,top=s.y/100*H,bot=top+W*s.w/100*s.r[1]/s.r[0];
  engt.style.clipPath='inset(-10% 0 110% 0)';
  eng.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],o);
  await laser.animate([{transform:`translateY(${top}px)`,opacity:1},{transform:`translateY(${bot}px)`,opacity:1}],{duration:T,easing:'linear'}).finished;
  if(id!==run)return;const a=engt.offsetTop,b=a+engt.offsetHeight;engt.style.clipPath='';
  engt.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 -10% 0)'}],{duration:620,easing:'linear'});laser.animate([{transform:`translateY(${a}px)`,opacity:1},{transform:`translateY(${b}px)`,opacity:1}],{duration:620})};
const pic=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r();i.onerror=j;i.src=u});
const scene=async k=>{const s=D.s[k];if(!s)return;const id=++run;cur=k;btns.forEach(b=>{const on=b.dataset.s===k;b.setAttribute('aria-pressed',on);if(on){const p=b.parentElement;if(p.scrollWidth>p.clientWidth+4)p.scrollTo({left:b.offsetLeft-p.offsetLeft-p.clientWidth/2+b.offsetWidth/2,behavior:calm?'auto':'smooth'})}});
  const u=`${D.b}img/g-${k}.webp`;try{await pic(u)}catch{if(id===run)eng.style.clipPath=engt.style.clipPath='';return}if(id!==run)return;
  if(!calm&&face.animate){await Promise.all([eng,engt].map(e=>e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration:200}).finished));if(id!==run)return}
  eng.getAnimations().forEach(a=>a.cancel());eng.width=s.r[0];eng.height=s.r[1];eng.src=u;eng.alt='Гравировка: '+s.n.toLowerCase();eng.style.cssText=`--w:${s.w}%;--y:${s.y}%`;engt.style.cssText=`--t:${s.t}%`;src.textContent=nb(s.src);put();burn()};
btns.forEach(b=>b.addEventListener('click',()=>{picked=true;scene(b.dataset.s)}));
$$('[data-scene]').forEach(a=>a.addEventListener('click',()=>{picked=true;if(cur!==a.dataset.scene)scene(a.dataset.scene)}));
words.w.addEventListener('input',()=>{own=words.w.value.trim().replace(/\s*\n\s*/g,'\n');put();engt.style.clipPath=''});
$('.qk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;words.w.value=own=b.textContent;put();engt.style.clipPath=''});
words.addEventListener('submit',e=>{e.preventDefault();order((picked?`Понравилась гравировка: ${D.s[cur].n.toLowerCase()}.`:'Хочу узнать про памятник.')+(own?`\nСлова на камне: "${own}"`:''))});
put();if(!calm){engt.style.clipPath='inset(-10% 0 110% 0)';eng.style.clipPath='inset(0 0 100% 0)'}
let ready=eng.complete&&eng.naturalWidth>0,near=false;
const start=()=>{if(!ready||!near||run)return;eng.style.clipPath='';burn()};
if(!ready)['load','error'].forEach(n=>eng.addEventListener(n,()=>{ready=true;start()},{once:true}));
/* спрятанную через clip-path картинку с loading=lazy Chrome не запрашивает */
see($('#st'),()=>{eng.loading='eager'},{rootMargin:'900px 0px'});
see($('#st'),()=>{near=true;start()},{threshold:.35})}

/* до и после */
if($('#ps')){const ps=$('#ps'),pr=$('#pr'),pa=$('#pa'),pb=$('#pb'),t0=$('.t0',ps),t1=$('.t1',ps);let raf=0;
const setP=v=>{v=Math.max(0,Math.min(100,v));ps.style.setProperty('--p',v+'%');t0.style.opacity=v<16?0:1;t1.style.opacity=v>86?0:1;pr.value=v};
const sweep=()=>{cancelAnimationFrame(raf);if(calm)return setP(56);const b=performance.now(),T=2100,f=t=>{const x=Math.min(1,(t-b)/T),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;setP(56*e);if(x<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
pr.addEventListener('input',()=>{cancelAnimationFrame(raf);setP(+pr.value)});
$('.ph-n').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.p;$$('.ph-n button').forEach(x=>x.setAttribute('aria-pressed',x===b));cancelAnimationFrame(raf);
  for(const[i,z]of[[pa,'a'],[pb,'b']]){const u=`${D.b}img/r-${k}-${z}-`;i.srcset=`${u}900.webp 900w, ${u}1800.webp 1800w`;i.src=u+'900.webp'}
  await Promise.all([pa,pb].map(i=>i.decode?i.decode().catch(()=>{}):0));sweep()});
see(ps,()=>{pb.complete&&pb.naturalWidth?sweep():pb.addEventListener('load',sweep,{once:true})},{threshold:.5})}

/* ролики играют, только когда видны */
$$('video[data-v]').forEach(v=>{if(calm){v.controls=true;v.preload='none';return}const u=v.getAttribute('src');let t=0;see(v,on=>{clearTimeout(t);if(on){if(!v.getAttribute('src'))v.src=u;v.play().catch(()=>{})}else{v.pause();if(!mouse)t=setTimeout(()=>{v.removeAttribute('src');v.load()},900)}},{keep:true,threshold:.25})});
})();
