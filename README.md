# Narvia Studio — portofoliu web

Site de portofoliu, într-o singură pagină, disponibil în **română, engleză și
rusă** (comutator de limbă în antet). Prezintă patru proiecte —
**PlantDoc**, **Honni AI**, **NextTravelAI** și **Resort Del Sol** — cu problema,
soluția, funcțiile, tehnologiile, contribuția mea, starea proiectului și capturi
luate din aplicațiile reale.

Site static: HTML, CSS și JavaScript. Fără framework, fără pas de build, fără
dependențe externe.

---

## 1. Cum îl deschizi pe calculatorul tău

Nu trebuie instalat nimic. Ai nevoie doar de un server static, pentru că fonturile
și imaginile se încarcă mai bine așa decât deschizând fișierul direct.

```bash
# varianta cu Python (există deja pe majoritatea calculatoarelor)
python3 -m http.server 8000

# sau, dacă ai Node.js
npx http-server -p 8000
```

Apoi deschizi <http://localhost:8000>.

Deschiderea directă a fișierului `index.html` (dublu-clic) funcționează în mare
parte, dar un server local e mai aproape de cum va arăta site-ul publicat.

---

## 2. Ce se află în fiecare fișier

```
index.html                 toată pagina — antet, hero, proiecte, despre,
                           proces, servicii, contact, subsol
assets/css/style.css       designul, în ordinea secțiunilor din pagină
assets/css/fonts.css       declarațiile de font (fișiere găzduite local)
assets/js/main.js          meniul de telefon, galeria de capturi, animațiile
assets/js/i18n.js          traducerea RO / EN / RU (dicționar + comutatorul de limbă)
assets/js/contact.js       formularul de contact (mailto, fără server)
assets/fonts/              Inter Tight și Instrument Serif (.woff2)
assets/img/                capturile celor patru proiecte, logo-ul, imaginea Open Graph
assets/favicon.svg         iconița din tab-ul browserului — logo-ul Narvia, fundal alb
.nojekyll                  necesar dacă publici pe GitHub Pages
CNAME                      domeniul propriu (narviastudio.com), pentru GitHub Pages
```

Fiecare fișier are comentarii în română care spun ce face fiecare bucată.

---

## 3. Ce vei vrea să modifici cel mai des

### Formularul de contact

