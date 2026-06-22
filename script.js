/* Bulgara v20260622143943 */
/* ---- gallery filter ---- */
document.querySelectorAll('.folk-filter').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.folk-filter').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    var f=b.dataset.f;
    document.querySelectorAll('.folk-gitem').forEach(function(it){
      it.classList.toggle('hide', f!=='all' && it.dataset.cat!==f);
    });
  });
});
/* ---- lightbox ---- */
var folkImgs=[], folkIdx=0;
function folkRefresh(){ folkImgs=[].slice.call(document.querySelectorAll('.folk-gitem:not(.hide)')); }
document.getElementById('folk-grid').addEventListener('click',function(e){
  var it=e.target.closest('.folk-gitem'); if(!it) return;
  folkRefresh(); folkIdx=folkImgs.indexOf(it); folkShow();
});
function folkShow(){
  var it=folkImgs[folkIdx]; if(!it) return;
  document.getElementById('folk-lb-img').src=it.querySelector('img').src;
  var c=it.querySelector('.cap'); document.getElementById('folk-lb-cap').textContent=c?c.textContent:'';
  document.getElementById('folk-lb').classList.add('open');
}
function folkNav(d){ folkIdx=(folkIdx+d+folkImgs.length)%folkImgs.length; folkShow(); }
function folkClose(){ document.getElementById('folk-lb').classList.remove('open'); }
document.getElementById('folk-lb').addEventListener('click',function(e){ if(e.target===this) folkClose(); });
document.addEventListener('keydown',function(e){
  if(!document.getElementById('folk-lb').classList.contains('open')) return;
  if(e.key==='Escape') folkClose(); if(e.key==='ArrowRight') folkNav(1); if(e.key==='ArrowLeft') folkNav(-1);
});
/* ---- calendar ---- */
var MONTHS=['януари','февруари','март','април','май','юни','юли','август','септември','октомври','ноември','декември'];
var DOW=['пн','вт','ср','чт','пт','сб','нд'];
/* Редактируй тук: ключ 'YYYY-M-D' (MиD без водеща нула), стойност 'free'|'booked' */
var AVAIL={
 '2026-6-27':'free','2026-6-28':'free','2026-6-21':'booked','2026-6-14':'booked',
 '2026-7-4':'free','2026-7-5':'free','2026-7-11':'booked','2026-7-12':'free','2026-7-18':'free','2026-7-19':'free','2026-7-25':'booked','2026-7-26':'free',
 '2026-8-1':'free','2026-8-2':'free','2026-8-8':'booked','2026-8-9':'free','2026-8-15':'free','2026-8-22':'free','2026-8-29':'booked'
};
function buildMonth(y,m){
  var today=new Date(); today.setHours(0,0,0,0);
  var first=new Date(y,m,1); var start=(first.getDay()+6)%7; var days=new Date(y,m+1,0).getDate();
  var h='<div class="folk-cal"><h4>'+MONTHS[m]+' '+y+'</h4><table><thead><tr>';
  DOW.forEach(d=>h+='<th>'+d+'</th>'); h+='</tr></thead><tbody><tr>';
  for(var i=0;i<start;i++) h+='<td><div class="folk-day empty"></div></td>';
  for(var d=1;d<=days;d++){
    var key=y+'-'+(m+1)+'-'+d; var st=AVAIL[key]; var dt=new Date(y,m,d);
    var cls='folk-day'; var attr='';
    if(dt<today){ cls+=' past'; }
    else if(st==='free'){ cls+=' free'; attr=' onclick="folkPick(\''+y+'-'+String(m+1).padStart(2,"0")+'-'+String(d).padStart(2,"0")+'\')"'; }
    else if(st==='booked'){ cls+=' booked'; }
    h+='<td><div class="'+cls+'"'+attr+'>'+d+'</div></td>';
    if((start+d)%7===0) h+='</tr><tr>';
  }
  h+='</tr></tbody></table></div>'; return h;
}
(function(){
  var wrap=document.getElementById('folk-cal-wrap'); var n=new Date(); var y=n.getFullYear(), m=n.getMonth();
  wrap.innerHTML=buildMonth(y,m)+buildMonth(m===11?y+1:y,(m+1)%12);
})();
function folkPick(iso){
  var f=document.getElementById('folk-date'); if(f) f.value=iso;
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
}
/* ---- form ---- */
function folkSubmit(e){
  e.preventDefault();
  document.getElementById('folk-form').style.display='none';
  document.getElementById('folk-success').classList.add('show');
  return false;
}
/* ---- scroll reveal / motion ---- */
(function(){
  function addCls(sel,cls,stagger){
    document.querySelectorAll(sel).forEach(function(el,i){
      el.classList.add('reveal'); if(cls) el.classList.add(cls);
      if(stagger) el.style.transitionDelay=((i%6)*0.09)+'s';
    });
  }
  addCls('.folk-hero-content','reveal-up');
  addCls('.folk-head','reveal-up');
  addCls('.folk-stat','reveal-up',true);
  addCls('.folk-about > div','reveal-left');
  addCls('.folk-about img','reveal-right');
  addCls('.folk-gitem','reveal-up',true);
  addCls('.folk-gloria','reveal-zoom');
  addCls('.folk-cal','reveal-up',true);
  addCls('.folk-form-side','reveal-left');
  addCls('.folk-form','reveal-right');
  var all=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ all.forEach(function(e){e.classList.add('in');}); return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting) en.target.classList.add('in');
      else en.target.classList.remove('in');
    });
  },{threshold:0.12, rootMargin:'0px 0px -8% 0px'});
  all.forEach(function(el){ io.observe(el); });
})();
/* ---- Услуги: голям тъпан (1с) → услуга, и така за всяка ---- */
(function(){
  var sec=document.getElementById('services');
  if(!sec) return;
  var items=[].slice.call(sec.querySelectorAll('.folk-srv-item'));
  if(!items.length) return;
  var running=false, t=[];
  function clear(){ t.forEach(clearTimeout); t=[]; }
  function play(){
    var step=1350;
    items.forEach(function(it,i){
      t.push(setTimeout(function(){ it.classList.remove('done'); it.classList.add('beating'); }, i*step));
      t.push(setTimeout(function(){ it.classList.remove('beating'); it.classList.add('done'); }, i*step+1000));
    });
  }
  function reset(){ clear(); items.forEach(function(it){ it.classList.remove('beating'); it.classList.remove('done'); }); }
  function start(){ if(running) return; running=true; reset(); play(); }
  function stop(){ running=false; reset(); }
  if(!('IntersectionObserver' in window)){ items.forEach(function(it){ it.classList.add('done'); }); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) start(); else stop(); }); },{threshold:0.2});
  io.observe(sec);
})();
/* ---- 3D tilt (само за устройства с мишка) ---- */
(function(){
  if(window.matchMedia && window.matchMedia('(hover:none)').matches) return;
  function tilt(el){
    el.addEventListener('mousemove',function(e){
      var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-0.5;
      var y=(e.clientY-r.top)/r.height-0.5;
      el.style.transition='transform .08s linear';
      el.style.transform='perspective(800px) rotateX('+(-y*9)+'deg) rotateY('+(x*11)+'deg) translateY(-6px)';
    });
    el.addEventListener('mouseleave',function(){
      el.style.transition='transform .5s cubic-bezier(.22,.61,.36,1)';
      el.style.transform='';
    });
  }
  document.querySelectorAll('.folk-gitem').forEach(tilt);
})();
