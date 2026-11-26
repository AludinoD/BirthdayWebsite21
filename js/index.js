document.addEventListener('DOMContentLoaded', () => {
  const SECRET_CODE = '1130';
  const UNLOCK_KEY = 'bday_21_unlocked';
  let enteredCode = '';
  let isTransitioning = false;

  // DOM Elements
  const lockCard = document.getElementById('lockCard');
  const hubView = document.getElementById('hubView');
  const pinDisplay = document.getElementById('pinDisplay');
  const pinSlots = document.querySelectorAll('.pin-slot');
  const feedbackMsg = document.getElementById('feedbackMsg');
  const numButtons = document.querySelectorAll('.key-btn[data-num]');
  const clearBtn = document.getElementById('clearBtn');
  const backspaceBtn = document.getElementById('backspaceBtn');
  const submitBtn = document.getElementById('submitBtn');
  const lockAgainBtn = document.getElementById('lockAgainBtn');
  const hubToast = document.getElementById('hubToast');
  const soonButtons = document.querySelectorAll('[data-soon]');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  // If returning from Message page during the same session, keep unlocked
  if (sessionStorage.getItem(UNLOCK_KEY) === 'true') {
    lockCard.classList.add('hidden');
    lockCard.classList.remove('is-active');
    hubView.classList.remove('hidden');
    hubView.classList.add('is-entering', 'is-active');
  }

  // Smooth Section Transition Controller
  function navigateToView(fromSection, toSection) {
    if (isTransitioning || !fromSection || !toSection) return;
    isTransitioning = true;

    fromSection.classList.remove('is-active', 'is-entering');
    fromSection.classList.add('is-leaving');

    setTimeout(() => {
      fromSection.classList.add('hidden');
      fromSection.classList.remove('is-leaving');

      toSection.classList.remove('hidden');
      void toSection.offsetWidth;
      toSection.classList.add('is-entering', 'is-active');

      setTimeout(() => {
        toSection.classList.remove('is-entering');
        isTransitioning = false;
      }, 550);
    }, 340);
  }

  // Render 4 PIN Slots
  function renderPin() {
    pinSlots.forEach((slot, index) => {
      const digit = enteredCode[index];
      slot.classList.remove('active', 'filled');

      if (digit !== undefined) {
        slot.textContent = digit;
        slot.classList.add('filled');
      } else {
        slot.textContent = '';
        if (index === enteredCode.length) {
          slot.classList.add('active');
        }
      }
    });
  }

  function appendDigit(digit) {
    if (isTransitioning || enteredCode.length >= SECRET_CODE.length) return;
    feedbackMsg.textContent = '';
    enteredCode += digit;
    renderPin();
  }

  function removeLastDigit() {
    if (isTransitioning || enteredCode.length === 0) return;
    feedbackMsg.textContent = '';
    enteredCode = enteredCode.slice(0, -1);
    renderPin();
  }

  function clearCode() {
    if (isTransitioning) return;
    enteredCode = '';
    feedbackMsg.textContent = '';
    renderPin();
  }

  function checkPassword() {
    if (isTransitioning) return;

    if (enteredCode.length < SECRET_CODE.length) {
      triggerError('Please enter all 4 digits');
      return;
    }

    if (enteredCode === SECRET_CODE) {
      feedbackMsg.textContent = '';
      sessionStorage.setItem(UNLOCK_KEY, 'true');
      navigateToView(lockCard, hubView);
    } else {
      triggerError('Not quite right — try your birthday!');
      setTimeout(() => {
        enteredCode = '';
        renderPin();
      }, 450);
    }
  }

  function triggerError(message) {
    feedbackMsg.textContent = message;
    pinDisplay.classList.remove('shake');
    void pinDisplay.offsetWidth;
    pinDisplay.classList.add('shake');
  }

  function lockScreen() {
    sessionStorage.removeItem(UNLOCK_KEY);
    enteredCode = '';
    hubToast.textContent = '';
    renderPin();
    navigateToView(hubView, lockCard);
  }

  // Keypad Events
  numButtons.forEach((btn) => {
    btn.addEventListener('click', () => appendDigit(btn.dataset.num));
  });

  backspaceBtn.addEventListener('click', removeLastDigit);
  clearBtn.addEventListener('click', clearCode);
  submitBtn.addEventListener('click', checkPassword);
  lockAgainBtn.addEventListener('click', lockScreen);

  // Placeholder feedback for Flowers & Gallery until we build them next
  soonButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      hubToast.textContent = `${btn.dataset.soon} page is up next — start with Message!`;
    });
  });

  // Smooth Page Transition when opening Message page
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetUrl = link.getAttribute('href');
      document.body.classList.add('page-exiting');
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 300);
    });
  });

  // Keyboard Support
  document.addEventListener('keydown', (e) => {
    if (lockCard.classList.contains('hidden') || isTransitioning) return;

    if (e.key >= '0' && e.key <= '9') {
      appendDigit(e.key);
      const targetBtn = document.querySelector(`.key-btn[data-num="${e.key}"]`);
      if (targetBtn) {
        targetBtn.classList.add('pressed');
        setTimeout(() => targetBtn.classList.remove('pressed'), 140);
      }
    } else if (e.key === 'Backspace') {
      removeLastDigit();
    } else if (e.key === 'Escape') {
      clearCode();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      checkPassword();
    }
  });

  renderPin();
});