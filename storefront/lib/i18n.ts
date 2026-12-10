import { home } from "./home-copy";
import type { Category, Product } from "./types";

export const LANGS = ["fr", "tn", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_LABEL: Record<Lang, string> = { fr: "FR", tn: "تونسي", en: "EN" };
export const HTML_LANG: Record<Lang, string> = { fr: "fr-TN", tn: "ar-TN", en: "en" };
export const toLang = (value: string | undefined): Lang => LANGS.find((l) => l === value) ?? "fr";

const fr = {
  skip: "Aller au contenu", menu: "Menu", allJewelry: "Tous les bijoux",
  metaTitle: "Orbelle, joaillerie à Tunis", metaDescription: "Bijoux en argent 925 façonnés à la main en Tunisie. Livraison partout en Tunisie, paiement à la livraison.",
  day: "j", soldOut: "Épuisé", added: "Ajouté", chooseSize: "Choisir la taille", now: "Maintenant", was: "avant",
  save: "Ajouter aux favoris : ", pieces: "pièces", piece: "pièce", sortBy: "Trier par",
  sorts: { featured: "Sélection", newest: "Nouveautés", "price-asc": "Prix croissant", "price-desc": "Prix décroissant" },
  filter: "Filtrer", metal: "Métal", stone: "Pierre", price: "Prix", from: "De", to: "À", apply: "Appliquer",
  resultsFor: "Résultats pour", nothing: "Aucune pièce ne correspond pour l’instant.", clear: "Effacer les filtres",
  previous: "Précédent", next: "Suivant", page: "Page", of: "sur",
  tags: { new: "Nouveautés", her: "Pour elle", him: "Pour lui", hearts: "Cœurs", hoops: "Créoles", layering: "Superposition", initials: "Initiales" },
  size: "Taille", sizeGuide: "Guide des tailles", pickSize: "Choisissez d’abord une taille.", addedLong: "Ajouté à votre panier.", viewCart: "Voir le panier", limit: "Votre panier contient déjà tout le stock.",
  onlyLeft: "Plus que {x} en stock.", youMayLike: "À découvrir aussi", image: "Image",
  cartEmpty: "Votre panier est vide.", browse: "Découvrir les bijoux", remove: "Retirer", more: "Ajouter une pièce", less: "Retirer une pièce",
  gone: "Cette pièce n’est plus disponible. Retirez-la pour continuer.", tooMany: "Il n’en reste que {x}. Réduisez la quantité pour continuer.",
  subtotal: "Sous-total", delivery: "Livraison", free: "Offerte", total: "Total", untilFree: "Plus que {x} pour la livraison offerte.", checkout: "Commander",
  yourOrder: "Votre commande", placeOrder: "Confirmer la commande", placing: "Envoi en cours…", payNote: "Vous payez à la livraison. Nous confirmons la commande par téléphone ou WhatsApp avant l’envoi.",
  fields: { customerName: "Nom et prénom", phone: "Téléphone", address: "Adresse", city: "Gouvernorat", email: "E-mail (facultatif)", note: "Note : gravure, taille, message pour la carte (facultatif)" },
  required: { customerName: "Indiquez votre nom et prénom.", phone: "Indiquez un numéro à 8 chiffres.", address: "Indiquez votre adresse.", city: "Choisissez votre gouvernorat.", email: "Vérifiez l’adresse e-mail.", note: "La note est trop longue." },
  choose: "Choisir", orderConflict: "Une pièce de votre panier a changé ou n’est plus disponible. Vérifiez votre panier, puis réessayez.", orderFailed: "La commande n’est pas partie. Réessayez dans un instant.",
  thanks: "Merci, votre commande est enregistrée", orderNumber: "Numéro de commande", thanksBody: "Gardez ce numéro. Nous vous contactons bientôt pour confirmer la livraison.", noOrder: "Aucune commande récente", noOrderBody: "Le détail n’apparaît que dans l’onglet où vous avez commandé.", keepBrowsing: "Continuer mes achats",
  wishEmpty: "Touchez le cœur d’une pièce pour la retrouver ici.", wishGone: "Vos favoris ne sont pas disponibles en ce moment.",
  track: "Suivre ma commande", trackIntro: "Entrez le numéro reçu après l’achat et le téléphone utilisé pour commander.", trackButton: "Voir ma commande", trackFailed: "Aucune commande ne correspond à ce numéro et à ce téléphone.", status: "État",
  statuses: { NEW: "Reçue, à confirmer", CONFIRMED: "Confirmée, en préparation", SHIPPED: "En route", DELIVERED: "Livrée", CANCELLED: "Annulée" },
  joined: "Bienvenue dans le Cercle.", joinFailed: "Vérifiez votre adresse e-mail, puis réessayez.",
  notFound: "Page introuvable", notFoundBody: "Cette pièce a peut-être trouvé preneur.", crashed: "La boutique ne s’est pas chargée", crashedBody: "Le problème vient de chez nous. Réessayez dans un instant.", reload: "Recharger",
  writeUs: "Écrire sur WhatsApp",
};

type Copy = typeof fr;

const en: Copy = {
  skip: "Skip to content", menu: "Menu", allJewelry: "All jewelry",
  metaTitle: "Orbelle, jewelry in Tunis", metaDescription: "Sterling silver jewelry handcrafted in Tunisia. Delivery across Tunisia, pay on delivery.",
  day: "d", soldOut: "Sold out", added: "Added", chooseSize: "Choose a size", now: "Now", was: "was",
  save: "Add to wishlist: ", pieces: "pieces", piece: "piece", sortBy: "Sort by",
  sorts: { featured: "Featured", newest: "Newest", "price-asc": "Price, low to high", "price-desc": "Price, high to low" },
  filter: "Filter", metal: "Metal", stone: "Stone", price: "Price", from: "From", to: "To", apply: "Apply",
  resultsFor: "Results for", nothing: "Nothing matches that yet.", clear: "Clear filters",
  previous: "Previous", next: "Next", page: "Page", of: "of",
  tags: { new: "New in", her: "For her", him: "For him", hearts: "Hearts", hoops: "Hoops", layering: "Layering", initials: "Initials" },
  size: "Size", sizeGuide: "Size guide", pickSize: "Choose a size first.", addedLong: "Added to your bag.", viewCart: "View bag", limit: "Your bag already has all the stock we have.",
  onlyLeft: "Only {x} left in stock.", youMayLike: "You may also like", image: "Image",
  cartEmpty: "Your bag is empty.", browse: "Browse jewelry", remove: "Remove", more: "Add one", less: "Remove one",
  gone: "This piece is no longer available. Remove it to continue.", tooMany: "Only {x} left. Lower the quantity to continue.",
  subtotal: "Subtotal", delivery: "Delivery", free: "Free", total: "Total", untilFree: "{x} more for free delivery.", checkout: "Check out",
  yourOrder: "Your order", placeOrder: "Place order", placing: "Placing order…", payNote: "You pay on delivery. We confirm the order by phone or WhatsApp before it ships.",
  fields: { customerName: "Full name", phone: "Phone", address: "Address", city: "Governorate", email: "Email (optional)", note: "Note: engraving, size, message for the card (optional)" },
  required: { customerName: "Enter your full name.", phone: "Enter an 8-digit phone number.", address: "Enter your address.", city: "Choose your governorate.", email: "Check the email address.", note: "The note is too long." },
  choose: "Choose", orderConflict: "Something in your bag changed or is no longer available. Check your bag, then try again.", orderFailed: "Your order wasn’t placed. Try again in a moment.",
  thanks: "Thank you, your order is in", orderNumber: "Order number", thanksBody: "Keep this number. We’ll contact you soon to confirm delivery.", noOrder: "No recent order", noOrderBody: "Order details only show in the tab where you checked out.", keepBrowsing: "Keep browsing",
  wishEmpty: "Tap the heart on any piece to find it here.", wishGone: "Your saved pieces aren’t available right now.",
  track: "Track my order", trackIntro: "Enter the number you received after your purchase and the phone you ordered with.", trackButton: "Show my order", trackFailed: "No order matches that number and phone.", status: "Status",
  statuses: { NEW: "Received, to be confirmed", CONFIRMED: "Confirmed, being prepared", SHIPPED: "On its way", DELIVERED: "Delivered", CANCELLED: "Cancelled" },
  joined: "Welcome to the Circle.", joinFailed: "Check your email address, then try again.",
  notFound: "Page not found", notFoundBody: "This piece may have found its owner.", crashed: "The store didn’t load", crashedBody: "The problem is on our side. Try again in a moment.", reload: "Reload",
  writeUs: "Write on WhatsApp",
};

const tn: Copy = {
  skip: "امشي للمحتوى", menu: "القائمة", allJewelry: "البيجوات الكل",
  metaTitle: "Orbelle، بيجوات في تونس", metaDescription: "بيجوات فضة 925 مخدومة باليد في تونس. توصيل لكل تونس، وتخلّص كي توصلك.",
  day: "يوم", soldOut: "وفى", added: "تزاد", chooseSize: "اختار القياس", now: "توّة", was: "قبل",
  save: "زيد للمفضّلة: ", pieces: "قطع", piece: "قطعة", sortBy: "رتّب حسب",
  sorts: { featured: "اختيارنا", newest: "الجديد", "price-asc": "السوم من الأرخص", "price-desc": "السوم من الأغلى" },
  filter: "صفّي", metal: "المعدن", stone: "الحجرة", price: "السوم", from: "من", to: "إلى", apply: "طبّق",
  resultsFor: "نتائج", nothing: "ما لقينا حتى قطعة هكّا.", clear: "نحّي التصفية",
  previous: "اللي قبل", next: "اللي بعد", page: "صفحة", of: "من",
  tags: { new: "جديد", her: "ليها", him: "ليه", hearts: "قلوب", hoops: "دواير", layering: "تركيب", initials: "حروف" },
  size: "القياس", sizeGuide: "دليل القياسات", pickSize: "اختار القياس قبل.", addedLong: "تزاد للسلّة.", viewCart: "شوف السلّة", limit: "السلّة فيها الستوك الكل.",
  onlyLeft: "مازال كان {x}.", youMayLike: "ينجّم يعجبك زادة", image: "تصويرة",
  cartEmpty: "السلّة فارغة.", browse: "اكتشف البيجوات", remove: "نحّي", more: "زيد وحدة", less: "نقّص وحدة",
  gone: "القطعة هاذي ماعادش موجودة. نحّيها باش تكمّل.", tooMany: "مازال كان {x}. نقّص باش تكمّل.",
  subtotal: "المجموع قبل التوصيل", delivery: "التوصيل", free: "بلاش", total: "المجموع", untilFree: "مازال {x} والتوصيل بلاش.", checkout: "كمّل الكوموند",
  yourOrder: "الكوموند متاعك", placeOrder: "أكّد الكوموند", placing: "قاعدين نبعثو…", payNote: "تخلّص كي توصلك. نأكدو معاك بالتليفون ولا الواتساب قبل ما نبعثو.",
  fields: { customerName: "الاسم واللقب", phone: "التليفون", address: "العنوان", city: "الولاية", email: "الإيميل (كان تحب)", note: "ملاحظة: نقش، قياس، كلمة للكارت (كان تحب)" },
  required: { customerName: "اكتب اسمك ولقبك.", phone: "اكتب نومرو فيه 8 أرقام.", address: "اكتب العنوان.", city: "اختار الولاية.", email: "ثبّت في الإيميل.", note: "الملاحظة طويلة برشا." },
  choose: "اختار", orderConflict: "فما قطعة في السلّة تبدلت ولا وفات. ثبّت في السلّة وعاود.", orderFailed: "الكوموند ما مشاتش. عاود بعد شوية.",
  thanks: "يعيشك، الكوموند وصلتنا", orderNumber: "نومرو الكوموند", thanksBody: "خلّي النومرو عندك. باش نكلموك قريب نأكدو التوصيل.", noOrder: "ما فماش كوموند جديدة", noOrderBody: "التفاصيل تظهر كان في الصفحة اللي كومنديت منها.", keepBrowsing: "كمّل التسوّق",
  wishEmpty: "انزل على القلب باش تلقى القطعة هنا.", wishGone: "القطع اللي حفظتهم موش موجودين توّة.",
  track: "تبّع الكوموند", trackIntro: "اكتب نومرو الكوموند والتليفون اللي كومنديت بيه.", trackButton: "شوف الكوموند", trackFailed: "ما لقيناش كوموند بالنومرو والتليفون هاذم.", status: "الحالة",
  statuses: { NEW: "وصلتنا، باش نأكدوها", CONFIRMED: "مأكدة، قاعدين نحضّرو فيها", SHIPPED: "في الثنية", DELIVERED: "وصلت", CANCELLED: "تبطلت" },
  joined: "مرحبا بيك في الدايرة.", joinFailed: "ثبّت في الإيميل وعاود.",
  notFound: "الصفحة موش موجودة", notFoundBody: "ينجم يكون القطعة هاذي لقات مولاها.", crashed: "الحانوت ما تحلّش", crashedBody: "المشكلة من عندنا. عاود بعد شوية.", reload: "عاود حلّ",
  writeUs: "ابعثلنا على الواتساب",
};

const copy: Record<Lang, Copy> = { fr, tn, en };

/** Everything the site says in one language. */
export const dictionary = (lang: Lang) => ({ ...copy[lang], home: home[lang] });
export type Dictionary = ReturnType<typeof dictionary>;

export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** "129 DT", "129 TND" or "129 د.ت". */
export const money = (amount: number, lang: Lang) =>
  `${amount.toLocaleString(lang === "en" ? "en-US" : "fr-FR", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })} ${home[lang].cur}`;

export const longDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "tn" ? "ar-TN-u-nu-latn" : lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", timeZone: "UTC" });

type Named = Pick<Product, "name" | "nameTn" | "nameEn">;
export const nameOf = (item: Named | Category, lang: Lang) => (lang === "tn" && item.nameTn) || (lang === "en" && item.nameEn) || item.name;
export const taglineOf = (c: Category, lang: Lang) => (lang === "tn" && c.taglineTn) || (lang === "en" && c.taglineEn) || c.tagline;
export const descriptionOf = (p: Product, lang: Lang) => (lang === "tn" && p.descriptionTn) || (lang === "en" && p.descriptionEn) || p.description;

/** Metals and stones are typed once in the back office; the usual ones are translated here, others show as typed. */
const MATERIALS: Record<string, [string, string, string]> = {
  "Argent 925": ["Argent 925", "فضة 925", "Sterling silver"],
  "Argent doré": ["Argent doré", "فضة مذهّبة", "Gold-plated silver"],
  None: ["Sans pierre", "بلاش حجرة", "No stone"],
  Zircon: ["Zircon", "زيركون", "Zircon"],
  Perle: ["Perle", "جوهر", "Pearl"],
};
export const material = (value: string, lang: Lang) => MATERIALS[value]?.[LANGS.indexOf(lang)] ?? value;

/** Saved in French on the order; shown in Arabic script in Tunisian. */
export const GOVERNORATES: [string, string][] = [
  ["Ariana", "أريانة"], ["Béja", "باجة"], ["Ben Arous", "بن عروس"], ["Bizerte", "بنزرت"], ["Gabès", "قابس"], ["Gafsa", "قفصة"],
  ["Jendouba", "جندوبة"], ["Kairouan", "القيروان"], ["Kasserine", "القصرين"], ["Kébili", "قبلي"], ["Le Kef", "الكاف"], ["Mahdia", "المهدية"],
  ["La Manouba", "منوبة"], ["Médenine", "مدنين"], ["Monastir", "المنستير"], ["Nabeul", "نابل"], ["Sfax", "صفاقس"], ["Sidi Bouzid", "سيدي بوزيد"],
  ["Siliana", "سليانة"], ["Sousse", "سوسة"], ["Tataouine", "تطاوين"], ["Tozeur", "توزر"], ["Tunis", "تونس"], ["Zaghouan", "زغوان"],
];
