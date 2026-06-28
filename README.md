# Reis App ✈️

Vind goedkopere vluchten door slim tussenstops te combineren. Vul je vertrek- en bestemmingsstad in, en de app toont je niet alleen de directe vlucht maar ook alternatieven waarbij je een extra stad kunt bezoeken — voor dezelfde prijs of minder.

## Functionaliteiten

- Directe vlucht zoeken tussen twee steden
- Alternatieve routes met een tussenstop tonen
- Datumflexibiliteit van ±3 dagen
- Prijsvergelijking direct vs. tussenstop
- Powered by Amadeus Flight API

## Aan de slag

### 1. Installeer dependencies

```bash
npm install
```

### 2. Stel omgevingsvariabelen in

Maak een `.env.local` bestand aan:

```env
AMADEUS_CLIENT_ID=jouw_client_id
AMADEUS_CLIENT_SECRET=jouw_client_secret
```

Registreer gratis op [developers.amadeus.com](https://developers.amadeus.com) voor API-toegang.

### 3. Start de ontwikkelserver

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## Tech stack

- [Next.js 14](https://nextjs.org/) — React framework
- [TypeScript](https://www.typescriptlang.org/) — type safety
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Amadeus API](https://developers.amadeus.com) — vluchtdata
