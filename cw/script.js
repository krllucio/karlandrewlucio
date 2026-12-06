const links=document.getElementById('links');
document.getElementById('burger').addEventListener('click',()=>links.classList.toggle('open'));
links.addEventListener('click',e=>{if(e.target.tagName==='A')links.classList.remove('open')});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
 const end=+e.target.dataset.count;let n=0;const t=setInterval(()=>{n+=Math.ceil(end/40);if(n>=end){n=end;clearInterval(t)}e.target.textContent=n},35)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>co.observe(el));
