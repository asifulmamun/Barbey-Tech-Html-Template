// import Swiper JS
// import Swiper from 'swiper';
import Swiper from 'swiper/bundle';
// import 'swiper/css';
import 'swiper/css/bundle';

// Initialize Swiper
const swiper = new Swiper('.swiper', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  // navigation: {
  //   nextEl: '.swiper-button-next',
  //   prevEl: '.swiper-button-prev',
  // },
  // scrollbar: {
  //   el: '.swiper-scrollbar',
  //   draggable: true,
  // },
  slidesPerView: 1,
  spaceBetween: 20
});