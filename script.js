const menuOpenButton = document.querySelector("#menu-open-buton");
const menuCloseButton = document.querySelector("#menu-close-buton");

menuOpenButton.addEventListener("Click", () => {
    // Toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});

// Close menu when close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());


// Initialize Swiper 
const swiper = new Swiper('.swiper-wrapper', {
  // Optional parameters
  loop: true,
  grabCursor:true,
  spaceBetween:25,
 
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Resopnsive breakpoints
  breakpoints :{
    0:{
        slidesPerView:1
    },
    768: {
        slidesPerView:2
    },
    1024: {
        slidesPerView:3
    }
  }
});
