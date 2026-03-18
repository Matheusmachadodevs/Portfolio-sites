const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-menu");

// abrir / fechar
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// fechar ao clicar nos links
const links = document.querySelectorAll(".nav-menu a");

links.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

// fechar ao clicar fora
let clickTimeout;

document.addEventListener("click", (e) => {
  const isInsideMenu = nav.contains(e.target);
  const isToggle = menuToggle.contains(e.target);

  if (!isInsideMenu && !isToggle) {
    if(nav.classList.contains("active")){
      clearTimeout(clickTimeout);

      clickTimeout = setTimeout(() => {
        nav.classList.remove("active");
      }, 120);
    }
  }
});

// fechar ao scroll (com suavidade)
let scrollTimeout;

window.addEventListener("scroll", () => {
  if(nav.classList.contains("active")){
    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
      nav.classList.remove("active");
    }, 120);
  }
});