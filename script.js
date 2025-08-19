const pages = Array.from(document.querySelectorAll('section.page'));
const links = Array.from(document.querySelectorAll('[data-link]'));

function show(hash){
  const id = (hash || location.hash || '#home').replace('#','');
  pages.forEach(p=>p.classList.toggle('active', p.id===id));
  links.forEach(a=>a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
  if(!pages.find(p=>p.id===id)) go('#home');
}

function go(hash){
  history.pushState({}, '', hash);
  show(hash);
  window.scrollTo({top:0, behavior:'smooth'});
}

window.addEventListener('hashchange', ()=>show());
window.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
  show();
});
