// Sandra Isaac Portfolio - behaviour (navigation, back-to-top, contact form)
(function () {
    'use strict';

    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    var backToTop = document.getElementById('back-to-top');

    // ----- Mobile menu -----
    function setMenu(open) {
        menu.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
    });

    // ----- Scroll effects (one passive, rAF-throttled listener) -----
    var ticking = false;
    function onScroll() {
        var y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 10);
        backToTop.classList.toggle('visible', y > 500);
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(onScroll);
        }
    }, { passive: true });
    onScroll();

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ----- Contact form -----
    // No backend yet: opens the visitor's email client with the message prefilled.
    // To receive messages directly, swap this for a service such as Formspree/Web3Forms.
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var TO_EMAIL = 'sandraisaac@gmail.com';

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var fields = form.querySelectorAll('input, select, textarea');
        var firstBad = null;

        fields.forEach(function (f) {
            var ok = f.checkValidity() && f.value.trim() !== '';
            f.classList.toggle('invalid', !ok);
            if (!ok && !firstBad) firstBad = f;
        });

        status.className = 'form-status';
        if (firstBad) {
            status.textContent = 'Please fill in all fields correctly.';
            status.classList.add('error');
            firstBad.focus();
            return;
        }

        var subjectSelect = form.elements.subject;
        var subject = subjectSelect.options[subjectSelect.selectedIndex].text;
        var body = 'Name: ' + form.elements.name.value.trim() +
                   '\nEmail: ' + form.elements.email.value.trim() +
                   '\n\n' + form.elements.message.value.trim();

        window.location.href = 'mailto:' + TO_EMAIL +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);

        status.textContent = 'Opening your email app to send the message…';
        status.classList.add('success');
        form.reset();
    });
})();
