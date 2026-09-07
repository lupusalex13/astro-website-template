# astro-website-template

Template-ul din care se cloneaza site-urile de clienti. **Nu e site-ul niciunui client.**
Contextul comun al mini-agentiei sta in `../CLAUDE.md`.

## Ce se schimba aici si ce nu

Aici se schimba doar ce trebuie sa mosteneasca **toti** clientii viitori: structura, paginile
legale, tokenii de design, configurarea. O corectura facuta la un singur client nu urca automat
aici — se aduce manual, si doar daca e generala.

Invers: o schimbare facuta aici nu ajunge la clientii deja cloatati. Ei sunt repo-uri separate.

## Stack

Astro 6 + TypeScript strict, vanilla CSS cu variabile, output static, Cloudflare Pages.

```bash
npm install && npm run dev     # localhost:4321
npm run build && npm run preview
```

## Client nou

```bash
gh repo create lupusalex13/<client> --private \
  --template lupusalex13/astro-website-template --clone
```

Apoi, in repo-ul nou:
- `src/config/client.ts` — datele clientului (nume, contact, social, tracking, culori)
- `public/images/` — logo si poze
- `_client-resources/` — materialele brute primite de la client (in `.gitignore`)
- paginile legale din `src/pages/` — au placeholder `{businessName}`
- `BRIEF.md` — se construieste prin discutie cu clientul, nu se pre-genereaza

## Paginile legale

`politica-confidentialitate`, `politica-cookies`, `termeni` sunt **drafturi cu placeholders**.
Nu se declara finale fara revizuire. Pentru pachetul complet conform GDPR + Legea 506/2004 +
Legea 232/2022 + OUG 34/2014, foloseste skill-ul `gdpr-politici-romania`.

## Conventii

- Text catre vizitatori: **romana cu diacritice**, fara em-dash.
- Fara dependinte pentru ce face CSS-ul. Site-urile trebuie sa ramana usoare — clientii sunt
  afaceri mici si traficul vine de pe telefon.
- Tokenii de design stau in `src/styles/global.css`. Culorile per client vin din `client.ts`,
  nu se hardcodeaza in componente.
