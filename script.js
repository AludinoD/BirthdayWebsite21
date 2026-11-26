document.addEventListener('DOMContentLoaded', () => {
  const SECRET_CODE = '1130';
  let enteredCode = '';

  // DOM Elements
  const lockCard = document.getElementById('lockCard');
  const unlockedView = document.getElementById('unlockedView');
  const pinDisplay = document.getElementById('pinDisplay');
  const pinSlots = document.querySelectorAll('.pin-slot');
  const feedbackMsg = document.getElementById('feedbackMsg');
  const numButtons = document.querySelectorAll('.key-btn[data-num]');
  const clearBtn = document.getElementById('clearBtn');
  const backspaceBtn = document.getElementById('backspaceBtn');
  const submitBtn = document.getElementById('submitBtn');
  const lockAgainBtn = document.getElementById('lockAgainBtn');

  // Update visual PIN slots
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

  // Append a digit (max 4)
  function appendDigit(digit) {
    if (enteredCode.length >= SECRET_CODE.length) return;
    feedbackMsg.textContent = '';
    enteredCode += digit;
    renderPin();
  }

  // Remove last digit
  function removeLastDigit() {
    if (enteredCode.length === 0) return;
    feedbackMsg.textContent = '';
    enteredCode = enteredCode.slice(0, -1);
    renderPin();
  }

  // Clear entire input
  function clearCode() {
    enteredCode = '';
    feedbackMsg.textContent = '';
    renderPin();
  }

  // Validate passcode on Enter Password button click
  function checkPassword() {
    if (enteredCode.length < SECRET_CODE.length) {
      triggerError('Please enter all 4 digits');
      return;
    }

    if (enteredCode === SECRET_CODE) {
      unlockPage();
    } else {
      triggerError('Not quite right — try your birthday!');
      setTimeout(() => {
        enteredCode = '';
        renderPin();
      }, 450);
    }
  }

  // Trigger shake feedback
  function triggerError(message) {
    feedbackMsg.textContent = message;
    pinDisplay.classList.remove('shake');
    void pinDisplay.offsetWidth; // Force reflow to restart animation
    pinDisplay.classList.add('shake');
  }

  // Transition to the next page
  function unlockPage() {
    feedbackMsg.textContent = '';
    lockCard.classList.add('hidden');
    unlockedView.classList.remove('hidden');
  }

  // Return to lock screen (helpful while building/testing)
  function lockPage() {
    enteredCode = '';
    renderPin();
    unlockedView.classList.add('hidden');
    lockCard.classList.remove('hidden');
  }

  // On-screen keypad listeners
  numButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appendDigit(btn.dataset.num);
    });
  });

  backspaceBtn.addEventListener('click', removeLastDigit);
  clearBtn.addEventListener('click', clearCode);
  submitBtn.addEventListener('click', checkPassword);
  lockAgainBtn.addEventListener('click', lockPage);

  // Physical keyboard support (Numbers, Backspace, Escape, Enter)
  document.addEventListener('keydown', (e) => {
    if (lockCard.classList.contains('hidden')) return;

    if (e.key >= '0' && e.key <= '9') {
      appendDigit(e.key);
      highlightKey(e.key);
    } else if (e.key === 'Backspace') {
      removeLastDigit();
    } else if (e.key === 'Escape') {
      clearCode();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      checkPassword();
    }
  });

  // Visual press state when typing via keyboard
  function highlightKey(num) {
    const targetBtn = document.querySelector(`.key-btn[data-num="${num}"]`);
    if (!targetBtn) return;
    targetBtn.classList.add('pressed');
    setTimeout(() => targetBtn.classList.remove('pressed'), 130);
  }

  // Initialize first active slot
  renderPin();
});