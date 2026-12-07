// PAGE NAVIGATION

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove('hidden');
    }

    window.scrollTo(0, 0);
}

// CONNECT ALL NAVIGATION BUTTONS

document.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault();
        showPage(this.dataset.page);
    });
});

// PIN BOX FUNCTIONALITY

function setupPinBoxes(selector) {
    const boxes = document.querySelectorAll(selector);

    boxes.forEach((box, index) => {

        box.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').slice(0, 1);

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

// REGISTRATION FORM VALIDATION

document.getElementById('registerForm').addEventListener(
    'submit',
    function(event) {

        event.preventDefault();

        const name = document.getElementById('fullname').value.trim();
        const phone = document.getElementById('newPhone').value.trim();

        const pinBoxes = document.querySelectorAll('.register-pin');

        const pin = Array.from(pinBoxes)
            .map(box => box.value)
            .join('');

        if (!name || !phone) {
            alert('Please complete all required fields.');
            return;
        }

        if (!/^\d{4}$/.test(pin)) {
            alert('Please enter all four PIN digits.');
            return;
        }

        alert(
            'Registration details are valid. ' +
            'Connect a secure backend to create your SmartCash account.'
        );
    }
);

// LOGIN FORM VALIDATION

document.getElementById('loginForm').addEventListener(
    'submit',
    function(event) {

        event.preventDefault();

        const phone = document.getElementById('phone').value.trim();

        const pinBoxes = document.querySelectorAll('#loginPage .pin-box');

        const pin = Array.from(pinBoxes)
            .map(box => box.value)
            .join('');

        if (!phone) {
            alert('Please enter your phone number.');
            return;
        }

        if (!/^\d{4}$/.test(pin)) {
            alert('Please enter your complete four-digit PIN.');
            return;
        }

        alert(
            'Input validation successful. ' +
            'A secure backend is required to authenticate your account.'
        );
    }
);
