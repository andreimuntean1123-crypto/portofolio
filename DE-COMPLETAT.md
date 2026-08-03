# Ce mai lipsește

Lista informațiilor care nu au putut fi verificate sau care nu mi-au fost date.
Nimic din ce lipsește nu a fost inventat — unde nu am avut o informație sigură,
site-ul fie o omite, fie spune clar că urmează.

---

## 1. Adresa de e-mail din formular — blochează trimiterea mesajelor

Secțiunea de contact are acum un formular funcțional: cine îl completează
scrie metoda lui de contact (e-mail, Telegram sau telefon), alege opțional
ce serviciu îl interesează și scrie un mesaj. La „Trimite mesajul" i se
deschide propria aplicație de e-mail, cu totul deja scris, adresat către
tine — el apasă trimite din aplicația lui, exact ca la orice e-mail.

Asta înseamnă că site-ul nu are nevoie de server propriu sau de un cont la
un serviciu terț, dar **are nevoie de adresa ta reală** ca destinație.
Acum, în `assets/js/contact.js`, stă un substituent:

```js
const CONTACT_EMAIL = 'ADRESA@EXEMPLU.COM';
```

Cât timp rămâne așa, formularul funcționează vizual — validează, arată
mesaje — dar la trimitere spune clar că „formularul nu este încă activat",
în loc să deschidă un e-mail către o adresă care nu există.

De completat:

- [ ] `CONTACT_EMAIL` din `assets/js/contact.js` — singura schimbare
      necesară înainte de publicare;
- [ ] numele afișat (în antet, în subsol și, dacă vrei, în secțiunea „Despre mine") — opțional;
- [ ] eventuale profiluri (GitHub, LinkedIn, Instagram, Facebook) — opțional,
      se adaugă în blocul comentat `contact-ready` din `index.html`.

Până completezi adresa, site-ul poate fi publicat și arătat: proiectele au
fiecare link către site și către codul sursă, iar formularul spune singur
vizitatorului că nu e încă activ, în loc să pretindă că a trimis ceva.

---

## 2. Linkurile publice — de verificat o dată

Adresele de mai jos sunt cele pe care le-ai trecut tu ca „homepage" la fiecare
repo de pe GitHub. Nu le-am putut deschide din mediul în care am lucrat (rețeaua
era limitată), deci **nu le-am putut confirma că sunt încă active**.

| Proiect        | Adresă folosită în site                  | Confirmat |
| -------------- | ---------------------------------------- | --------- |
| PlantDoc       | `https://plantdoc-rouge.vercel.app`      | ☐         |
| Honni AI       | `https://honni-ai.vercel.app`            | ☐         |
| NextTravelAI   | `https://next-travel-ai-one.vercel.app`  | ☐         |
| Resort Del Sol | `https://resortdelsol.vercel.app`        | ☐         |

**De făcut:** deschide-le pe rând. Dacă vreuna nu mai merge, ai două opțiuni în
`index.html`, la proiectul respectiv:

- pui adresa corectă în locul celei vechi; **sau**
- înlocuiești butonul „Vezi site-ul" cu textul `Studiul de caz în pregătire`
  (fără link) și lași doar linkul către codul sursă.

Linkurile către GitHub sunt verificate — toate cele patru repo-uri sunt publice.

---

## 3. Numele proiectului „PlantDoc"

În brief l-ai numit **PlantDoca**. În aplicație, peste tot — titlul paginii,
sigla, textele — apare **PlantDoc**. Am folosit numele din aplicație, ca să
corespundă cu ce vede vizitatorul când apasă pe link.

- [ ] Dacă numele corect este „PlantDoca", schimbă-l în `index.html`. Apare de
      trei ori în blocul proiectului 01 (titlul, textul alternativ al capturii și
      eticheta din meniu), plus o dată în lista din `<meta name="description">`.

---

## 4. Capturile pentru NextTravelAI

Cele patru capturi ale acestui proiect arată planificarea, calculatorul de buget,
agentul AI și versiunea de telefon — **nu pagina principală**.

Motivul: fotografiile din NextTravelAI se încarcă de la un serviciu extern
(Unsplash), care era blocat în mediul în care am rulat proiectul. Pagina
principală ar fi apărut cu spații goale în locul imaginilor, ceea ce ar fi dat o
impresie greșită despre proiect.

- [ ] Dacă vrei și o captură a paginii principale, deschide site-ul într-un
      browser obișnuit, fă poza la 1440 × 900 și adaug-o în `assets/img/`.

Aceasta este, de altfel, și o îmbunătățire reală pentru proiect, notată în pagină:
găzduirea proprie a fotografiilor ar face site-ul independent de un serviciu
extern.

---

## 5. Domeniul narviastudio.com — de cumpărat și conectat

Ai ales **narviastudio.com**. Repo-ul e deja pregătit pentru el: fișierul
`CNAME` din rădăcină conține numele, iar `canonical` și `og:image` din
`index.html` sunt setate pe `https://narviastudio.com/`.

Ce nu am putut face eu, fiindcă înseamnă bani și datele tale — un
registrator cere plată și identitate reale:

- [ ] cumpărat domeniul de la un registrator (Namecheap, Cloudflare, GoDaddy etc.);
- [ ] adăugat cele patru înregistrări **A** pentru `@` către IP-urile GitHub
      Pages (`185.199.108/109/110/111.153`);
- [ ] adăugat o înregistrare **CNAME** pentru `www` către
      `andreimuntean1123-crypto.github.io`;
- [ ] bifat **Enforce HTTPS** în Settings → Pages, după ce domeniul răspunde.

Pașii detaliați sunt în `README.md`, secțiunea „Domeniul propriu".

Dacă până la urmă alegi alt nume decât `narviastudio.com`, schimbă-l în trei
locuri: fișierul `CNAME` și cele două etichete din `index.html`.

---

## 6. Lucruri opționale, dacă vrei să mergi mai departe

- [ ] Un CV descărcabil în PDF.
- [ ] Pagini separate pentru fiecare studiu de caz (acum totul e într-o pagină).
- [ ] O variantă în engleză sau rusă a portofoliului.
- [ ] Un formular de contact real (Formspree sau Netlify Forms funcționează pe
      site-uri statice, fără server propriu).
- [ ] Un domeniu propriu, în loc de subdomeniul gratuit.

---

## Ce **nu** lipsește

Ca să fie clar ce e deja acoperit:

- capturile pentru toate cele patru proiecte, luate din aplicațiile reale;
- textele studiilor de caz — problemă, soluție, funcții, tehnologii, contribuție,
  stare, îmbunătățiri;
- verificarea pe desktop și pe telefon, fără erori și fără derulare orizontală;
- titlu, descriere, favicon și imagine Open Graph;
- instrucțiunile de publicare.
