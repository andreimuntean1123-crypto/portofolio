# Ce mai lipsește

Lista informațiilor care nu au putut fi verificate sau care nu mi-au fost date.
Nimic din ce lipsește nu a fost inventat — unde nu am avut o informație sigură,
site-ul fie o omite, fie spune clar că urmează.

---

## 1. Cheia Web3Forms — blochează trimiterea mesajelor din formular

Formularul de contact trimite acum direct din browser, prin
[Web3Forms](https://web3forms.com) — fără server propriu, iar mesajul
ajunge automat ca e-mail obișnuit la `narviastudio@gmail.com`, fără ca
vizitatorul să deschidă vreo aplicație.

Are nevoie de o cheie de acces gratuită, care încă lipsește. În
`assets/js/contact.js` stă un substituent:

```js
const ACCESS_KEY = 'CHEIE-WEB3FORMS-LIPSA';
```

- [ ] Deschide <https://web3forms.com>, introdu `narviastudio@gmail.com`,
      primești cheia pe e-mail (gratuit, fără parolă de creat) și o pui
      în locul substituentului.

Cât timp rămâne substituentul, formularul validează și arată mesaje
normal, dar la trimitere spune clar „formularul nu este încă activat",
în loc să încerce o cerere care oricum ar eșua.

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

## 6. Logo-ul — funcționează, dar dintr-o captură de ecran

Mi-ai trimis logo-ul de trei ori ca imagine lipită în conversație, care nu
ajunge niciodată pe disc ca fișier (o limitare a interfeței de chat, nu ceva
greșit din partea ta). A funcționat abia când l-ai încărcat direct pe GitHub,
prin „Add file → Upload files" — dar fișierul care a ajuns așa
(`Captură de ecran din 2026-08-05...png`) e tot o **captură de ecran** a
logo-ului, nu fișierul sursă original (de exemplu un export direct dintr-un
program de design, la rezoluție mai mare și fără nicio recompresie).

Din captura asta am vectorizat silueta exact așa cum e — pisica și steaua,
negru plin, fără ochi, linii sau text — și am folosit-o peste tot:

- `assets/img/logo-mark.svg` — marca, fără fundal, pentru antet și subsol;
- `assets/favicon.svg` — aceeași marcă, cu fundal alb rotunjit;
- `assets/img/og.png` — imaginea Open Graph, regenerată cu marca și „Narvia Studio";
- `assets/img/logo-original.png` — captura originală, păstrată ca referință.

Rezultatul e curat și lizibil la orice dimensiune (verificat la 32px, 48px,
96px). Dacă ai la un moment dat fișierul sursă real (mai ales dacă are un
contur puțin diferit din cauza compresiei capturii de ecran), încarcă-l tot
prin GitHub → „Add file → Upload files", în `assets/img/`, cu numele
`logo-original-sursa.png` — spune-mi și refac vectorizarea de la el.

---

## 7. Lucruri opționale, dacă vrei să mergi mai departe

- [ ] Un CV descărcabil în PDF.
- [ ] Pagini separate pentru fiecare studiu de caz (acum totul e într-o pagină).
- [ ] O variantă în engleză sau rusă a portofoliului.

---

## Ce **nu** lipsește

Ca să fie clar ce e deja acoperit:

- capturile pentru toate cele patru proiecte, luate din aplicațiile reale;
- textele studiilor de caz — problemă, soluție, funcții, tehnologii, contribuție,
  stare, îmbunătățiri;
- verificarea pe desktop și pe telefon, fără erori și fără derulare orizontală;
- titlu, descriere, favicon și imagine Open Graph — toate cu marca Narvia Studio;
- formularul de contact, care trimite automat din browser către
  narviastudio@gmail.com (prin Web3Forms), cu capcană anti-spam inclusă —
  mai are nevoie doar de cheia gratuită, la punctul 1 de mai sus;
- instrucțiunile de publicare.
