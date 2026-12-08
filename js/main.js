// ===== 용돈별 쇼핑 탭 =====
// 누른 버튼과 같은 순서(index)의 상품 목록만 보이게 한다.
const tabButtons = document.querySelectorAll('.tab-btn');
const productLists = document.querySelectorAll('.product-list');

tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    productLists.forEach((list) => list.classList.remove('active'));

    button.classList.add('active');
    productLists[index].classList.add('active');
  });
});

// ===== 히어로 슬라이드 (Swiper) =====
const heroSwiper = new Swiper('.hero', {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// ===== 스크롤 등장 애니메이션 (AOS) =====
AOS.init({
  duration: 800,
  once: true,
});
