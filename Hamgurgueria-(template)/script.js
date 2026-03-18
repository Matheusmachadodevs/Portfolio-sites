


const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const links = document.querySelectorAll('nav a');

// abrir/fechar menu
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// fechar ao clicar em link
links.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// fechar ao scrollar
window.addEventListener('scroll', () => {
  if(nav.classList.contains('active')){
    nav.classList.remove('active');
  }
});


// fecha ao clicar no site 

document.addEventListener('click', (e) => {
  const isClickInsideNav = nav.contains(e.target);
  const isClickMenu = menuToggle.contains(e.target);

  if (!isClickInsideNav && !isClickMenu) {
    nav.classList.remove('active');
  }
});