// Laura Snowball Ballet Coaching: mobile menu and enquiry form messages.
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var form = document.querySelector('.enquiry-form');
  var status = document.querySelector('.form-status');

  function showStatus(message) {
    if (!status) return;
    status.textContent = message;
    status.hidden = false;
  }

  // Once Netlify has received an enquiry, it sends the visitor back to /?sent=1
  if (form && /[?&]sent=1(&|$)/.test(window.location.search)) {
    form.hidden = true;
    showStatus('Thank you. Your enquiry has been sent, and Laura will be in touch soon.');
  }

  // On the GitHub test copy (or a copy opened on a computer) nothing can receive the form yet
  var host = window.location.hostname;
  var isPreview = /\.github\.io$/.test(host) ||
    window.location.protocol === 'file:' ||
    host === 'localhost' || host === '127.0.0.1';

  if (form && isPreview) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      showStatus('This is a preview copy of the site, so the form does not send anything yet. Once the site is live, enquiries will go straight to Laura by email.');
    });
  }

  // Keep the year in the footer up to date
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
