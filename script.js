const header=document.querySelector('.site-header'),button=document.querySelector('.menu-button'),nav=document.querySelector('#nav');
const sync=()=>header.classList.toggle('scrolled',scrollY>24);sync();addEventListener('scroll',sync,{passive:true});
button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));
document.querySelector('#year').textContent=new Date().getFullYear();
