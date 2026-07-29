# Ce mai lipsește

Lista informațiilor care nu au putut fi verificate sau care nu mi-au fost date.
Nimic din ce lipsește nu a fost inventat — unde nu am avut o informație sigură,
site-ul fie o omite, fie spune clar că urmează.

---

## 1. Date de contact — blochează publicarea

Ai cerut să nu pun niciun nume și nicio adresă până le trimiți. Secțiunea de
contact afișează acum „Datele de contact se adaugă în curând".

De completat:

- [ ] numele afișat (în antet, în subsol și, dacă vrei, în secțiunea „Despre mine");
- [ ] o metodă reală de contact — e-mail, telefon sau formular;
- [ ] eventuale profiluri (GitHub, LinkedIn, Instagram, Facebook);
- [ ] orașul, dacă vrei să apară.

**Unde se pun:** în `index.html`, la comentariul `DE COMPLETAT` din secțiunea
`#contact`. Blocul `contact-ready` este deja scris și comentat — îl decomentezi,
completezi și ștergi blocul `contact-pending`.

Până atunci, site-ul poate fi publicat și arătat: proiectele au fiecare link
către site și către codul sursă, deci cineva interesat te poate găsi prin GitHub.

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

## 5. Adresa finală a site-ului

După publicare, două etichete din `index.html` trebuie actualizate cu adresa
reală, altfel previzualizarea pe WhatsApp sau Facebook nu va arăta imaginea:

```html
<link rel="canonical" href="...">
<meta property="og:image" content=".../assets/img/og.png">
```

Acum au valori care presupun GitHub Pages. Pașii de publicare sunt în
`README.md`, secțiunea 6.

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
