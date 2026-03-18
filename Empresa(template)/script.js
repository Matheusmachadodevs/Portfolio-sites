const counters = document.querySelectorAll(".contador");

counters.forEach(counter => {

const updateCount = () => {

const target = +counter.getAttribute("data-target");
const count = +counter.innerText;

const increment = target / 100;

if(count < target){
counter.innerText = Math.ceil(count + increment);
setTimeout(updateCount,20);
}else{
counter.innerText = target;
}

};

updateCount();

});


const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
nav.classList.toggle("active");
menuToggle.classList.toggle("active");
});


const menuLinks = document.querySelectorAll(".nav-menu a");

menuLinks.forEach(link => {
link.addEventListener("click", () => {
nav.classList.remove("active");
menuToggle.classList.remove("active");
});
});


let scrollTimeout;

window.addEventListener("scroll", () => {
  if(nav.classList.contains("active")){
    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
      nav.classList.remove("active");
      menuToggle.classList.remove("active");
    }, 90);
  }
});


let clickTimeout;

document.addEventListener("click", (e) => {
  const isClickInsideMenu = nav.contains(e.target);
  const isClickToggle = menuToggle.contains(e.target);

  if (!isClickInsideMenu && !isClickToggle) {
    if(nav.classList.contains("active")){
      clearTimeout(clickTimeout);

      clickTimeout = setTimeout(() => {
        nav.classList.remove("active");
        menuToggle.classList.remove("active");
      }, 100);
    }
  }
});


