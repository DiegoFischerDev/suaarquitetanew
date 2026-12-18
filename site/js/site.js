/* Sua Arquiteta – scripts do site */
(function(){
var C=window.SA_CONFIG||{};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

/* menu */
var bg=$('.burger'),dr=$('.drawer');
if(bg&&dr){bg.addEventListener('click',function(){var o=bg.getAttribute('aria-expanded')==='true';bg.setAttribute('aria-expanded',String(!o));dr.classList.toggle('open',!o);document.body.style.overflow=o?'':'hidden'});
 $$('a',dr).forEach(function(a){a.addEventListener('click',function(){bg.setAttribute('aria-expanded','false');dr.classList.remove('open');document.body.style.overflow=''})});}
$$('.dd>button').forEach(function(b){b.addEventListener('click',function(){var d=b.parentNode,o=d.classList.toggle('open');b.setAttribute('aria-expanded',String(o));$$('.dd').forEach(function(x){if(x!==d){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')}})})});
document.addEventListener('click',function(e){if(!e.target.closest('.dd'))$$('.dd.open').forEach(function(d){d.classList.remove('open');$('button',d).setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){$$('.dd.open').forEach(function(d){d.classList.remove('open')});if(dr&&dr.classList.contains('open'))bg.click()}});

/* animação de entrada */
var rv=$$('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});rv.forEach(function(el){io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});

/* botão do WhatsApp some perto do rodapé e das chamadas finais, para não cobrir conteúdo */
var wa=$('.wa');
if(wa&&'IntersectionObserver' in window){var vis=new Set();var wo=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):vis.delete(e.target)});wa.classList.toggle('hide',vis.size>0)},{threshold:0});$$('footer.site,.cta,form.quote-form').forEach(function(el){wo.observe(el)})}

/* consentimento (LGPD) e Google Analytics 4 / Google Ads */
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
var hasTags=!!(C.ga4Id||C.adsId);
function loadTags(){if(!hasTags||window.__saTags)return;window.__saTags=1;
 gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});
 var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+(C.ga4Id||C.adsId);document.head.appendChild(s);
 gtag('js',new Date());if(C.ga4Id)gtag('config',C.ga4Id);if(C.adsId)gtag('config',C.adsId);}
var cb=$('.consent');
if(hasTags&&cb){var ch=store('sa_consent');if(ch==='yes')loadTags();else if(ch!=='no')cb.classList.add('on');
 $$('[data-consent]',cb).forEach(function(b){b.addEventListener('click',function(){var y=b.getAttribute('data-consent')==='yes';store('sa_consent',y?'yes':'no');cb.classList.remove('on');if(y)loadTags()})});}
$$('[data-open-consent]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();if(cb&&hasTags)cb.classList.add('on');else alertBox(a)})});
function alertBox(a){a.textContent=a.getAttribute('data-none')||a.textContent}
function track(ev,conv){gtag('event',ev);if(C.adsId&&conv)gtag('event','conversion',{send_to:C.adsId+'/'+conv})}
$$('[data-ev=whatsapp]').forEach(function(a){a.addEventListener('click',function(){track('contact_whatsapp',C.adsConvWhatsapp)})});

/* links que dependem de configuração (avaliações do Google) */
$$('[data-cfg]').forEach(function(el){var v=C[el.getAttribute('data-cfg')];if(v){if(el.tagName==='A')el.href=v;var w=el.closest('[data-cfg-wrap]');(w||el).hidden=false}});

/* filtros do portfólio */
var pg=$('.pgrid');
if(pg){var cards=$$('.pcard',pg),st={cat:'*',st:'*'},cnt=$('.count[data-tpl]');
 function apply(){var n=0;cards.forEach(function(c){var ok=(st.cat==='*'||c.dataset.cat===st.cat)&&(st.st==='*'||c.dataset.st===st.st);c.hidden=!ok;if(ok)n++});if(cnt)cnt.textContent=cnt.dataset.tpl.replace('{n}',n)}
 $$('.filters').forEach(function(f){var key=f.dataset.key;$$('button',f).forEach(function(b){b.addEventListener('click',function(){$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});st[key]=b.dataset.v;apply();if(history.replaceState&&key==='cat'){try{history.replaceState(null,'',b.dataset.v==='*'?location.pathname:'#'+b.dataset.h)}catch(e){}}})})});
 var h=decodeURIComponent(location.hash.slice(1));if(h){var b=$('.filters[data-key=cat] button[data-h="'+h+'"]');if(b)b.click()}
 apply();}

/* ampliação das imagens (lightbox) */
var lb=$('dialog.lb');
if(lb){var items=$$('[data-lb]'),cur=0,im=$('img',lb),cp=$('.lb-cap',lb);
 function show(i){cur=(i+items.length)%items.length;var t=items[cur];im.src=t.getAttribute('data-lb');im.alt=t.getAttribute('data-alt')||'';cp.textContent=t.getAttribute('data-cap')||''}
 items.forEach(function(t,i){t.addEventListener('click',function(e){e.preventDefault();show(i);if(lb.showModal)lb.showModal();else lb.setAttribute('open','')})});
 $('.x',lb).addEventListener('click',function(){lb.close()});$('.pv',lb).addEventListener('click',function(){show(cur-1)});$('.nx',lb).addEventListener('click',function(){show(cur+1)});
 lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-in'))lb.close()});
 var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});}

/* formulário de orçamento → WhatsApp */
var f=$('form.quote-form');
if(f){var L=f.dataset.lang==='en';
 f.addEventListener('submit',function(e){e.preventDefault();var er=$('.err',f);er.textContent='';
  var v=function(n){var x=f.elements[n];return x?String(x.value||'').trim():''};
  var miss=[];['nome','cidade','servico','descricao'].forEach(function(n){if(!v(n)){miss.push(n);f.elements[n].setAttribute('aria-invalid','true')}else f.elements[n].removeAttribute('aria-invalid')});
  if(miss.length){er.textContent=L?'Please fill in the required fields.':'Preencha os campos obrigatórios.';f.elements[miss[0]].focus();return}
  if(!f.elements.lgpd.checked){er.textContent=L?'Please agree to the use of your data to reply to this request.':'Autorize o uso dos dados para responder ao pedido.';f.elements.lgpd.focus();return}
  var lines=L?['Hello, Agni! I would like a quote.','','*Name:* '+v('nome'),'*City / country:* '+v('cidade'),'*Service:* '+v('servico')]:['Olá, Agni! Gostaria de um orçamento.','','*Nome:* '+v('nome'),'*Cidade/UF:* '+v('cidade'),'*Serviço:* '+v('servico')];
  if(v('area'))lines.push((L?'*Approx. area:* ':'*Área aproximada:* ')+v('area')+' m²');
  if(v('prazo'))lines.push((L?'*Desired timeline:* ':'*Prazo desejado:* ')+v('prazo'));
  lines.push((L?'*Description:* ':'*Necessidade:* ')+v('descricao'),'',L?'(Sent from the website)':'(Enviado pelo site)');
  var msg=lines.join('\n'),url='https://wa.me/'+(C.whatsapp||'5581996686852')+'?text='+encodeURIComponent(msg);
  var out=$('.out',f.parentNode);$('pre',out).textContent=msg;$('a.go',out).href=url;out.classList.add('on');
  track('generate_lead',C.adsConvForm);
  try{var w=window.open(url,'_blank','noopener');if(!w)throw 0}catch(x){}
  out.scrollIntoView({behavior:'smooth',block:'center'});});
 var cp=$('.copy',f.parentNode);if(cp)cp.addEventListener('click',function(){var t=$('pre',f.parentNode).textContent;try{navigator.clipboard.writeText(t).then(function(){cp.textContent=L?'Copied':'Copiado'})}catch(e){}});}
})();