Secțiunea de contact are un formular real: e-mail/Telegram/telefon, ce
serviciu interesează vizitatorul și un mesaj. Trimite direct din browser,
prin [Web3Forms](https://web3forms.com) — un releu gratuit, fără server
propriu de administrat — iar mesajul ajunge automat ca e-mail obișnuit la
**narviastudio@gmail.com**, fără ca vizitatorul să deschidă vreo aplicație.
Este activ — cheia de acces e deja pusă în `assets/js/contact.js`.

Cheia nu e un secret care trebuie ascuns — e făcută să stea vizibilă în
codul din browser, la fel ca orice adresă de site; doar spune cărui cont
îi ajunge mesajul. Dacă vrei vreodată să schimbi contul de destinație,
faci un formular nou pe web3forms.com și înlocuiești valoarea lui
`ACCESS_KEY`.

Formularul are și o capcană anti-spam invizibilă (`botcheck`) — completată
automat de roboți, niciodată de un vizitator real, oprește trimiterea
înainte să ajungă la Web3Forms.

**Notă despre verificare:** mediul în care am construit site-ul nu are
acces la `api.web3forms.com` (rețeaua e limitată la câteva servicii), deci
n-am putut confirma o livrare reală în Gmail. Codul e testat cu răspunsuri
simulate — payload corect, succes, eroare, capcana anti-spam — dar
verifică o dată, tu, pe site-ul publicat: completează formularul și confirmă
că mesajul chiar ajunge în narviastudio@gmail.com.

Dacă vrei să adaugi și linkuri directe (telefon, GitHub, rețele) lângă
formular, în `index.html` există blocul comentat `contact-ready`, gata de
completat.

### Marca — logo, nume, culoare

Numele afișat e **Narvia Studio** (în antet, `brand-name`, și în subsol,
`footer-brand`). Logo-ul — pisica și steaua — e în `assets/img/logo-mark.svg`
(fără fundal, pentru antet/subsol) și `assets/favicon.svg` (cu fundal alb
rotunjit, pentru tab-ul browserului).

Logo-ul a fost vectorizat dintr-o captură de ecran a fișierului original —
vezi `DE-COMPLETAT.md`, secțiunea 5, dacă vrei să-l înlocuiești cu sursa
exactă mai târziu. Fișierul original rămâne salvat, pentru referință, la
`assets/img/logo-original.png`.

### Culorile

Tema e alb-negru — fiecare valoare de mai jos e gri pur sau alb/negru pur
(R=G=B, fără nicio urmă de culoare), ca să se potrivească cu logo-ul Narvia
(negru pe alb). Toate stau la începutul fișierului `assets/css/style.css`,
în blocul `:root`:

| Variabilă        | Valoare   | Unde se folosește                         |
| ---------------- | --------- | ------------------------------------------ |
| `--white`        | `#FAFAFA` | fundalul principal                        |
| `--black`        | `#121212` | textul și secțiunile închise              |
| `--gray`         | `#8A8A8A` | linii subțiri și titlurile mari în italic |
| `--pop`          | `#FFFFFF` | accentul, folosit doar pe fundal negru    |
| `--gray-text`    | `#5C5C5C` | text secundar pe fundal deschis           |
| `--gray-onblack` | `#ABABAB` | text secundar pe fundal închis            |

`--gray-text` și `--gray-onblack` există dintr-un motiv practic: `#8A8A8A` pe
alb are un contrast prea mic pentru paragrafe (norma este 4,5:1). Nuanțele
derivate rezolvă asta, deci textul rămâne lizibil inclusiv pentru cineva cu
vedere slabă. `#8A8A8A` rămâne folosit acolo unde e potrivit: linii și
titluri mari, unde pragul este 3:1.

Paleta inițială din brief avea un fundal crem cald (`#FAF8F2`) și un accent
verde-lime (`#D9F24F`); trecerea la alb-negru a păstrat aceleași niveluri de
luminozitate și contrast — doar culoarea a fost scoasă.

### Textele proiectelor

Sunt direct în `index.html`, fiecare proiect într-un `<article class="project">`.
Structura se repetă identic la toate patru, deci ce înveți la primul se aplică
peste tot.

### Traducerile (RO / EN / RU)

Site-ul are un comutator de limbă în antet (RO · EN · RU), atât în meniul de
desktop cât și în cel de telefon. Tot ce ține de traducere e centralizat în
`assets/js/i18n.js`:

- un singur dicționar `dict` cu trei chei (`ro`, `en`, `ru`), fiecare cu toate
  textele din pagină;
- elementele din `index.html` marchează ce trebuie tradus prin atribute:
  `data-i18n="cheie"` (înlocuiește textul), `data-i18n-html="cheie"` (pentru
  texte cu `<em>`/`<b>`/`<code>` în ele) și `data-i18n-attr="attr:cheie"`
  (pentru `alt`, `placeholder`, `aria-label` etc.);
- limba aleasă se ține minte în `localStorage`, deci rămâne aceeași la
  următoarea vizită.

Ca să adaugi sau să corectezi un text, cauți cheia (ex. `'hero.lead'`) în cele
trei blocuri din `dict` — română, engleză, rusă — și o modifici pe fiecare.
Dacă adaugi un text complet nou, îi dai o cheie nouă în toate cele trei
blocuri și pui atributul `data-i18n` potrivit pe elementul din `index.html`.

Numele proiectelor (PlantDoc, Honni AI, NextTravelAI, Resort Del Sol) și numele
mărcii (**Narvia Studio**) rămân neschimbate în toate limbile — sunt nume
proprii, nu texte de tradus.

### Adăugarea unui proiect nou

1. Copiază un bloc `<article class="project">` întreg.
2. Schimbă `id`-ul articolului și `id`-ul imaginii mari (`...-shot`).
3. La fiecare miniatură, actualizează `aria-controls` cu noul `id` al imaginii,
   plus `data-src` și `data-alt`.
4. Alternează clasa `project-alt` (o pui la proiectele pare), ca imaginea să
   sară de la stânga la dreapta.

JavaScript-ul nu trebuie atins — galeria se leagă singură de orice bloc nou.

---

## 4. Capturile de ecran

Cele 18 capturi din `assets/img/` sunt reale: fiecare proiect a fost pornit
local, iar paginile au fost fotografiate la **1440 × 900** pentru desktop și
**390 × 844** pentru telefon, apoi salvate în WebP (aproximativ 1,7 MB în total,
pentru toate).

Imaginile se încarcă amânat (`loading="lazy"`) și au dimensiunile scrise în
HTML, ca pagina să nu sară în timp ce se încarcă.

Ca să refaci o captură: pornești proiectul respectiv, faci poza la aceeași
dimensiune și înlocuiești fișierul din `assets/img/`, păstrând numele.

---

## 5. Cum a fost verificat

Testat cu un browser automat (Chromium) la cinci lățimi — 1440, 1280, 768, 390
și 320 px:

- **fără derulare orizontală** la nicio lățime;
- **zero erori în consolă** și zero cereri eșuate;
- **zero imagini rupte** (toate cele 22);
- un singur `<h1>` pe pagină, niciun link gol;
- meniul de telefon se deschide, se închide cu **Escape** și la alegerea unui link;
- galeria de capturi funcționează cu mouse-ul și cu **săgețile de la tastatură**
  (plus `Home` / `End`);
- toate elementele interactive au inel de focalizare vizibil.

Alte lucruri incluse: link „Sari la proiecte" pentru cei care navighează cu
tastatura, text alternativ descriptiv la fiecare captură, structură semantică
(`header`, `main`, `section`, `article`, `footer`) și respectarea setării
„mișcare redusă" din sistemul de operare — animațiile se opresc singure.

---

## 6. Publicare

Site-ul este static, deci merge oriunde. Nu are nevoie de build.

### Varianta A — GitHub Pages (gratuit, cel mai simplu)

1. GitHub → repo-ul `portofolio` → **Settings** → **Pages**.
2. *Source*: **Deploy from a branch**.
3. *Branch*: **main**, folder: **/ (root)** → **Save**.
4. **Activat deja** — vezi mai jos, secțiunea despre domeniul propriu.

Fișierul `.nojekyll` este deja în repo — fără el, GitHub Pages ar putea sări
peste unele fișiere.

### Varianta B — Vercel (dacă vrei domeniu propriu mai ușor)

1. <https://vercel.com> → **Add New** → **Project**.
2. Alegi repo-ul `portofolio`.
3. *Framework Preset*: **Other**. Comanda de build și folderul de ieșire se lasă
   goale.
4. **Deploy**.

### Domeniul propriu — narviastudio.com

Site-ul este pregătit pentru **narviastudio.com**: fișierul `CNAME` din
rădăcina repo-ului conține deja acest nume, iar `index.html` are adresa
setată în `<link rel="canonical">` și `<meta property="og:image">`.

Ce mai trebuie făcut, **după** ce domeniul e cumpărat de la un registrator
(Namecheap, Cloudflare, GoDaddy etc.) — asta e singurul pas care nu poate fi
automatizat din cod, fiindcă înseamnă bani și date personale:

1. La registrator, în zona de administrare DNS a domeniului, adaugi:
   - patru înregistrări **A** pentru `@` (domeniul gol), către:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   - o înregistrare **CNAME** pentru `www`, către
     `andreimuntean1123-crypto.github.io`.
2. Propagarea DNS durează de la câteva minute până la 24–48 de ore.
3. Când `narviastudio.com` răspunde, în GitHub → **Settings → Pages** apare
   automat opțiunea de a bifa **Enforce HTTPS** — o bifezi.

Dacă domeniul ales e altul, actualizezi trei locuri: fișierul `CNAME` și cele
două etichete din `index.html` (`canonical` și `og:image`).

---

## 7. Ce mai lipsește

Lista completă este în [`DE-COMPLETAT.md`](DE-COMPLETAT.md).

---

## 8. Licențe

Fonturile **Inter Tight** și **Instrument Serif** sunt sub
SIL Open Font License 1.1, deci pot fi găzduite local fără probleme.

Capturile de ecran arată proiecte proprii. **Resort Del Sol** este un proiect
demonstrativ pentru un hotel fictiv — este marcat ca atare în pagină, în două
locuri, și nu trebuie prezentat vreodată ca lucrare pentru un client real.
