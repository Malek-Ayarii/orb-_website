# Orbelle

| Folder | What it is | Address |
| --- | --- | --- |
| `api` | Spring Boot API: catalogue, orders, sign-in, uploads | http://localhost:8085 |
| `storefront` | Next.js store for customers | http://localhost:3000 |
| `backoffice` | Angular back office for staff | http://localhost:4200 |
| `tools` | Script that writes the starter catalogue | |

## Run it

Needs Java 21+, Maven and Node 22.22+, 24.15+ or 26+. Use one terminal per app, and start the API first.

```
cd api         then  mvn spring-boot:run
cd storefront  then  npm install  and  npm run dev
cd backoffice  then  npm install  and  npm start
```

The back office email and password are in `api/config/application.properties`. That file is gitignored. On another
machine, copy `application.properties.example` to that name and fill it in. The API won't start without it.

Run the API tests with `mvn test` in `api`.

## Data and images

- The API keeps its data in `api/data` (H2) and uploaded photos in `api/uploads`. Back up both.
- An empty database is filled with 12 sample products. Names, prices and stock are placeholders.
  Set `orbe.seed=false` to start blank.
- The photos are AI-generated stand-ins. Replace product photos in the back office with photos of the real pieces
  before selling. The home page photos are files in `storefront/public/photos`: keep the same names.
- The previous catalogue is kept in `api/data/old-catalogue`.
- For PostgreSQL, set `spring.datasource.url=jdbc:postgresql://localhost:5432/orbe`, plus
  `spring.datasource.username` and `spring.datasource.password`, in `api/config/application.properties`.

## Languages

The store is in French (default), Standard Arabic and English. The choice is kept in a `lang` cookie.

- Home page text: `storefront/lib/home-copy.ts`. Other store text: `storefront/lib/i18n.ts`.
- Delivery, returns, size guide, privacy and similar pages: `storefront/lib/info-copy.ts`.
- Product and category text: the back office. Arabic and English fall back to French when empty.

## Settings

Delivery fee, free delivery threshold, gift limit, warranty, banner dates, WhatsApp number and social links are in the
back office under Settings. Prices are in Tunisian dinars.

## Before going live

- Customers pay on delivery. There is no online payment, and no order or newsletter email is sent. Orders arrive in
  the back office as New, and customers can follow them at `/suivi`.
- Add rate limiting to `/api/auth/login`, `/api/orders`, `/api/orders/track` and `/api/newsletter`, and serve everything over HTTPS.
- Set `API_URL` when building and running the storefront. Serve `backoffice/dist/backoffice/browser` behind a proxy
  that sends `/api`, `/art` and `/uploads` to the API and every other path to `index.html`.
- Replace `spring.jpa.hibernate.ddl-auto=update` with versioned migrations.
- Have the terms, privacy and returns pages checked. They are drafts.
