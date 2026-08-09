# Ce mai lipsește

Lista informațiilor care nu au putut fi verificate sau care nu mi-au fost date.
Nimic din ce lipsește nu a fost inventat — unde nu am avut o informație sigură,
site-ul fie o omite, fie spune clar că urmează.

---

## 1. Linkurile publice — de verificat o dată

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

## 2. Numele proiectului „PlantDoc"

În brief l-ai numit **PlantDoca**. În aplicație, peste tot — titlul paginii,
sigla, textele — apare **PlantDoc**. Am folosit numele din aplicație, ca să
corespundă cu ce vede vizitatorul când apasă pe link.

- [ ] Dacă numele corect este „PlantDoca", schimbă-l în `index.html`. Apare de
      trei ori în blocul proiectului 01 (titlul, textul alternativ al capturii și
      eticheta din meniu), plus o dată în lista din `<meta name="description">`.

---

## 3. Capturile pentru NextTravelAI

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

## 4. Domeniul narviastudio.com — de cumpărat și conectat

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

## 5. Logo-ul — actualizat, funcționează, dar tot dintr-o captură de ecran

Pe 9 august ai încărcat pe GitHub, prin „Add file → Upload files", două
capturi noi cu logo-ul — de data asta o siluetă mai simplă și mai clară:
cap de pisică/vulpe, cu o steluță cu patru colțuri deasupra, într-o variantă
negru-pe-alb și una alb-pe-negru. Am vectorizat-o din nou (aceeași metodă:
decupare, aducere la pătrat, transformare în contur) și am înlocuit peste tot
logo-ul mai vechi:

- `assets/img/logo-mark.svg` — marca nouă, fără fundal, pentru antet și subsol;
- `assets/favicon.svg` — aceeași marcă, cu fundal alb rotunjit;
- `assets/img/og.png` — imaginea Open Graph, regenerată cu marca nouă;
- `assets/img/logo-original.png` — captura originală (varianta negru-pe-alb),
  păstrată ca referință.

Rezultatul e curat și lizibil la orice dimensiune (verificat la 32px, 48px,
96px, plus în antet și subsol pe toate lățimile testate).

Ca și înainte: fișierul rămâne o **captură de ecran**, nu exportul sursă
dintr-un program de design (la rezoluție mai mare, fără nicio recompresie).
Dacă ajungi să ai și fișierul sursă, încarcă-l tot prin GitHub → „Add file →
Upload files", în `assets/img/`, cu numele `logo-original-sursa.png` —
spune-mi și refac vectorizarea de la el, deși la calitatea capturilor primite
acum diferența ar fi greu de observat.

---

## 6. Lucruri opționale, dacă vrei să mergi mai departe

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
- formularul de contact, activ și funcțional — trimite automat din
  browser către narviastudio@gmail.com (prin Web3Forms), cu capcană
  anti-spam inclusă;
- instrucțiunile de publicare.
