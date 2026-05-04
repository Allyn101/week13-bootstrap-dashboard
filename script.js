const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {

    if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
    }

    form.classList.add('was-validated');

});