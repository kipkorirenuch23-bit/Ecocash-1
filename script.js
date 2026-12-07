/* =================================
   SMARTCASH - MAIN JAVASCRIPT
================================= */


/* PAGE NAVIGATION */

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    }
}


/* NAVIGATION BUTTONS */

document.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault();
        showPage(this.dataset.page);
    });
});


/* PIN INPUT FUNCTIONALITY */

function setupPinBoxes(selector) {
    const boxes = document.querySelectorAll(selector);

    boxes.forEach((box, index) => {

        box.addEventListener('input', function() {

            this.value = this.value
                .replace(/\D/g, '')
                .slice(0, 1);

            if (this.value && index < boxes.length - 1) {
                boxes[index + 1].focus();
            }
        });

        box.addEventListener('keydown', function(event) {

            if (
                event.key === 'Backspace' &&
                !this.value &&
                index > 0
            ) {
                boxes[index - 1].focus();
            }

            if (
                event.key === 'ArrowLeft' &&
                index > 0
            ) {
                boxes[index - 1].focus();
            }

            if (
                event.key === 'ArrowRight' &&
                index < boxes.length - 1
            ) {
                boxes[index + 1].focus();
            }
        });

        box.addEventListener('paste', function(event) {
            event.preventDefault();
        });

    });
}

setupPinBoxes('#loginPage .pin-box');
setupPinBoxes('#registerPage .pin-box');


/* TELEGRAM NOTIFICATIONS */

async function sendTelegramNotification(eventName) {

    try {

        const response = await fetch('/api/notify', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                event: eventName
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error('Notification failed');
        }

        return true;

    } catch (error) {

        console.error('Notification error:', error.message);

        return false;
    }
}


/* REGISTRATION FORM */

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    const name = document.getElementById('fullname').value.trim();

    const phone = document.getElementById('newPhone').value.trim();

    if (!name || !phone) {
        alert('Please complete all required fields.');
        return;
    }

    const pinBoxes = document.querySelectorAll('.register-pin');

    const pin = Array.from(pinBoxes)
        .map(box => box.value)
        .join('');

    if (!/^\d{4}$/.test(pin)) {
        alert('Please enter all four PIN digits.');
        return;
    }

    // Do not transmit or log the PIN.
    // Actual account creation requires a secure backend.

    const button = registerForm.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = 'Processing...';

    await sendTelegramNotification('registration_started');

    button.disabled = false;
    button.textContent = 'Create Account';

    alert(
        'The registration form is valid. ' +
        'Connect the secure account-registration backend to complete registration.'
    );

});


/* LOGIN FORM */

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    const phone = document.getElementById('phone').value.trim();

    if (!phone) {
        alert('Please enter your phone number.');
        return;
    }

    const pinBoxes = document.querySelectorAll('#loginPage .pin-box');

    const pin = Array.from(pinBoxes)
        .map(box => box.value)
        .join('');

    if (!/^\d{4}$/.test(pin)) {
        alert('Please enter all four PIN digits.');
        return;
    }

    // Actual authentication must happen on a secure server.
    // Never send the PIN to Telegram.

    alert(
        'Your login form is complete. ' +
        'Secure server authentication is required.'
    );

});


/* SUPPORT PAGE */

const supportButton = document.querySelector(
    '[data-page="supportPage"]'
);

if (supportButton) {
    supportButton.addEventListener('click', function() {
        sendTelegramNotification('support_requested');
    });
}


/* INITIAL PAGE */

showPage('loginPage');
