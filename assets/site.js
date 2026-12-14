(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// menu
$$('.burger').forEach(b=>b.onclick=()=>{document.body.classList.add('menu-open');document.documentElement.classList.add('menu-open');});
$$('.drawer .close,.scrim,.drawer a').forEach(e=>e.addEventListener('click',()=>{document.body.classList.remove('menu-open');document.documentElement.classList.remove('menu-open');}));
// secções que abrem
function setOpen(acc,on,instant){const h=$('.acc-h',acc);h.setAttribute('aria-expanded',on);
  // o endereço acompanha o cartão aberto (#livros, #books…), para se poder partilhar
  try{if(on)history.replaceState(null,'','#'+acc.id);else if(location.hash==='#'+acc.id)history.replaceState(null,'',location.pathname+location.search);}catch(e){}
  if(instant)acc.classList.add('noanim');
  if(acc.classList.contains('fp')&&!on){const f=$('[data-feat="'+acc.id+'"]');
    const done=()=>{const o=$('.fov',acc);if(o)o.remove();acc.classList.remove('open','shown','closing');acc.style.height=acc.style.overflow=acc.style.transition='';if(f){const pv=$('.panel video',acc),fv=$('video',f);try{fv.currentTime=pv.currentTime}catch(e){}f.classList.remove('hide');}};
    if(instant||!f){done();}
    else{// encolhe até ao tamanho do cartão e só então troca, sem passar pela versão pequena
      acc.classList.add('closing');const target=acc.offsetWidth*9/16;acc.style.height=acc.offsetHeight+'px';acc.style.overflow='hidden';
      // o vídeo do cartão vai aparecendo por cima enquanto o painel encolhe
      const ov=document.createElement('div');ov.className='fov';const sv=$('video',f),pv=$('.panel video',acc),v=sv.cloneNode(true);
      v.muted=true;v.autoplay=true;v.playsInline=true;try{v.currentTime=(pv||sv).currentTime}catch(e){}ov.appendChild(v);acc.appendChild(ov);v.play().catch(()=>{});
      void acc.offsetHeight;ov.style.opacity=1;
      acc.style.transition='height .45s cubic-bezier(.2,.7,.2,1)';acc.style.height=target+'px';
      let ok=false;const fin=()=>{if(ok)return;ok=true;done();};acc.addEventListener('transitionend',e=>{if(e.target===acc)fin();},{once:true});setTimeout(fin,520);}}
  else acc.classList.toggle('open',on);
  if(!on){const p=$('.panel',acc);p.classList.remove('showing');$$('.detail',p).forEach(d=>d.classList.remove('on'));}
  if(instant){void acc.offsetHeight;requestAnimationFrame(()=>acc.classList.remove('noanim'));}}
// abrir uma secção fecha as outras, sem mexer na posição do que se está a ver
function openOnly(acc,anchor){const el=anchor||$('.acc-h',acc),y0=el.getBoundingClientRect().top;
  $$('.acc.open,.acc.fp.shown').forEach(o=>{if(o!==acc)setOpen(o,false,true);});
  const dy=el.getBoundingClientRect().top-y0;if(dy)scrollBy({top:dy,behavior:'instant'});
  setOpen(acc,true);}
$$('.acc').forEach(acc=>{$('.acc-h',acc).onclick=()=>acc.classList.contains('open')?setOpen(acc,false):openOnly(acc);
  const x=acc.nextElementSibling;if(x&&x.classList.contains('xbtn'))x.onclick=()=>{setOpen(acc,false);acc.scrollIntoView({behavior:'smooth',block:'center'});};});
// detalhe do livro dentro da secção (showDetail definida abaixo, hoisted)
$$('[data-detail]').forEach(b=>b.onclick=()=>showDetail(document.getElementById(b.dataset.detail)));
$$('.detail .back').forEach(b=>b.onclick=()=>{const p=b.closest('.panel');p.classList.remove('showing');$$('.detail',p).forEach(x=>x.classList.remove('on'));});
// autores
$$('[data-author]').forEach(b=>b.onclick=()=>{const w=b.closest('.authors');$$('.adet',w).forEach(x=>x.classList.remove('on'));
  document.getElementById(b.dataset.author).classList.add('on');w.classList.add('showing');w.scrollIntoView({behavior:'smooth'});});
$$('.adet .back').forEach(b=>b.onclick=()=>{const w=b.closest('.authors');w.classList.remove('showing');$$('.adet',w).forEach(x=>x.classList.remove('on'));});
// mostrar mais
$$('[data-more]').forEach(b=>b.onclick=()=>{const t=document.getElementById(b.dataset.more),c=t.classList.toggle('clamp');const en=document.documentElement.lang==='en';b.textContent=c?(en?'Show more':'Mostrar mais'):(en?'Show less':'Mostrar menos');b.classList.toggle('on',!c);});
// cartão em destaque que abre uma secção
function showDetail(d){const p=d.closest('.panel');$$('.detail',p).forEach(x=>x.classList.remove('on'));d.classList.add('on');p.classList.add('showing');p.style.setProperty('--dh',(d.scrollHeight+10)+'px');d.scrollTop=0;}
// links (ex.: do menu) que abrem um cartão e levam até ele; o cartão em destaque abre como se lhe tocassem
function openAcc(acc){if(!acc.classList.contains('acc')){$$('.acc.open,.acc.fp.shown').forEach(o=>setOpen(o,false,true));return;}if(acc.classList.contains('fp')){const f=$('[data-feat="'+acc.id+'"]');if(f&&!acc.classList.contains('shown')){f.click();return;}}
  $$('.acc.open,.acc.fp.shown').forEach(o=>{if(o!==acc)setOpen(o,false,true);});setOpen(acc,true);}
$$('[data-acc]').forEach(a=>a.addEventListener('click',e=>{const acc=document.getElementById(a.dataset.acc);if(!acc)return;e.preventDefault();
  const d=a.dataset.show&&document.getElementById(a.dataset.show);openAcc(acc);if(d)showDetail(d);
  try{history.replaceState(null,'','#'+acc.id)}catch(e){}
  setTimeout(()=>acc.scrollIntoView({behavior:'smooth',block:'start'}),60);}));
// abrir pela âncora (#livros, #patrono…)
const h=location.hash.slice(1),t=h&&document.getElementById(h);if(t&&t.classList.contains('acc'))(t.classList.contains('fp')?setTimeout(()=>{openAcc(t);t.scrollIntoView({block:'start'});},0):setOpen(t,true));
$$('[data-feat]').forEach(f=>f.onclick=()=>{const acc=document.getElementById(f.dataset.feat),y0=f.getBoundingClientRect().top;
  $$('.acc.open,.acc.fp.shown').forEach(o=>{if(o!==acc)setOpen(o,false,true);});
  const dy=f.getBoundingClientRect().top-y0;if(dy)scrollBy({top:dy,behavior:'instant'});
  f.classList.add('hide');acc.classList.add('shown');fit();
  requestAnimationFrame(()=>requestAnimationFrame(()=>setOpen(acc,true)));});
// carrossel de vídeos
$$('.car').forEach(car=>{const s=$('.slides',car),n=s.children.length,d=$('.dots',car);d.innerHTML='<i></i>'.repeat(n);
  let cur=0,t;const dots=()=>$$('i',d).forEach((x,k)=>x.classList.toggle('on',k===cur));
  const go=k=>{cur=(k+n)%n;s.scrollTo({left:cur*s.clientWidth});dots();};
  $('.cb.l',car).onclick=()=>go(cur-1);$('.cb.r',car).onclick=()=>go(cur+1);
  s.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{cur=Math.round(s.scrollLeft/s.clientWidth);dots();},120);},{passive:true});dots();});
