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

// ===== 모바일 햄버거 메뉴 =====
// ☰ 버튼을 누르면 메뉴(.gnb)에 open 클래스를 붙였다 뗐다 한다.
const menuButton = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

menuButton.addEventListener('click', () => {
  const isOpen = gnb.classList.toggle('open');
  menuButton.textContent = isOpen ? '✕' : '☰';
  menuButton.setAttribute('aria-expanded', isOpen);
});

// 메뉴 항목을 누르면 메뉴를 다시 닫는다.
document.querySelectorAll('.gnb-list a').forEach((link) => {
  link.addEventListener('click', () => {
    gnb.classList.remove('open');
    menuButton.textContent = '☰';
    menuButton.setAttribute('aria-expanded', false);
  });
});

// ===== 다크모드 =====
// 🌙 버튼을 누르면 body에 dark 클래스를 붙였다 뗐다 한다.
// CSS의 body.dark 가 색상 변수 값을 바꿔서 페이지 전체 색이 바뀐다.
const darkButton = document.querySelector('.dark-toggle');

function toggleDarkMode() {
  const isDark = document.body.classList.toggle('dark');
  darkButton.textContent = isDark ? '☀️' : '🌙';
}

darkButton.addEventListener('click', toggleDarkMode);
