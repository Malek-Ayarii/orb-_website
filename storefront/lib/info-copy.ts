import type { Lang } from "./i18n";

/** Help and company pages. {fee}, {free} and {months} come from the store settings. A line starting with "## " is a heading. */
type Page = { title: string; body: string[] };

export const INFO: Record<string, Record<Lang, Page>> = {
  livraison: {
    fr: { title: "Livraison", body: ["Nous livrons partout en Tunisie.", "## Frais", "La livraison coûte {fee}. Elle est offerte dès {free} d’achat.", "## Paiement", "Vous payez à la réception. Avant l’envoi, nous confirmons la commande avec vous par téléphone ou sur WhatsApp.", "## Écrin", "Chaque commande part dans son écrin, avec une carte. Écrivez votre message dans la note de commande."] },
    en: { title: "Delivery", body: ["We deliver across Tunisia.", "## Cost", "Delivery costs {fee}. It’s free on orders of {free} or more.", "## Payment", "You pay when it arrives. Before it ships, we confirm the order with you by phone or on WhatsApp.", "## Gift box", "Every order leaves in its box, with a card. Write your message in the order note."] },
    tn: { title: "التوصيل", body: ["نوصّلو لكل تونس.", "## السوم", "التوصيل بـ {fee}. وبلاش كي تشري بـ {free} وفوق.", "## الخلاص", "تخلّص كي توصلك. قبل ما نبعثو، نأكدو الكوموند معاك بالتليفون ولا على الواتساب.", "## العلبة", "كل كوموند تخرج في علبتها ومعاها كارت. اكتب كلمتك في الملاحظة."] },
  },
  retours: {
    fr: { title: "Retours et échanges", body: ["Une taille à changer, une pièce qui ne convient pas ? Écrivez-nous avec votre numéro de commande et nous trouvons la solution ensemble.", "Gardez la pièce non portée, dans son écrin.", "Les pièces gravées sont faites pour vous : vérifiez bien le texte avant de confirmer."] },
    en: { title: "Returns and exchanges", body: ["Need another size, or is a piece not right? Write to us with your order number and we’ll sort it out together.", "Keep the piece unworn, in its box.", "Engraved pieces are made for you, so check the text carefully before you confirm."] },
    tn: { title: "الترجيع والتبديل", body: ["القياس ما جاش، ولا القطعة ما عجبتكش؟ ابعثلنا بنومرو الكوموند ونلقاو الحل مع بعضنا.", "خلّي القطعة في علبتها وما تلبسهاش.", "القطع المنقوشة مخدومة ليك بالذات: ثبّت في النص مليح قبل ما تأكد."] },
  },
  tailles: {
    fr: { title: "Guide des tailles", body: ["La taille correspond au tour de votre doigt en millimètres.", "## Mesurer en une minute", "Enroulez une bande de papier autour du doigt, marquez l’endroit où elle se referme, puis mesurez la longueur. 60 mm, c’est une taille 60.", "## Bon à savoir", "Mesurez plutôt le soir : les doigts sont un peu plus fins le matin. Entre deux tailles, prenez la plus grande.", "Les bagues femme de la collection sont ajustables."] },
    en: { title: "Size guide", body: ["The size is the distance around your finger in millimetres.", "## Measure in a minute", "Wrap a strip of paper around your finger, mark where it meets, then measure the length. 60 mm is a size 60.", "## Good to know", "Measure in the evening: fingers are slightly slimmer in the morning. Between two sizes, take the larger one.", "The women’s rings in the collection are adjustable."] },
    tn: { title: "دليل القياسات", body: ["القياس هو دورة صبعك بالميليمتر.", "## قيس في دقيقة", "لفّ شريط ورق على صبعك، علّم وين يتلاقى، وقيس الطول. 60 مم يعني قياس 60.", "## باش تعرف", "قيس في العشية، خاطر الصوابع تكون أرقّ شوية في الصباح. بين زوز قياسات، خوذ الكبير.", "خواتم النساء في الكوليكسيون يتعدّلو."] },
  },
  contact: {
    fr: { title: "Contact", body: ["Une question sur une taille, une gravure ou un cadeau ? Le plus simple, c’est WhatsApp.", "Pour une commande déjà passée, ayez votre numéro de commande sous la main."] },
    en: { title: "Contact", body: ["A question about a size, an engraving or a gift? WhatsApp is easiest.", "For an order you’ve already placed, keep your order number at hand."] },
    tn: { title: "اتصل بينا", body: ["عندك سؤال على قياس، نقش ولا هدية؟ أسهل حاجة الواتساب.", "كان كومنديت، حضّر نومرو الكوموند."] },
  },
  histoire: {
    fr: { title: "Notre histoire", body: ["Orbelle est une maison de bijoux en argent, à Tunis.", "Chaque pièce est façonnée à la main par un maître bijoutier en Tunisie. Nous dessinons peu de modèles, pensés pour être portés chaque jour et offerts pour longtemps."] },
    en: { title: "Our story", body: ["Orbelle is a house of silver jewelry in Tunis.", "Every piece is shaped by hand by a master jeweler in Tunisia. We design few models, meant to be worn every day and given for a long time."] },
    tn: { title: "حكايتنا", body: ["Orbelle دار بيجوات فضة في تونس.", "كل قطعة مخدومة باليد عند معلّم صايغي في تونس. نخدمو موديلات قليلة، باش تلبسها كل نهار وتهديها للعمر."] },
  },
  atelier: {
    fr: { title: "L’atelier", body: ["Nettoyage, polissage, gravure : l’atelier prend soin de vos pièces après l’achat aussi.", "## Garantie {months} mois", "Chaque pièce est vérifiée avant l’envoi et garantie {months} mois.", "## Prendre rendez-vous", "Écrivez-nous le jour qui vous convient et ce que vous souhaitez faire. Nous confirmons l’heure et l’adresse."] },
    en: { title: "The studio", body: ["Cleaning, polishing, engraving: the studio looks after your pieces once they’re yours, too.", "## {months}-month warranty", "Every piece is checked before it ships and covered for {months} months.", "## Book a visit", "Tell us which day suits you and what you’d like done. We’ll confirm the time and address."] },
    tn: { title: "الأتيليه", body: ["تنظيف، تلميع ونقش: الأتيليه يتلهى بالقطع متاعك حتى بعد ما تشريهم.", "## ضمان {months} شهر", "كل قطعة نثبّتو فيها قبل ما تخرج، وعندها ضمان {months} شهر.", "## احجز موعد", "ابعثلنا النهار اللي يساعدك وشنوة تحب تعمل. نأكدولك الوقت والعنوان."] },
  },
  entretien: {
    fr: { title: "Entretien de l’argent", body: ["L’argent vit : il se patine à l’air, et il retrouve son éclat facilement.", "## Au quotidien", "Mettez vos bijoux après le parfum et la crème. Retirez-les avant la mer, la piscine et le ménage.", "## Pour les nettoyer", "Eau tiède, une goutte de savon doux, une brosse souple. Rincez, puis séchez avec un chiffon doux.", "## Pour les ranger", "Dans leur écrin ou une pochette fermée, chaque pièce à part."] },
    en: { title: "Silver care", body: ["Silver is alive: it darkens in the air, and its shine comes back easily.", "## Every day", "Put jewelry on after perfume and cream. Take it off before the sea, the pool and cleaning.", "## To clean it", "Lukewarm water, a drop of mild soap, a soft brush. Rinse, then dry with a soft cloth.", "## To store it", "In its box or a closed pouch, each piece on its own."] },
    tn: { title: "كيفاش تنظّف الفضة", body: ["الفضة حيّة: تسمار شوية مع الهواء، وترجع تلمع بالساهل.", "## كل نهار", "البس البيجو بعد البارفان والكريم. ونحّيه قبل البحر والبيسين والتنظيف.", "## باش تنظّفها", "ماء دافي، قطرة صابون خفيف وشيتة رطبة. اشلل ونشّف بقماشة رطبة.", "## باش تخبّيها", "في علبتها ولا بوشات مسكّرة، كل قطعة وحدها."] },
  },
  journal: {
    fr: { title: "Journal", body: ["Les premières histoires de l’atelier arrivent bientôt.", "Rejoignez le Cercle Orbelle, en bas de la page d’accueil, pour les lire en premier."] },
    en: { title: "Journal", body: ["The first stories from the studio are coming soon.", "Join the Orbelle Circle, at the bottom of the home page, to read them first."] },
    tn: { title: "المدوّنة", body: ["أول حكايات الأتيليه جايين قريب.", "ادخل لدايرة Orbelle، في آخر الصفحة الرئيسية، باش تقراهم قبل الناس الكل."] },
  },
  confidentialite: {
    fr: { title: "Confidentialité", body: ["## Ce que nous gardons", "Quand vous commandez : votre nom, téléphone, adresse, e-mail si vous le donnez, et votre note. Quand vous rejoignez le Cercle : votre e-mail et votre langue.", "## Pourquoi", "Pour préparer et livrer votre commande, et pour vous écrire si vous l’avez demandé.", "## Sur votre appareil", "Votre panier, vos favoris et votre langue sont enregistrés dans votre navigateur. Le site n’utilise pas de cookies publicitaires.", "## Vos données", "Écrivez-nous pour les consulter, les corriger ou les supprimer."] },
    en: { title: "Privacy", body: ["## What we keep", "When you order: your name, phone, address, email if you give it, and your note. When you join the Circle: your email and language.", "## Why", "To prepare and deliver your order, and to write to you if you asked us to.", "## On your device", "Your bag, wishlist and language are saved in your browser. The site uses no advertising cookies.", "## Your data", "Write to us to see it, correct it or delete it."] },
    tn: { title: "الخصوصية", body: ["## شنوة نخلّيو عندنا", "كي تكومندي: اسمك، تليفونك، عنوانك، الإيميل كان عطيتو، والملاحظة. كي تدخل للدايرة: الإيميل واللغة.", "## علاش", "باش نحضّرو الكوموند ونوصّلوها، ونكتبولك كان طلبت.", "## في جهازك", "السلّة والمفضّلة واللغة يتسجلو في النافيغاتور متاعك. السيت ما يستعملش كوكيز الإشهار.", "## معلوماتك", "ابعثلنا باش تشوفهم، تصلّحهم ولا تفسخهم."] },
  },
  conditions: {
    fr: { title: "Conditions d’utilisation", body: ["## Commander", "Une commande devient ferme quand nous l’avons confirmée avec vous par téléphone ou sur WhatsApp.", "## Prix", "Les prix sont en dinars tunisiens. Le total affiché avant de confirmer comprend la livraison.", "## Disponibilité", "Les pièces sont faites à la main, en petites quantités. Si l’une vient à manquer, nous vous prévenons avant l’envoi."] },
    en: { title: "Terms of use", body: ["## Ordering", "An order is final once we have confirmed it with you by phone or on WhatsApp.", "## Prices", "Prices are in Tunisian dinars. The total shown before you confirm includes delivery.", "## Availability", "Pieces are made by hand in small numbers. If one runs out, we tell you before shipping."] },
    tn: { title: "شروط الاستعمال", body: ["## الكوموند", "الكوموند تولي نهائية كي نأكدوها معاك بالتليفون ولا على الواتساب.", "## الأسوام", "الأسوام بالدينار التونسي. المجموع اللي تشوفو قبل ما تأكد فيه التوصيل.", "## الستوك", "القطع مخدومة باليد وبكميات صغيرة. كان وفات وحدة، نعلموك قبل ما نبعثو."] },
  },
  accessibilite: {
    fr: { title: "Accessibilité", body: ["Nous voulons que chacun puisse choisir et commander sur ce site, y compris au clavier ou avec un lecteur d’écran.", "Quelque chose vous bloque ? Dites-nous où, nous le corrigeons. Vous pouvez aussi commander directement sur WhatsApp."] },
    en: { title: "Accessibility", body: ["We want everyone to be able to choose and order on this site, including with a keyboard or a screen reader.", "Is something in your way? Tell us where and we’ll fix it. You can also order directly on WhatsApp."] },
    tn: { title: "إمكانية الوصول", body: ["نحبو الناس الكل تنجم تختار وتكومندي من السيت، حتى بالكلافيي ولا بقارئ الشاشة.", "فما حاجة معطّلتك؟ قولنا وين ونصلّحوها. وتنجم زادة تكومندي ديراكت على الواتساب."] },
  },
};

/** Pages where writing to the shop is the next step. */
export const WITH_WHATSAPP = ["retours", "contact", "atelier", "accessibilite", "confidentialite"];
