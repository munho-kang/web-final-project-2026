// 메인·문의하기 두 페이지가 함께 쓰는 헤더 기능

// ===== 모바일 햄버거 메뉴 =====
// ☰ 버튼을 누르면 메뉴(.gnb)에 open 클래스를 붙였다 뗐다 한다.
const menuButton = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

menuButton.addEventListener('click', function () {
  const isOpen = gnb.classList.toggle('open');
  menuButton.textContent = isOpen ? '✕' : '☰';
  menuButton.setAttribute('aria-expanded', isOpen);
});

// 메뉴 항목을 누르면 메뉴를 다시 닫는다.
document.querySelectorAll('.gnb-list a').forEach(function (link) {
  link.addEventListener('click', function () {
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
