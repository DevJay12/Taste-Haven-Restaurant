window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  if(window.scrollY>60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

const toggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');

toggle.addEventListener('click',()=>{
  navLinks.classList.toggle('open');
});