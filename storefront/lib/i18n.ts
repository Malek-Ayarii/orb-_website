import { home } from "./home-copy";
import type { Category, Product } from "./types";

export const LANGS = ["fr", "ar", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_LABEL: Record<Lang, string> = { fr: "FR", ar: "العربية", en: "EN" };
export const HTML_LANG: Record<Lang, string> = { fr: "fr-TN", ar: "ar", en: "en" };
export const toLang = (value: string | undefined): Lang =>
  value === "tn" ? "ar" : (LANGS.find((l) => l === value) ?? "fr");

const fr = {
  skip: "Aller au contenu", menu: "Menu", allJewelry: "Tous les bijoux",
  metaTitle: "Orbelle, joaillerie à Tunis", metaDescription: "Bijoux en argent 925 façonnés à la main en Tunisie. Livraison partout en Tunisie, paiement à la livraison.",
  day: "j", soldOut: "Épuisé", added: "Ajouté", chooseSize: "Choisir la taille", now: "Maintenant", was: "avant",
  save: "Ajouter aux favoris : ", unsave: "Retirer des favoris : ", pieces: "pièces", piece: "pièce", sortBy: "Trier par",
  sorts: { featured: "Sélection", newest: "Nouveautés", "price-asc": "Prix croissant", "price-desc": "Prix décroissant" },
  filter: "Filtrer", metal: "Métal", stone: "Pierre", price: "Prix", from: "De", to: "À", apply: "Appliquer",
  resultsFor: "Résultats pour", nothing: "Aucune pièce ne correspond pour l’instant.", clear: "Effacer les filtres",
  previous: "Précédent", next: "Suivant", page: "Page", of: "sur",
  tags: { new: "Nouveautés", her: "Pour elle", him: "Pour lui", hearts: "Cœurs", hoops: "Créoles", layering: "Superposition", initials: "Initiales" },
  size: "Taille", sizeGuide: "Guide des tailles", pickSize: "Choisissez d’abord une taille.", addedLong: "Ajouté à votre panier.", viewCart: "Voir le panier", limit: "Votre panier contient déjà tout le stock.",
  onlyLeft: "Disponibles : {x}.", youMayLike: "À découvrir aussi", image: "Image",
  cartEmpty: "Votre panier est vide.", browse: "Découvrir les bijoux", remove: "Retirer", more: "Ajouter une pièce", less: "Retirer une pièce",
  gone: "Cette pièce n’est plus disponible. Retirez-la pour continuer.", tooMany: "Il n’en reste que {x}. Réduisez la quantité pour continuer.",
  subtotal: "Sous-total", delivery: "Livraison", free: "Offerte", total: "Total", untilFree: "Plus que {x} pour la livraison offerte.", checkout: "Commander",
  yourOrder: "Votre commande", placeOrder: "Confirmer la commande", placing: "Envoi en cours…", payNote: "Vous payez à la livraison. Nous confirmons la commande par téléphone ou WhatsApp avant l’envoi.", phoneHint: "8 chiffres, par exemple 20 123 456", sep: ", ",
  fields: { customerName: "Nom et prénom", phone: "Téléphone", address: "Adresse", city: "Gouvernorat", email: "E-mail (facultatif)", note: "Message pour la carte (facultatif)" },
  required: { customerName: "Indiquez votre nom et prénom.", phone: "Indiquez un numéro à 8 chiffres.", address: "Indiquez votre adresse.", city: "Choisissez votre gouvernorat.", email: "Vérifiez l’adresse e-mail.", note: "Le message est trop long." },
  choose: "Choisir", orderConflict: "Une pièce de votre panier a changé ou n’est plus disponible. Vérifiez votre panier, puis réessayez.", orderFailed: "La commande n’est pas partie. Réessayez dans un instant.",
  separately: "Les mêmes pièces achetées séparément : {x}.", backToBag: "Retour au panier", giftOption: "C’est un cadeau", giftOptionHint: "Aucun prix ne figure dans le colis.", otherRecipient: "Livrer à une autre personne", otherRecipientHint: "Le paiement se fait à la livraison : c’est la personne qui reçoit le colis qui paie.",
  recipientName: "Nom de la personne qui reçoit", recipientPhone: "Son téléphone", recipientMissing: { recipientName: "Indiquez son nom.", recipientPhone: "Indiquez un numéro à 8 chiffres." },
  yourDetails: "Vos coordonnées", deliverTo: "Livraison", removed: "{x} est retiré du panier.", undo: "Annuler", summaryToggle: "Votre commande : {x}",
  sizeUnsure: "Vous ne connaissez pas la taille ?", sizeUnsureBody: "Entre deux tailles, prenez la plus grande. Une taille à changer après réception ? Écrivez-nous et nous trouvons la solution ensemble.", sizeSlim: "Anneau fin", sizeWide: "Anneau large",
  copy: "Copier le numéro", copied: "Numéro copié", nextTitle: "La suite", nextSteps: ["Nous vous appelons ou vous écrivons sur WhatsApp pour confirmer.", "Votre commande est emballée dans son écrin, avec sa carte.", "Vous payez au livreur, à la réception."], trackOrder: "Suivre la commande",
  thanks: "Merci, votre commande est enregistrée", orderNumber: "Numéro de commande", thanksBody: "Gardez ce numéro pour suivre votre commande. Nous vous appelons ou vous écrivons sur WhatsApp pour la confirmer avant l’envoi.", noOrder: "Aucune commande récente", noOrderBody: "Le détail n’apparaît que dans l’onglet où vous avez commandé.", keepBrowsing: "Continuer mes achats",
  wishEmpty: "Touchez le cœur d’une pièce pour la retrouver ici.", wishGone: "Vos favoris ne sont pas disponibles en ce moment.",
  track: "Suivre ma commande", trackIntro: "Entrez le numéro reçu après l’achat et le téléphone utilisé pour commander.", trackButton: "Voir ma commande", trackHint: "Il commence par ORB- et s’affiche après la commande.", trackFailed: "Aucune commande ne correspond. Vérifiez le numéro et le téléphone utilisé pour commander.", contactUs: "Nous contacter", status: "État",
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
  save: "Add to wishlist: ", unsave: "Remove from wishlist: ", pieces: "pieces", piece: "piece", sortBy: "Sort by",
  sorts: { featured: "Featured", newest: "Newest", "price-asc": "Price, low to high", "price-desc": "Price, high to low" },
  filter: "Filter", metal: "Metal", stone: "Stone", price: "Price", from: "From", to: "To", apply: "Apply",
  resultsFor: "Results for", nothing: "Nothing matches that yet.", clear: "Clear filters",
  previous: "Previous", next: "Next", page: "Page", of: "of",
  tags: { new: "New in", her: "For her", him: "For him", hearts: "Hearts", hoops: "Hoops", layering: "Layering", initials: "Initials" },
  size: "Size", sizeGuide: "Size guide", pickSize: "Choose a size first.", addedLong: "Added to your bag.", viewCart: "View bag", limit: "Your bag already has all the stock we have.",
  onlyLeft: "Available: {x}.", youMayLike: "You may also like", image: "Image",
  cartEmpty: "Your bag is empty.", browse: "Browse jewelry", remove: "Remove", more: "Add one", less: "Remove one",
  gone: "This piece is no longer available. Remove it to continue.", tooMany: "Only {x} left. Lower the quantity to continue.",
  subtotal: "Subtotal", delivery: "Delivery", free: "Free", total: "Total", untilFree: "{x} more for free delivery.", checkout: "Check out",
  yourOrder: "Your order", placeOrder: "Place order", placing: "Placing order…", payNote: "You pay on delivery. We confirm the order by phone or WhatsApp before it ships.", phoneHint: "8 digits, for example 20 123 456", sep: ", ",
  fields: { customerName: "Full name", phone: "Phone", address: "Address", city: "Governorate", email: "Email (optional)", note: "Message for the card (optional)" },
  required: { customerName: "Enter your full name.", phone: "Enter an 8-digit phone number.", address: "Enter your address.", city: "Choose your governorate.", email: "Check the email address.", note: "The message is too long." },
  choose: "Choose", orderConflict: "Something in your bag changed or is no longer available. Check your bag, then try again.", orderFailed: "Your order wasn’t placed. Try again in a moment.",
  separately: "The same pieces bought separately: {x}.", backToBag: "Back to bag", giftOption: "It’s a gift", giftOptionHint: "No prices go in the parcel.", otherRecipient: "Deliver to someone else", otherRecipientHint: "Payment is on delivery: the person who receives the parcel pays.",
  recipientName: "Name of the person receiving it", recipientPhone: "Their phone", recipientMissing: { recipientName: "Enter their name.", recipientPhone: "Enter an 8-digit phone number." },
  yourDetails: "Your details", deliverTo: "Delivery", removed: "{x} was removed from your bag.", undo: "Undo", summaryToggle: "Your order: {x}",
  sizeUnsure: "Not sure of the size?", sizeUnsureBody: "Between two sizes, take the larger one. Need another size once it arrives? Write to us and we’ll sort it out together.", sizeSlim: "Slim band", sizeWide: "Wide band",
  copy: "Copy the number", copied: "Number copied", nextTitle: "What happens next", nextSteps: ["We call you or write on WhatsApp to confirm.", "Your order is packed in its box, with its card.", "You pay the courier when it arrives."], trackOrder: "Track the order",
  thanks: "Thank you, your order is in", orderNumber: "Order number", thanksBody: "Keep this number to track your order. We’ll call you or write on WhatsApp to confirm it before it ships.", noOrder: "No recent order", noOrderBody: "Order details only show in the tab where you checked out.", keepBrowsing: "Keep browsing",
  wishEmpty: "Tap the heart on any piece to find it here.", wishGone: "Your saved pieces aren’t available right now.",
  track: "Track my order", trackIntro: "Enter the number you received after your purchase and the phone you ordered with.", trackButton: "Show my order", trackHint: "It starts with ORB- and shows after you order.", trackFailed: "No order matches. Check the number and the phone you ordered with.", contactUs: "Contact us", status: "Status",
  statuses: { NEW: "Received, to be confirmed", CONFIRMED: "Confirmed, being prepared", SHIPPED: "On its way", DELIVERED: "Delivered", CANCELLED: "Cancelled" },
  joined: "Welcome to the Circle.", joinFailed: "Check your email address, then try again.",
  notFound: "Page not found", notFoundBody: "This piece may have found its owner.", crashed: "The store didn’t load", crashedBody: "The problem is on our side. Try again in a moment.", reload: "Reload",
  writeUs: "Write on WhatsApp",
};

const ar: Copy = {
  skip: "الانتقال إلى المحتوى", menu: "القائمة", allJewelry: "جميع المجوهرات",
  metaTitle: "Orbelle، مجوهرات في تونس", metaDescription: "مجوهرات من الفضة عيار 925 مصنوعة يدوياً في تونس. توصيل إلى جميع أنحاء تونس والدفع عند الاستلام.",
  day: "يوم", soldOut: "نفد المخزون", added: "أُضيف", chooseSize: "اختر المقاس", now: "الآن", was: "سابقاً",
  save: "إضافة إلى المفضّلة: ", unsave: "إزالة من المفضّلة: ", pieces: "قطع", piece: "قطعة", sortBy: "ترتيب حسب",
  sorts: { featured: "مختاراتنا", newest: "الأحدث", "price-asc": "السعر: من الأقل إلى الأعلى", "price-desc": "السعر: من الأعلى إلى الأقل" },
  filter: "تصفية", metal: "المعدن", stone: "الحجر", price: "السعر", from: "من", to: "إلى", apply: "تطبيق",
  resultsFor: "نتائج البحث عن", nothing: "لا توجد قطع مطابقة حالياً.", clear: "مسح التصفية",
  previous: "السابق", next: "التالي", page: "صفحة", of: "من",
  tags: { new: "جديدنا", her: "لها", him: "له", hearts: "قلوب", hoops: "أقراط دائرية", layering: "تنسيق الطبقات", initials: "أحرف" },
  size: "المقاس", sizeGuide: "دليل المقاسات", pickSize: "يُرجى اختيار المقاس أولاً.", addedLong: "أُضيفت القطعة إلى سلّتك.", viewCart: "عرض السلة", limit: "تحتوي سلّتك بالفعل على كامل الكمية المتوفّرة.",
  onlyLeft: "المتوفّر: {x}.", youMayLike: "قد يعجبك أيضاً", image: "صورة",
  cartEmpty: "سلّتك فارغة.", browse: "تصفّح المجوهرات", remove: "إزالة", more: "إضافة قطعة", less: "إنقاص قطعة",
  gone: "لم تعد هذه القطعة متوفّرة. أزلها للمتابعة.", tooMany: "لم يتبقَّ سوى {x}. يُرجى تقليل الكمية للمتابعة.",
  subtotal: "المجموع الفرعي", delivery: "التوصيل", free: "مجاني", total: "المجموع", untilFree: "تبقّى {x} للحصول على توصيل مجاني.", checkout: "إتمام الطلب",
  yourOrder: "طلبك", placeOrder: "تأكيد الطلب", placing: "جارٍ إرسال الطلب…", payNote: "الدفع عند الاستلام. نؤكّد الطلب معك عبر الهاتف أو واتساب قبل الشحن.", phoneHint: "8 أرقام، مثلاً 20 123 456", sep: "، ",
  fields: { customerName: "الاسم واللقب", phone: "الهاتف", address: "العنوان", city: "الولاية", email: "البريد الإلكتروني (اختياري)", note: "رسالة للبطاقة (اختياري)" },
  required: { customerName: "يُرجى إدخال الاسم واللقب.", phone: "يُرجى إدخال رقم هاتف من 8 أرقام.", address: "يُرجى إدخال العنوان.", city: "يُرجى اختيار الولاية.", email: "يُرجى التحقّق من البريد الإلكتروني.", note: "الرسالة طويلة جداً." },
  choose: "اختر", orderConflict: "تغيّرت إحدى القطع في سلّتك أو لم تعد متوفّرة. راجع سلّتك ثم حاول مجدّداً.", orderFailed: "لم يتم إرسال الطلب. حاول مجدّداً بعد قليل.",
  separately: "سعر القطع نفسها عند شرائها منفردة: {x}.", backToBag: "العودة إلى السلة", giftOption: "هذه هدية", giftOptionHint: "لن يظهر أي سعر داخل الطرد.", otherRecipient: "التوصيل إلى شخص آخر", otherRecipientHint: "الدفع عند الاستلام: الشخص الذي يستلم الطرد هو من يدفع.",
  recipientName: "اسم المستلم", recipientPhone: "رقم هاتفه", recipientMissing: { recipientName: "يُرجى إدخال اسم المستلم.", recipientPhone: "يُرجى إدخال رقم هاتف من 8 أرقام." },
  yourDetails: "بياناتك", deliverTo: "التوصيل", removed: "تمت إزالة {x} من السلة.", undo: "تراجع", summaryToggle: "طلبك: {x}",
  sizeUnsure: "لست متأكداً من المقاس؟", sizeUnsureBody: "بين مقاسين، اختر الأكبر. هل تحتاج إلى تبديل المقاس بعد الاستلام؟ راسلنا وسنجد الحل معاً.", sizeSlim: "خاتم رفيع", sizeWide: "خاتم عريض",
  copy: "نسخ الرقم", copied: "تم نسخ الرقم", nextTitle: "الخطوات التالية", nextSteps: ["نتصل بك أو نراسلك عبر واتساب لتأكيد الطلب.", "يُجهّز طلبك في علبته الأنيقة مع بطاقته.", "تدفع لمندوب التوصيل عند الاستلام."], trackOrder: "تتبّع الطلب",
  thanks: "شكراً لك، تم تسجيل طلبك", orderNumber: "رقم الطلب", thanksBody: "احتفظ بهذا الرقم لتتبّع طلبك. سنتصل بك أو نراسلك عبر واتساب لتأكيده قبل الشحن.", noOrder: "لا يوجد طلب حديث", noOrderBody: "تظهر تفاصيل الطلب فقط في علامة التبويب التي أتممت فيها الشراء.", keepBrowsing: "متابعة التسوّق",
  wishEmpty: "انقر على رمز القلب لأي قطعة لتجدها هنا.", wishGone: "القطع المحفوظة غير متوفّرة حالياً.",
  track: "تتبّع طلبي", trackIntro: "أدخل رقم الطلب الذي تلقّيته بعد الشراء ورقم الهاتف المستخدم في الطلب.", trackButton: "عرض طلبي", trackHint: "يبدأ بـ ORB- ويظهر بعد إتمام الطلب.", trackFailed: "لا يوجد طلب مطابق. تحقّق من الرقم ورقم الهاتف المستخدم في الطلب.", contactUs: "اتصل بنا", status: "الحالة",
  statuses: { NEW: "تم الاستلام، بانتظار التأكيد", CONFIRMED: "مؤكّد، قيد التحضير", SHIPPED: "في الطريق", DELIVERED: "تم التوصيل", CANCELLED: "ملغى" },
  joined: "أهلاً بك في دائرة Orbelle.", joinFailed: "تحقّق من بريدك الإلكتروني ثم حاول مجدّداً.",
  notFound: "الصفحة غير موجودة", notFoundBody: "ربما وجدت هذه القطعة صاحبها بالفعل.", crashed: "تعذّر تحميل المتجر", crashedBody: "حدث خلل من جهتنا. حاول مجدّداً بعد قليل.", reload: "إعادة التحميل",
  writeUs: "راسلنا عبر واتساب",
};

const copy: Record<Lang, Copy> = { fr, ar, en };

/** Everything the site says in one language. */
export const dictionary = (lang: Lang) => ({ ...copy[lang], home: home[lang] });
export type Dictionary = ReturnType<typeof dictionary>;

export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** "129 DT", "129 TND" or "129 د.ت". */
export const money = (amount: number, lang: Lang) =>
  `${amount.toLocaleString(lang === "en" ? "en-US" : "fr-FR", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 })} ${home[lang].cur}`;

export const longDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", timeZone: "UTC" });

export const arabicMonths = (n: number) =>
  n === 1 ? "شهر واحد" : n === 2 ? "شهرين" : n >= 3 && n <= 10 ? `${n} أشهر` : `${n} شهراً`;

export const countPieces = (total: number, lang: Lang, t: Pick<Copy, "piece" | "pieces">) =>
  lang === "ar"
    ? total === 2 ? "قطعتان" : `${total} ${total >= 3 && total <= 10 ? t.pieces : t.piece}`
    : `${total} ${total === 1 ? t.piece : t.pieces}`;

type Named = Pick<Product, "name" | "nameTn" | "nameEn">;
export const nameOf = (item: Named | Category, lang: Lang) => (lang === "ar" && item.nameTn) || (lang === "en" && item.nameEn) || item.name;
export const taglineOf = (c: Category, lang: Lang) => (lang === "ar" && c.taglineTn) || (lang === "en" && c.taglineEn) || c.tagline;
export const descriptionOf = (p: Product, lang: Lang) => (lang === "ar" && p.descriptionTn) || (lang === "en" && p.descriptionEn) || p.description;

/** Metals and stones are typed once in the back office; the usual ones are translated here, others show as typed. */
const MATERIALS: Record<string, [string, string, string]> = {
  "Argent 925": ["Argent 925", "فضة 925", "Sterling silver"],
  "Argent doré": ["Argent doré", "فضة مطلية بالذهب", "Gold-plated silver"],
  None: ["Sans pierre", "بدون حجر", "No stone"],
  Zircon: ["Zircon", "زيركون", "Zircon"],
  Perle: ["Perle", "لؤلؤ", "Pearl"],
};
export const material = (value: string, lang: Lang) => MATERIALS[value]?.[LANGS.indexOf(lang)] ?? value;

/** Saved in French on the order; shown in Arabic script in Arabic. */
export const GOVERNORATES: [string, string][] = [
  ["Ariana", "أريانة"], ["Béja", "باجة"], ["Ben Arous", "بن عروس"], ["Bizerte", "بنزرت"], ["Gabès", "قابس"], ["Gafsa", "قفصة"],
  ["Jendouba", "جندوبة"], ["Kairouan", "القيروان"], ["Kasserine", "القصرين"], ["Kébili", "قبلي"], ["Le Kef", "الكاف"], ["Mahdia", "المهدية"],
  ["La Manouba", "منوبة"], ["Médenine", "مدنين"], ["Monastir", "المنستير"], ["Nabeul", "نابل"], ["Sfax", "صفاقس"], ["Sidi Bouzid", "سيدي بوزيد"],
  ["Siliana", "سليانة"], ["Sousse", "سوسة"], ["Tataouine", "تطاوين"], ["Tozeur", "توزر"], ["Tunis", "تونس"], ["Zaghouan", "زغوان"],
];
