/* ============================================================
   Formularul de contact — trimite direct din browser
   ------------------------------------------------------------
   Site-ul e static, deci nu are propriul server care să primească
   mesajul. În loc de asta, formularul face o cerere direct din browser
   către Web3Forms (web3forms.com) — un releu gratuit care preia datele
   și le trimite ca e-mail obișnuit către adresa asociată cheii de mai jos.

   Cheia de acces NU e o parolă: e făcută să stea vizibilă în codul din
   browser, la fel ca orice adresă de site. Ea doar spune „acest mesaj e
   pentru contul X" — nu dă acces la nimic altceva.

   ÎNAINTE DE PUBLICARE — un singur pas:
     1. Deschide https://web3forms.com
     2. Introduci adresa narviastudio@gmail.com
     3. Primești pe e-mail o cheie de acces (gratuit, fără cont de creat)
     4. O pui mai jos, în ACCESS_KEY
   ============================================================ */
(function () {
  'use strict';

  // TODO: înlocuiește cu cheia primită de la web3forms.com
  const ACCESS_KEY = 'CHEIE-WEB3FORMS-LIPSA';

  const ENDPOINT = 'https://api.web3forms.com/submit';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const note = document.getElementById('cf-note');
  const submitBtn = document.getElementById('cf-submit');
  const submitLabel = submitBtn.querySelector('.cf-submit-label');
  const contactField = document.getElementById('cf-contact');
  const serviceField = document.getElementById('cf-service');
  const messageField = document.getElementById('cf-message');
  const honeypot = form.querySelector('[name="botcheck"]');

  const showNote = (text, isError) => {
    note.textContent = text;
    note.classList.toggle('form-note-error', Boolean(isError));
  };

  const setLoading = (loading) => {
    submitBtn.disabled = loading;
    submitLabel.textContent = loading ? 'Se trimite…' : 'Trimite mesajul';
  };

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    // Roboții de spam completează orice câmp găsesc, inclusiv pe cel
    // ascuns. Un om nu ajunge niciodată aici cu botcheck bifat.
    if (honeypot && honeypot.checked) return;

    const contact = contactField.value.trim();
    const service = serviceField.value.trim();
    const message = messageField.value.trim();

    if (!contact || !message) {
      showNote('Completează cel puțin metoda de contact și mesajul.', true);
      (contact ? messageField : contactField).focus();
      return;
    }

    if (ACCESS_KEY.includes('LIPSA')) {
      // Fără cheie, cererea ar eșua oricum la Web3Forms — spunem asta
      // direct, în loc să lăsăm vizitatorul să creadă că a trimis ceva.
      showNote('Formularul nu este încă activat — revino mai târziu.', true);
      return;
    }

    setLoading(true);
    showNote('', false);

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Proiect nou de pe portofoliu${service ? ' — ' + service : ''}`,
          from_name: 'Formular Narvia Studio',
          contact,
          serviciu: service || '(neselectat)',
          mesaj: message,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data && data.success) {
        showNote('Mesaj trimis. Îți răspund cât mai curând.', false);
        form.reset();
      } else {
        throw new Error((data && data.message) || `Serverul a răspuns ${res.status}`);
      }
    } catch {
      showNote(
        'Nu am putut trimite mesajul acum. Încearcă din nou sau scrie direct la narviastudio@gmail.com.',
        true,
      );
    } finally {
      setLoading(false);
    }
  });
})();
