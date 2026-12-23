/* Sesson Strategic Solutions LLC — Accessible UI Interactions */
(function () {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  // 2. Contact Form Front-End Validation (mirrors Wix Velo contact.js)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const statusBanner = document.getElementById('formStatusBanner');
    const fields = [
      { id: 'inputName', errorId: 'errorName', label: 'Full Name' },
      { id: 'inputOrg', errorId: 'errorOrg', label: 'Organization / Agency' },
      { id: 'inputEmail', errorId: 'errorEmail', label: 'Work Email', type: 'email' },
      { id: 'dropdownService', errorId: 'errorService', label: 'Service Interest' },
      { id: 'inputMessage', errorId: 'errorMessage', label: 'Project / Inquiry Details' },
      { id: 'checkboxConsent', errorId: 'errorConsent', label: 'Consent', type: 'checkbox' }
    ];

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      fields.forEach(function (f) {
        const el = document.getElementById(f.id);
        const errEl = document.getElementById(f.errorId);
        if (!el || !errEl) return;

        let fieldValid = true;
        if (f.type === 'checkbox') {
          fieldValid = el.checked;
        } else if (f.type === 'email') {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
        } else {
          fieldValid = el.value.trim().length > 0;
        }

        if (!fieldValid) {
          isValid = false;
          el.setAttribute('aria-invalid', 'true');
          errEl.classList.add('is-visible');
          if (!firstInvalid) firstInvalid = el;
        } else {
          el.setAttribute('aria-invalid', 'false');
          errEl.classList.remove('is-visible');
        }
      });

      if (!isValid) {
        statusBanner.className = 'status-banner is-error';
        statusBanner.textContent = 'Please review and complete all required fields highlighted below.';
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulated front-end success state (backend wired in Wix Velo)
      statusBanner.className = 'status-banner is-success';
      statusBanner.textContent = 'Thank you. Your consultation request has been received. A Sesson Strategic Solutions representative will respond within 1 business day.';
      contactForm.reset();
    });
  }
})();
