(function () {
  const phoneWrapper = document.getElementById('phoneWrapper');
  const phoneInput = document.getElementById('phoneInput');
  const pinBoxes = Array.from(document.querySelectorAll('.pin-box'));
  const statusMessage = document.getElementById('statusMessage');
  const clearBtn = document.getElementById('clearBtn');

  // Focus phone input when anywhere on the wrapper is tapped
  phoneWrapper.addEventListener('click', () => {
    phoneInput.focus();
  });

  phoneInput.addEventListener('focus', () => {
    phoneWrapper.classList.add('focused');
  });

  phoneInput.addEventListener('blur', () => {
    phoneWrapper.classList.remove('focused');
  });

  // Enforce digits only on phone number input
  phoneInput.addEventListener('input', (e) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 9);
    e.target.value = cleaned;
    phoneWrapper.classList.remove('error');
    updateClearVisibility();
    clearStatus();
  });

  function getPinValue() {
    return pinBoxes.map(box => box.value).join('');
  }

  function clearStatus() {
    statusMessage.textContent = '';
    statusMessage.classList.remove('success');
    pinBoxes.forEach(b => b.classList.remove('error'));
  }

  function updateClearVisibility() {
    const hasInput = phoneInput.value.length > 0 || getPinValue().length > 0;
    clearBtn.classList.toggle('visible', hasInput);
  }

  function resetForm() {
    phoneInput.value = '';
    pinBoxes.forEach(box => {
      box.value = '';
      box.classList.remove('error');
    });
    phoneWrapper.classList.remove('error');
    clearStatus();
    updateClearVisibility();
    phoneInput.focus();
  }

  clearBtn.addEventListener('click', resetForm);

  function validateAndAttemptLogin() {
    const phone = phoneInput.value.trim();
    const pin = getPinValue();

    clearStatus();

    if (phone.length < 9) {
      phoneWrapper.classList.add('error');
      statusMessage.textContent = 'Please enter a valid 9-digit Zimbabwe mobile number.';
      phoneInput.focus();
      return false;
    }

    if (pin.length < 4) {
      pinBoxes.forEach(box => {
        if (!box.value) box.classList.add('error');
      });
      statusMessage.textContent = 'Please enter all 4 digits of your PIN.';
      return false;
    }

    // All 4 digits entered and valid phone number present — ready for submission
    statusMessage.classList.add('success');
    statusMessage.textContent = 'Ready to authenticate +263 ' + phone;
    return true;
  }

  pinBoxes.forEach((box, index) => {
    // Prevent non-numeric keystrokes
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        if (box.value === '' && index > 0) {
          e.preventDefault();
          pinBoxes[index - 1].value = '';
          pinBoxes[index - 1].focus();
          updateClearVisibility();
        }
        clearStatus();
        return;
      }

      if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault();
        pinBoxes[index - 1].focus();
        return;
      }

      if (e.key === 'ArrowRight' && index < pinBoxes.length - 1) {
        e.preventDefault();
        pinBoxes[index + 1].focus();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        validateAndAttemptLogin();
        return;
      }

      // Allow control/navigation keys
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length > 1) {
        return;
      }

      // Block anything other than 0-9
      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
      }
    });

    // Handle input & auto-advance (including Android virtual keyboards)
    box.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '');

      if (digits.length === 0) {
        e.target.value = '';
        updateClearVisibility();
        return;
      }

      // Handle multi-digit autofill or paste into a single input
      if (digits.length > 1) {
        for (let i = 0; i < pinBoxes.length; i++) {
          pinBoxes[i].value = digits[i] || '';
        }
        const nextEmpty = pinBoxes.findIndex(b => b.value === '');
        if (nextEmpty !== -1) {
          pinBoxes[nextEmpty].focus();
        } else {
          pinBoxes[pinBoxes.length - 1].focus();
          validateAndAttemptLogin();
        }
        updateClearVisibility();
        return;
      }

      e.target.value = digits.charAt(0);
      clearStatus();
      updateClearVisibility();

      if (index < pinBoxes.length - 1) {
        pinBoxes[index + 1].focus();
      } else {
        // Do not submit before all 4 digits are entered; validate once 4th digit is filled
        validateAndAttemptLogin();
      }
    });

    // Handle pasting a 4-digit PIN into any box
    box.addEventListener('paste', (e) => {
      e.preventDefault();
      const pastedText = (e.clipboardData || window.clipboardData).getData('text');
      const digits = pastedText.replace(/\D/g, '').slice(0, 4);

      if (!digits) return;

      pinBoxes.forEach((b, i) => {
        b.value = digits[i] || '';
      });

      clearStatus();
      updateClearVisibility();

      if (digits.length < 4) {
        pinBoxes[digits.length].focus();
      } else {
        pinBoxes[3].focus();
        validateAndAttemptLogin();
      }
    });

    // Select existing digit on focus for easy replacement
    box.addEventListener('focus', () => {
      box.select();
    });
  });

  // Bottom buttons & footer interactions
  document.getElementById('registerBtn').addEventListener('click', () => {
    statusMessage.classList.add('success');
    statusMessage.textContent = 'Navigating to SmartCash Wallet Registration...';
  });

  document.getElementById('supportBtn').addEventListener('click', () => {
    statusMessage.classList.add('success');
    statusMessage.textContent = 'Opening Help & Support...';
  });

  document.getElementById('termsLink').addEventListener('click', (e) => {
    e.preventDefault();
    statusMessage.classList.add('success');
    statusMessage.textContent = 'Opening Terms and Conditions...';
  });
})();
