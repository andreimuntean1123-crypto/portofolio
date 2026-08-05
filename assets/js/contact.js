/* ============================================================
   Formularul de contact — fără server propriu
   ------------------------------------------------------------
   Site-ul e static, deci nu are unde să trimită formularul pe server.
   În loc de asta, la trimitere se deschide aplicația de e-mail a
   vizitatorului, cu mesajul deja scris (subiect + corp), adresat la
   CONTACT_EMAIL de mai jos. Vizitatorul vede exact ce trimite și
   apasă el însuși „Trimite" din aplicația lui — nimic nu pleacă în
   tăcere, nicio cheie API, niciun serviciu terț.
   ============================================================ */
(function () {
  'use strict';

  const CONTACT_EMAIL = 'narviastudio@gmail.com';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const note = document.getElementById('cf-note');
  const contactField = document.getElementById('cf-contact');
  const serviceField = document.getElementById('cf-service');
  const messageField = document.getElementById('cf-message');

  const showNote = (text, isError) => {
    note.textContent = text;
    note.classList.toggle('form-note-error', Boolean(isError));
  };

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const contact = contactField.value.trim();
    const service = serviceField.value.trim();
    const message = messageField.value.trim();

    if (!contact || !message) {
      showNote('Completează cel puțin metoda de contact și mesajul.', true);
      (contact ? messageField : contactField).focus();
      return;
    }

    const subject = `Proiect nou de pe portofoliu${service ? ' — ' + service : ''}`;
    const body =
      `Contact: ${contact}\n` +
      (service ? `Interes: ${service}\n` : '') +
      `\nMesaj:\n${message}`;

    const mailto =
      `mailto:${encodeURIComponent(CONTACT_EMAIL)}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    showNote('S-a deschis aplicația ta de e-mail cu mesajul pregătit — verifică și apasă Trimite acolo.', false);
    window.location.href = mailto;
  });
})();