$$('.yt').forEach(b=>b.onclick=()=>{if(b.closest('.album')){b.style.aspectRatio='16/9';b.style.width='100%';}if($('iframe',b))return;const f=document.createElement('iframe');
  f.src=b.dataset.list?'https://www.youtube-nocookie.com/embed/videoseries?list='+b.dataset.list+'&autoplay=1&rel=0':'https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;b.appendChild(f);$('.play',b).remove();});
// títulos sempre numa linha: reduz a letra até caber
function fit(){$$('.acc-h .tt,.phero h1,.hero .tagline,.phero .sub,.person span').forEach(el=>{if(!el.parentElement.clientWidth)return;el.style.fontSize='';let fs=parseFloat(getComputedStyle(el).fontSize),box=el.parentElement;
  const avail=()=>el.matches('.person span')?box.clientWidth:!el.matches('.tt')?box.clientWidth-(el.matches('h1')?50:16):box.clientWidth-parseFloat(getComputedStyle(box).paddingLeft)-parseFloat(getComputedStyle(box).paddingRight);
  while(el.scrollWidth>avail()&&fs>10){fs-=.5;el.style.fontSize=fs+'px';}});
  const ps=$$('.person span');if(ps.length){const m=Math.min(...ps.map(s=>parseFloat(getComputedStyle(s).fontSize)));ps.forEach(s=>s.style.fontSize=m+'px');}}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',fit);
// carrinho (guardado neste browser)
const EMAIL='geral@laueditora.pt',CHECKOUT='https://lau-checkout.rafael-coelho-nascimento.workers.dev/';// endereço do Worker da Cloudflare (…workers.dev); vazio = encomenda por email
let cart=[];try{cart=JSON.parse(localStorage.getItem('lau-cart')||'[]')}catch(e){}
const eur=c=>(c/100).toFixed(2).replace('.',',').replace(',00','')+'€';
function saveCart(){try{localStorage.setItem('lau-cart',JSON.stringify(cart))}catch(e){}renderCart();}
function markAdded(){$$('[data-add-cart]').forEach(b=>{const sp=$('span',b);if(!sp)return;if(!b.dataset.txt)b.dataset.txt=sp.textContent;const on=cart.some(i=>i.slug===b.dataset.slug);b.classList.toggle('ok',on);sp.textContent=on?'adicionado ✓':b.dataset.txt;});}
function renderCart(){markAdded();const n=cart.reduce((s,i)=>s+i.q,0);$$('.cartbtn .cnt').forEach(c=>{c.hidden=!n;c.textContent=n;});
  $$('.cart').forEach(box=>{const l=$('.clist',box);
    l.innerHTML=cart.length?cart.map((i,k)=>`<div class="ci"><img src="${i.cover}" alt=""><div class="t">${i.title}<span>${eur(i.price)}</span></div><div class="q"><button data-q="${k}" data-d="-1" aria-label="menos">−</button>${i.q}<button data-q="${k}" data-d="1" aria-label="mais">+</button></div></div>`).join(''):'<p class="cempty">O carrinho está vazio.</p>';
    $('.ctot b',box).textContent=eur(cart.reduce((s,i)=>s+i.price*i.q,0));$('.cfoot',box).style.display=cart.length?'':'none';
    $$('[data-q]',l).forEach(b=>b.onclick=()=>{const i=cart[+b.dataset.q];i.q+=+b.dataset.d;if(i.q<1)cart.splice(+b.dataset.q,1);saveCart();});
    const body='Olá,\n\nGostaria de encomendar:\n'+cart.map(i=>`- ${i.q} × ${i.title} (${eur(i.price)})`).join('\n')+`\n\nTotal: ${eur(cart.reduce((s,i)=>s+i.price*i.q,0))} + portes\n\nNome:\nMorada de envio:\nNIF (opcional):\n\nObrigado.`;
    $('.cgo',box).href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Encomenda — LAU Edições')+'&body='+encodeURIComponent(body);});}
function setCart(on){document.body.classList.toggle('cart-open',on);document.documentElement.classList.toggle('cart-open',on);}
$$('[data-cart-empty]').forEach(b=>b.onclick=()=>{cart=[];saveCart();});
$$('[data-cart-open]').forEach(b=>b.onclick=()=>setCart(true));
$$('[data-cart-close],.scrim').forEach(b=>b.addEventListener('click',()=>setCart(false)));
$$('[data-add-cart]').forEach(b=>b.onclick=()=>{const d=b.dataset,i=cart.find(x=>x.slug===d.slug);
  if(i)i.q++;else cart.push({slug:d.slug,title:d.title,price:+d.price,cover:d.cover,q:1});saveCart();
  $$('.cartbtn').forEach(c=>{c.classList.remove('added');void c.offsetWidth;c.classList.add('added');});
  b.classList.remove('added');void b.offsetWidth;b.classList.add('added');});
$$('.cgo').forEach(a=>a.addEventListener('click',async e=>{if(!CHECKOUT||!cart.length)return;e.preventDefault();a.textContent='a abrir o pagamento…';
  try{const r=await fetch(CHECKOUT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({zona:($('.czona select')||{}).value||'pt',items:cart.map(i=>({slug:i.slug,q:i.q}))})});const d=await r.json();
    if(d.url){location.href=d.url;return;}throw new Error(d.error);}catch(err){a.textContent='finalizar encomenda';alert('Não foi possível abrir o pagamento. Tenta de novo ou escreve para '+EMAIL+'.');}}));
if(new URLSearchParams(location.search).has('carrinho'))setCart(true);
renderCart();
// computador: os botões fixos acompanham o espaço acima da coluna
const offUpd=()=>document.documentElement.style.setProperty('--off',Math.max(0,40-scrollY)+'px');addEventListener('scroll',offUpd,{passive:true});offUpd();
// cabeçalho: na página inicial aparece aos poucos no fim do vídeo
const hero=$('header.hero'),bar=$('.topbar');
if(hero&&bar){document.body.classList.add('has-hero');const upd=()=>{const end=hero.offsetHeight,y=scrollY,o=Math.max(0,Math.min(1,(y-(end-220))/180));
  bar.style.opacity=o;bar.style.pointerEvents=o>.5?'auto':'none';};addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();}
// rafaelaugusto.com: PT/EN mantém a secção aberta (#…)
$$('[data-lang]').forEach(a=>a.addEventListener('click',()=>{if(location.hash)a.href=a.href.split('#')[0]+location.hash;}));
// cartões giratórios: arrastar para a esquerda ou para a direita
$$('[data-ring]').forEach(ring=>{const cs=$$('.card',ring),n=cs.length,dots=ring.parentElement.querySelector('.rdots');let pos=0,x0=0,p0=0,moved=0,down=false,vx=0,lx=0,lt=0;
  if(dots){dots.innerHTML='<i></i>'.repeat(n);$$('i',dots).forEach((d,k)=>d.onclick=()=>go(k));}
  const wrap=d=>{d=((d%n)+n)%n;return d>n/2?d-n:d;};
  function draw(){const w=cs[0].offsetWidth;cs.forEach((c,i)=>{const d=wrap(i-pos),a=Math.abs(d);
    c.style.transform=`translateX(${d*w*.56}px) translateZ(${-a*w*.42}px) rotateY(${-d*40}deg)`;
    c.style.opacity=a>1.5?Math.max(0,1-(a-1.5)*2):1;c.style.zIndex=100-Math.round(a*10);c.style.filter=`brightness(${1-Math.min(a,1)*.35})`;
    c.setAttribute('aria-hidden',a>.5);c.tabIndex=a>.5?-1:0;});
    const k=((Math.round(pos)%n)+n)%n;if(dots)$$('i',dots).forEach((d,j)=>d.classList.toggle('on',j===k));}
  function go(k){ring.classList.add('anim');pos=Math.round(pos+wrap(k-pos));draw();}
  ring.addEventListener('pointerdown',e=>{if(e.button)return;down=true;moved=0;x0=lx=e.clientX;lt=e.timeStamp;vx=0;p0=pos;ring.classList.remove('anim');});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;if(Math.abs(dx)>6&&!moved){moved=1;ring.classList.add('drag');}
    if(moved){const dt=e.timeStamp-lt||16;vx=(e.clientX-lx)/dt;lx=e.clientX;lt=e.timeStamp;pos=p0-dx/(cs[0].offsetWidth*.62);draw();}});
  const up=()=>{if(!down)return;down=false;ring.classList.remove('drag');if(moved){ring.classList.add('anim');let k=Math.round(pos);if(k===p0&&Math.abs(vx)>.3)k=p0-Math.sign(vx);pos=k;draw();}};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  // toque: o cartão da frente abre; um cartão de lado vem para a frente
  cs.forEach((c,i)=>c.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopImmediatePropagation();moved=0;return;}
    if(Math.abs(wrap(i-pos))>.5){e.preventDefault();e.stopImmediatePropagation();go(i);}},true));
  ring.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(Math.round(pos)+1);else if(e.key==='ArrowLeft')go(Math.round(pos)-1);});
  ring.ondragstart=()=>false;
  // o menu «prática filosófica» traz o cartão para a frente
  $$('a[data-acc="practice"]').forEach(a=>a.addEventListener('click',()=>{const k=cs.findIndex(c=>c.classList.contains('c-pf'));if(k>=0)go(k);}));
  draw();addEventListener('resize',draw);});
// folha que abre do cartão (texto completo)
function sheet(el,on){if(!el)return;el.classList.toggle('on',on);document.documentElement.classList.toggle('sheet-open',on);
  try{if(on)history.replaceState(null,'','#'+el.id);else if(location.hash==='#'+el.id)history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
$$('[data-sheet]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();const s=document.getElementById(b.dataset.sheet);sheet(s,true);$('.sh-in',s).scrollTop=0;}));
$$('.sheet').forEach(s=>s.addEventListener('click',e=>{if(e.target===s||e.target.closest('[data-sheet-close]'))sheet(s,false);}));
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.sheet.on').forEach(s=>sheet(s,false));});
if(location.hash){const s=document.getElementById(location.hash.slice(1));if(s&&s.classList.contains('sheet'))sheet(s,true);}
// o PT/EN some ao descer (não tapa os títulos) e volta ao subir
{const l=$('.langs');if(l){let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<8)return;l.classList.toggle('away',y>y0&&y>120);y0=y;},{passive:true});}}
})();
