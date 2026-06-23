# Client Website Template

Template Astro pentru site-uri de prezentare clienti freelance.

## Folosire

Pentru proiect nou:

```bash
gh repo create nume-client --private --template lupusalex13/astro-website-template --clone
cd nume-client
npm install
npm run dev
```

Apoi adapteaza:
- `src/config/client.ts` - datele clientului (nume, contact, social, tracking, brand colors)
- `public/images/` - logo si poze
- `_client-resources/` - resurse brute primite de la client (gitignored)
- Paginile legale din `src/pages/` (politica-confidentialitate, politica-cookies, termeni) — au placeholder `{businessName}` care trebuie revizuit cu avocat/consultant GDPR
- BRIEF.md - construit prin discutie cu clientul, nu pre-generat

## Stack

- Astro + TypeScript strict
- Vanilla CSS cu CSS variables (design tokens in `global.css`)
- Output static, deploy pe Cloudflare Pages sau orice hosting (FTP, cPanel, etc.)

## Comenzi

```bash
npm run dev        # localhost:4321
npm run build      # genereaza dist/
npm run preview    # preview build local
```

## Componente disponibile

- `BaseLayout` - layout principal cu SEO, OG tags, fonts
- `Nav` - bara de navigare sticky responsive
- `Hero` - hero cu imagine de fundal, CTA-uri configurable
- `ContactForm` - formular contact cu validare si CRM integration
- `CookieBanner` - banner consent GDPR
- `CallModal` - modal cu numar telefon, configurabil
- `LocationMap` - iframe Google Maps via config
- `SocialLinks` - iconite social cu fallback elegant
- `FindUsSection` - sectiune adresa + program + harta
- `Footer` - footer cu logo, contact, linkuri rapide, social, linkuri legale
