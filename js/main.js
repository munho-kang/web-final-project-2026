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
