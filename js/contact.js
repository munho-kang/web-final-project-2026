// ===== 문의 폼 입력 검사 =====
const form = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const typeSelect = document.querySelector('#type');
const messageInput = document.querySelector('#message');

// 접수 완료 모달
const modal = document.querySelector('.modal');
const modalDesc = document.querySelector('.modal-desc');
const modalClose = document.querySelector('.modal-close');

// ===== 희망 수령일 달력 (Flatpickr) =====
// 입력칸을 누르면 한국어 달력이 뜨고, 오늘 이전 날짜는 고를 수 없다.
const datePicker = flatpickr('#date', {
  locale: 'ko',
  dateFormat: 'Y-m-d',
  minDate: 'today',
  disableMobile: true, // 휴대폰에서도 기본 달력 대신 Flatpickr 달력을 쓴다.
});

// 글자@글자.글자 모양인지 확인하는 이메일 형식 규칙
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 칸 아래에 에러 메시지를 쓰고, 에러가 있으면 invalid 클래스로 테두리를 빨갛게 한다.
// message가 빈 글자('')면 통과라는 뜻이라 메시지와 빨간 테두리를 지운다.
function showError(input, message) {
  document.querySelector('#' + input.id + '-error').textContent = message;

  if (message === '') {
    input.classList.remove('invalid');
  } else {
    input.classList.add('invalid');
  }
}

form.addEventListener('submit', function (event) {
  event.preventDefault(); // 실제로 전송(새로고침)되지 않게 막는다.

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  showError(nameInput, name === '' ? '이름을 입력해 주세요.' : '');

  if (email === '') {
    showError(emailInput, '이메일을 입력해 주세요.');
  } else if (!emailPattern.test(email)) {
    showError(emailInput, '이메일 형식이 맞지 않아요. 예) student@example.com');
  } else {
    showError(emailInput, '');
  }

  showError(typeSelect, typeSelect.value === '' ? '문의 유형을 골라 주세요.' : '');
  showError(messageInput, messageInput.value.trim() === '' ? '문의 내용을 입력해 주세요.' : '');

  // 에러가 남은 칸이 있으면 그 칸으로 커서를 옮기고 멈춘다.
  const firstInvalid = form.querySelector('.invalid');
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // 모두 통과하면 접수 완료 모달을 연다.
  modalDesc.textContent = name + '님, 문의가 잘 접수됐어요. 답변은 ' + email + '로 보내 드릴게요.';
  modal.classList.add('open');
  modalClose.focus();
});

// ===== 접수 완료 모달 닫기 =====
// 모달을 닫으면서 폼도 빈칸으로 되돌린다.
function closeModal() {
  modal.classList.remove('open');
  form.reset();
  datePicker.clear(); // 달력에 남은 선택 날짜도 지운다.
}

modalClose.addEventListener('click', closeModal);

// 모달 바깥(어두운 배경)을 눌러도 닫는다.
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});
