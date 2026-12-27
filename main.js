const btn=document.querySelector('[data-menu-toggle]');
const menu=document.querySelector('[data-mobile-menu]');
btn.addEventListener('click',()=>{
  const open=menu.hidden;
  menu.hidden=!open;
  btn.setAttribute('aria-expanded',String(open));
  btn.innerHTML=open?'<i class="bi bi-x-lg"></i>':'<i class="bi bi-list"></i>';
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu.hidden=true;btn.setAttribute('aria-expanded','false');
  btn.innerHTML='<i class="bi bi-list"></i>';
}));
const tabs=document.querySelectorAll('[data-tab]');
tabs.forEach(t=>t.addEventListener('click',()=>{
  tabs.forEach(x=>x.setAttribute('aria-selected',String(x===t)));
  document.querySelectorAll('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==t.dataset.tab;});
}));
const links=document.querySelectorAll('.main-nav a');
const obs=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){
    links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));
  }});
},{rootMargin:'-40% 0px -55% 0px'});
['menu','favourites','dine-in','order','find-us'].forEach(id=>{
  const el=document.getElementById(id); if(el) obs.observe(el);
});
