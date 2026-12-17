# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two customer groups matter equally (confirmed), and the store has to serve both from the first screen:

- **People buying for themselves**: everyday silver to wear daily, often layered or collected piece by piece.
- **People buying a gift**: for a partner or family, for an occasion (an engagement, a birth, New Year) or just
  because. The store offers gifts "for her" and "for him".

Customers are in Tunisia and order online for delivery anywhere in the country. They read French (the default),
Standard Arabic (written in Arabic script, right to left) or English.

Second audience (from the code): Orbelle staff, who use the back office to confirm and ship orders, edit products and
categories, see newsletter subscribers, and change store settings.

## Product Purpose

Orbelle is a house of sterling silver (925) jewelry in Tunis. The storefront sells its pieces online across Tunisia.
Success is an order placed, then confirmed with the customer and delivered. The back office exists so staff can
take each order from New to Delivered quickly and keep the catalogue right.

Goal for the brand (confirmed): become the luxury, elegant jewelry brand in Tunisia, then expand to other countries
later. There is no date or target market yet.

## Positioning

**A luxury, elegant jewelry house** (confirmed). The user named Pandora, L'Oréal and Chanel as the brands that
inspire Orbelle. Take their level of brand building, polish and consistency, never their identity: no names, logos,
monograms, patterns, product names or wording that copy theirs or suggest a link to them.

**The brand, its quality and trust carry the claim** (decided 2026-12-11). The jeweler stays private: never mention
a jeweler, maker, artisan or the person behind the pieces, by name or otherwise, and don't build a "meet the maker"
story. The proof the store can use: every piece is in 925 silver and made by hand in Tunisia, Orbelle makes few
models (meant to be worn every day and given for a long time), every piece is checked before it ships, every order
comes in its box with a card, and customers pay only on delivery after a confirmation call or WhatsApp message.

Gift readiness (box and card) and low-risk buying (pay on delivery) are part of that trust, said calmly.

**Which kind of luxury (decided, 2026-12-11):** affordable luxury in price, sold with the restraint of top-tier
luxury. Prices stay within reach for handmade 925 silver, at the level of Pandora rather than Chanel. The way the
store sells follows Chanel: quiet confidence, few pieces given room, no countdowns, no urgency tactics, no
discount-led selling. Gifts and practical reassurance (pay on delivery, box and card) stay, said calmly. This
changes what the store does today. The launch-offer countdown, the scrolling promises banner, the promotional
"Offre de lancement" tiles and the "most wanted" framing all come from mass e-commerce and should go or be
rethought.

## Operating Context

- Payment is cash on delivery only. There is no online payment.
- Before an order ships, staff confirm it with the customer by phone or WhatsApp. It is final only once confirmed.
  Order statuses: New → Confirmed → Shipped → Delivered, or Cancelled from New or Confirmed.
- No order or newsletter emails are sent. Customers follow an order at `/suivi` with its number.
- There are no customer accounts. The bag, wishlist and language live in the customer's browser.
- WhatsApp is the main channel for questions about size, gifts and orders. Customers can also order there directly.
- Prices are in Tunisian dinars. The total shown before confirming includes delivery.
- Free delivery from a threshold (150 TND today) is permanent, not a launch offer (decided 2026-12-11). Present it as
  how Orbelle works, with no end date and no countdown.
- Staff set these in the back office Settings: delivery fee, free-delivery threshold, gift price limit, warranty
  length, launch-offer end date, New Year order cutoff, WhatsApp number and social links (Instagram, TikTok,
  Facebook).

## Capabilities and Constraints

- Catalogue: rings, earrings, necklaces and packs (a matched necklace and earrings, or a couple's pair). Pieces are
  made by hand in small quantities and can run out.
- Women's rings are adjustable. Ring sizes are finger circumference in millimetres.
- Every storefront page exists in French, Arabic and English. Product and category text is written in the back
  office, and Arabic and English fall back to French when empty.
- The back office is in English.
- Newsletter: "Le Cercle Orbelle" collects an email and a language.
- **Not offered (confirmed): studio visits, engraving, cleaning or polishing, and personalised pieces.** Don't
  claim them. The storefront copy was cleaned of them on 2026-12-11: "Pendentif plaque à graver" became "Pendentif
  plaque", and "Collier initiale" (a letter engraved to order) was taken off the store and out of the starter
  catalogue.
- Not confirmed in init: the warranty (a back office setting, currently 6 months).
- Today the store only works in Tunisia: prices only in dinars, delivery only in Tunisia, payment only in cash on
  delivery, and orders confirmed by WhatsApp or phone. Expanding abroad will need other currencies, shipping, online
  payment and maybe more languages. None of that is planned yet. New work shouldn't make these harder to add later.

## Brand Commitments

- The name is **Orbelle** (it was Orbé before). The tagline under the wordmark is "Tunisie". Internal names still
  use `orbe` (the Java package, the `orbe.*` properties, the database name). Customers don't see them.
- The logo and its variants are in `logo/`. `logo/README.md` says which variant goes where.
- Voice, from the current copy (not set by the user): warm, plain and short. French uses "vous". Arabic is clear,
  refined Modern Standard Arabic. It talks about wearing pieces every day and giving them for a long time.

## Evidence on Hand

- The free gift box and card with every order are real (confirmed).
- The 11 sample products have placeholder names, prices and stock (`api/src/main/resources/seed/catalogue.json`).
- Every photo is an AI-generated stand-in: the products, and the home page images in `storefront/public/photos`.
  They must be replaced with photos of the real pieces before selling. Don't present them as real.
- There are no reviews, testimonials, customer counts, press or sales figures. Don't invent them.
- The terms, privacy and returns pages are drafts that haven't been checked.

## Product Principles

1. **A luxury house, from the first screen.** Every customer surface should hold up next to the big jewelry and
   fashion houses, at their level of care. It should look like Orbelle and like nobody else.
2. **Quality and trust are the proof.** 925 silver, made by hand in Tunisia, checked before shipping, boxed with a
   card, paid on delivery. Only say what is true; nothing is claimed until it is real. The jeweler stays private.
3. **Two buyers, one store.** Every surface works for someone choosing for themselves and for someone choosing a gift.
4. **Take the risk out of buying online.** Paying on delivery, confirmation on WhatsApp and totals with delivery
   included are always easy to find.
5. **Three languages, all first-class.** French, Arabic (right to left) and English. Nothing ships in only one of
   them.
6. **The back office serves the order flow.** Staff tools are judged by how quickly an order gets confirmed and
   shipped.

## Accessibility & Inclusion

The store's own accessibility page promises that anyone can choose and order on the site with a keyboard or a screen
reader. It also offers WhatsApp as an alternative. Arabic pages are right to left and must work fully in that
direction.
