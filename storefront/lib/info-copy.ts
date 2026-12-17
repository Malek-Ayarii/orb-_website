import type { Lang } from "./i18n";

/** Help and company pages. {fee}, {free} and {months} come from the store settings. A line starting with "## " is a heading. */
type Page = { title: string; body: string[] };

export const INFO: Record<string, Record<Lang, Page>> = {
  livraison: {
    fr: { title: "Livraison", body: ["Nous livrons partout en Tunisie.", "## Frais", "La livraison coûte {fee}. Elle est offerte dès {free} d’achat.", "## Paiement", "Vous payez à la réception. Avant l’envoi, nous confirmons la commande avec vous par téléphone ou sur WhatsApp.", "## Écrin", "Chaque commande part dans son écrin, avec une carte. Écrivez votre message dans le champ « Message pour la carte »."] },
    en: { title: "Delivery", body: ["We deliver across Tunisia.", "## Cost", "Delivery costs {fee}. It’s free on orders of {free} or more.", "## Payment", "You pay when it arrives. Before it ships, we confirm the order with you by phone or on WhatsApp.", "## Gift box", "Every order leaves in its box, with a card. Write your message in the “Message for the card” field."] },
    ar: { title: "التوصيل", body: ["نوصّل إلى جميع أنحاء تونس.", "## الرسوم", "تكلفة التوصيل {fee}. والتوصيل مجاني ابتداءً من {free} من المشتريات.", "## الدفع", "تدفع عند الاستلام. وقبل الشحن، نؤكّد الطلب معك عبر الهاتف أو واتساب.", "## العلبة", "يُرسل كل طلب في علبته مع بطاقة. اكتب رسالتك في حقل «رسالة للبطاقة»."] },
  },
  retours: {
    fr: { title: "Retours et échanges", body: ["Une taille à changer, une pièce qui ne convient pas ? Écrivez-nous avec votre numéro de commande et nous trouvons la solution ensemble.", "Gardez la pièce non portée, dans son écrin."] },
    en: { title: "Returns and exchanges", body: ["Need another size, or is a piece not right? Write to us with your order number and we’ll sort it out together.", "Keep the piece unworn, in its box."] },
    ar: { title: "الإرجاع والاستبدال", body: ["هل تحتاج إلى تبديل المقاس أو لم تكن القطعة مناسبة؟ راسلنا مع رقم طلبك وسنجد الحل معاً.", "يُرجى الاحتفاظ بالقطعة غير مرتداة وفي علبتها الأصلية."] },
  },
  tailles: {
    fr: { title: "Guide des tailles", body: ["La taille correspond au tour de votre doigt en millimètres.", "## Mesurer en une minute", "Enroulez une bande de papier autour du doigt, marquez l’endroit où elle se referme, puis mesurez la longueur. 60 mm, c’est une taille 60.", "## Bon à savoir", "Mesurez plutôt le soir : les doigts sont un peu plus fins le matin. Entre deux tailles, prenez la plus grande.", "Les bagues femme de la collection sont ajustables."] },
    en: { title: "Size guide", body: ["The size is the distance around your finger in millimetres.", "## Measure in a minute", "Wrap a strip of paper around your finger, mark where it meets, then measure the length. 60 mm is a size 60.", "## Good to know", "Measure in the evening: fingers are slightly slimmer in the morning. Between two sizes, take the larger one.", "The women’s rings in the collection are adjustable."] },
    ar: { title: "دليل المقاسات", body: ["المقاس هو محيط إصبعك بالمليمتر.", "## القياس في دقيقة", "لفّ شريطاً من الورق حول إصبعك، وحدّد موضع التقائه، ثم قِس الطول. 60 مم تعني مقاس 60.", "## معلومة مفيدة", "يُفضّل القياس في المساء؛ إذ تكون الأصابع أنحف قليلاً في الصباح. وبين مقاسين، اختر الأكبر.", "خواتم النساء في المجموعة قابلة للتعديل."] },
  },
  contact: {
    fr: { title: "Contact", body: ["Une question sur une taille, une pièce ou un cadeau ? Le plus simple, c’est WhatsApp.", "Pour une commande déjà passée, ayez votre numéro de commande sous la main."] },
    en: { title: "Contact", body: ["A question about a size, a piece or a gift? WhatsApp is easiest.", "For an order you’ve already placed, keep your order number at hand."] },
    ar: { title: "اتصل بنا", body: ["هل لديك سؤال حول مقاس أو قطعة أو هدية؟ واتساب هو الوسيلة الأسهل.", "بالنسبة لطلب سبق إرساله، يُرجى إحضار رقم الطلب."] },
  },
  histoire: {
    fr: { title: "Notre histoire", body: ["Orbelle est une maison de bijoux en argent, à Tunis.", "Chaque pièce est façonnée à la main en Tunisie, en argent 925. Nous dessinons peu de modèles, pensés pour être portés chaque jour et offerts pour longtemps."] },
    en: { title: "Our story", body: ["Orbelle is a house of silver jewelry in Tunis.", "Every piece is shaped by hand in Tunisia, in sterling silver. We design few models, meant to be worn every day and given for a long time."] },
    ar: { title: "قصّتنا", body: ["Orbelle دار مجوهرات من الفضة في تونس.", "تُصاغ كل قطعة يدوياً في تونس من الفضة عيار 925. نصمّم عدداً محدوداً من الموديلات، لتُرتدى كل يوم وتُهدى طويلاً."] },
  },
  atelier: {
    fr: { title: "L’atelier", body: ["Chaque pièce Orbelle est façonnée à la main en Tunisie, en argent 925.", "Nous dessinons peu de modèles, pensés pour être portés chaque jour.", "## Garantie {months} mois", "Chaque pièce est vérifiée avant l’envoi et garantie {months} mois."] },
    en: { title: "The studio", body: ["Every Orbelle piece is shaped by hand in Tunisia, in sterling silver.", "We design few models, meant to be worn every day.", "## {months}-month warranty", "Every piece is checked before it ships and covered for {months} months."] },
    ar: { title: "المشغل", body: ["تُصاغ كل قطعة من Orbelle يدوياً في تونس من الفضة عيار 925.", "نصمّم عدداً محدوداً من الموديلات، لتُرتدى كل يوم.", "## ضمان لمدة {months}", "تُفحص كل قطعة قبل الشحن وتشمل ضماناً لمدة {months}."] },
  },
  entretien: {
    fr: { title: "Entretien de l’argent", body: ["L’argent vit : il se patine à l’air, et il retrouve son éclat facilement.", "## Au quotidien", "Mettez vos bijoux après le parfum et la crème. Retirez-les avant la mer, la piscine et le ménage.", "## Pour les nettoyer", "Eau tiède, une goutte de savon doux, une brosse souple. Rincez, puis séchez avec un chiffon doux.", "## Pour les ranger", "Dans leur écrin ou une pochette fermée, chaque pièce à part."] },
    en: { title: "Silver care", body: ["Silver is alive: it darkens in the air, and its shine comes back easily.", "## Every day", "Put jewelry on after perfume and cream. Take it off before the sea, the pool and cleaning.", "## To clean it", "Lukewarm water, a drop of mild soap, a soft brush. Rinse, then dry with a soft cloth.", "## To store it", "In its box or a closed pouch, each piece on its own."] },
    ar: { title: "العناية بالفضة", body: ["الفضة معدن حيّ: قد يكتسب لوناً داكناً قليلاً مع الهواء، ويستعيد بريقه بسهولة.", "## في الحياة اليومية", "ارتدِ مجوهراتك بعد وضع العطر والكريم. وانزعها قبل البحر والمسبح وأعمال التنظيف.", "## لتنظيفها", "ماء فاتر، وقطرة من الصابون اللطيف، وفرشاة ناعمة. اشطفها ثم جفّفها بقطعة قماش ناعمة.", "## لحفظها", "في علبتها أو في كيس محكم الإغلاق، مع حفظ كل قطعة على حدة."] },
  },
  journal: {
    fr: { title: "Journal", body: ["Les premières histoires de l’atelier arrivent bientôt.", "Rejoignez le Cercle Orbelle, en bas de la page d’accueil, pour les lire en premier."] },
    en: { title: "Journal", body: ["The first stories from the studio are coming soon.", "Join the Orbelle Circle, at the bottom of the home page, to read them first."] },
    ar: { title: "المجلّة", body: ["القصص الأولى من المشغل قادمة قريباً.", "انضمّ إلى دائرة Orbelle في أسفل الصفحة الرئيسية لتكون أول من يقرأها."] },
  },
  confidentialite: {
    fr: { title: "Confidentialité", body: ["## Ce que nous gardons", "Quand vous commandez : votre nom, téléphone, adresse, e-mail si vous le donnez, et votre note. Quand vous rejoignez le Cercle : votre e-mail et votre langue.", "## Pourquoi", "Pour préparer et livrer votre commande, et pour vous écrire si vous l’avez demandé.", "## Sur votre appareil", "Votre panier, vos favoris et votre langue sont enregistrés dans votre navigateur. Le site n’utilise pas de cookies publicitaires.", "## Vos données", "Écrivez-nous pour les consulter, les corriger ou les supprimer."] },
    en: { title: "Privacy", body: ["## What we keep", "When you order: your name, phone, address, email if you give it, and your note. When you join the Circle: your email and language.", "## Why", "To prepare and deliver your order, and to write to you if you asked us to.", "## On your device", "Your bag, wishlist and language are saved in your browser. The site uses no advertising cookies.", "## Your data", "Write to us to see it, correct it or delete it."] },
    ar: { title: "الخصوصية", body: ["## ما نحتفظ به", "عند تقديم طلب: اسمك، ورقم هاتفك، وعنوانك، وبريدك الإلكتروني إن قدّمته، وملاحظتك. وعند الانضمام إلى الدائرة: بريدك الإلكتروني ولغتك.", "## لماذا", "لتجهيز طلبك وتوصيله، ولمراسلتك إذا طلبت ذلك.", "## على جهازك", "تُحفظ سلّتك ومفضّلتك ولغتك في متصفّحك. لا يستخدم الموقع ملفات تعريف ارتباط إعلانية.", "## بياناتك", "راسلنا للاطلاع عليها أو تصحيحها أو حذفها."] },
  },
  conditions: {
    fr: { title: "Conditions d’utilisation", body: ["## Commander", "Une commande devient ferme quand nous l’avons confirmée avec vous par téléphone ou sur WhatsApp.", "## Prix", "Les prix sont en dinars tunisiens. Le total affiché avant de confirmer comprend la livraison.", "## Disponibilité", "Les pièces sont faites à la main, en petites quantités. Si l’une vient à manquer, nous vous prévenons avant l’envoi."] },
    en: { title: "Terms of use", body: ["## Ordering", "An order is final once we have confirmed it with you by phone or on WhatsApp.", "## Prices", "Prices are in Tunisian dinars. The total shown before you confirm includes delivery.", "## Availability", "Pieces are made by hand in small numbers. If one runs out, we tell you before shipping."] },
    ar: { title: "شروط الاستخدام", body: ["## الطلب", "يصبح الطلب نهائياً بعد تأكيده معك عبر الهاتف أو واتساب.", "## الأسعار", "الأسعار بالدينار التونسي. والمجموع المعروض قبل التأكيد يشمل التوصيل.", "## التوفّر", "تُصنع القطع يدوياً بكميات محدودة. وإذا نفدت إحداها، نُعلمك بذلك قبل الشحن."] },
  },
  accessibilite: {
    fr: { title: "Accessibilité", body: ["Nous voulons que chacun puisse choisir et commander sur ce site, y compris au clavier ou avec un lecteur d’écran.", "Quelque chose vous bloque ? Dites-nous où, nous le corrigeons. Vous pouvez aussi commander directement sur WhatsApp."] },
    en: { title: "Accessibility", body: ["We want everyone to be able to choose and order on this site, including with a keyboard or a screen reader.", "Is something in your way? Tell us where and we’ll fix it. You can also order directly on WhatsApp."] },
    ar: { title: "إمكانية الوصول", body: ["نحرص على أن يتمكّن الجميع من اختيار القطع والطلب عبر هذا الموقع، بما في ذلك باستخدام لوحة المفاتيح أو قارئ الشاشة.", "هل يواجهك أي عائق؟ أخبرنا بمكانه وسنقوم بإصلاحه. كما يمكنك الطلب مباشرة عبر واتساب."] },
  },
};

/** Pages where writing to the shop is the next step. */
export const WITH_WHATSAPP = ["retours", "contact", "atelier", "accessibilite", "confidentialite"];
