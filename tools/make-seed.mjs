// Writes the starter catalogue. Edit here, then run: node tools/make-seed.mjs
// Prices are in Tunisian dinars and, like stock, are placeholders. Each photo is api/src/main/resources/static/art/<slug>.webp.
import { writeFileSync } from 'node:fs';

const c = (slug, name, nameTn, nameEn, tagline, taglineTn, taglineEn) => ({ slug, name, nameTn, nameEn, tagline, taglineTn, taglineEn });
const categories = [
  c('bagues', 'Bagues', 'خواتم', 'Rings', 'Fines, empilables, ajustables.', 'رقاق، يتركّبو، يتعدّلو.', 'Fine, stackable, adjustable.'),
  c('boucles', 'Boucles d’oreilles', 'حلق', 'Earrings', 'Créoles et puces du quotidien.', 'دواير وحلق صغير لكل نهار.', 'Everyday hoops and studs.'),
  c('colliers', 'Colliers', 'سلاسل', 'Necklaces', 'À porter seuls ou à superposer.', 'تلبسهم وحدهم ولا فوق بعضهم.', 'Worn alone or layered.'),
  c('packs', 'Packs', 'باكات', 'Packs', 'Des pièces assorties, dans leur écrin.', 'قطع متماشين، في علبتهم.', 'Matching pieces, in their box.'),
];

// [French, Tunisian, English] for names and descriptions. `was` is the higher price before an offer, or null.
const p = (category, slug, names, descriptions, price, was, gemstone, stock, tags, sizes = []) => ({
  category, slug, name: names[0], nameTn: names[1], nameEn: names[2],
  description: descriptions[0], descriptionTn: descriptions[1], descriptionEn: descriptions[2],
  price, compareAtPrice: was, metal: 'Argent 925', gemstone, stock, featured: true, tags, sizes,
});
const MEN = ['58', '60', '62', '64', '66'];

const products = [
  p('colliers', 'collier-coeur', ['Collier cœur', 'سلسلة قلب', 'Heart necklace'],
    ['Un petit cœur poli sur une chaîne fine. Il se porte au creux du cou, chaque jour.', 'قلب صغير يلمع على سلسلة رقيقة. تلبسو كل نهار.', 'A small polished heart on a fine chain. It sits at the hollow of the neck, every day.'],
    119, null, 'None', 14, ['new', 'her', 'hearts', 'layering']),
  p('boucles', 'creoles-fines', ['Créoles fines', 'حلق دواير رقيق', 'Fine hoops'],
    ['Des créoles légères, presque un trait. On oublie qu’on les porte.', 'دواير خفاف، تنسى اللي لابستهم.', 'Light hoops, barely a line. You forget you’re wearing them.'],
    79, null, 'None', 22, ['her', 'hoops']),
  p('bagues', 'bague-solitaire', ['Bague solitaire', 'خاتم سوليتير', 'Solitaire ring'],
    ['Un zircon rond tenu par des griffes fines. L’anneau s’ajuste à votre doigt.', 'زيركون مدوّر على خاتم رقيق، يتعدّل على صبعك.', 'A round zircon held by fine prongs. The band adjusts to your finger.'],
    139, null, 'Zircon', 9, ['her']),
  p('packs', 'pack-duo-lune', ['Pack Duo Lune', 'باك ديو القمرة', 'Moon duo pack'],
    ['Le collier croissant et ses puces assorties, présentés dans leur écrin.', 'سلسلة القمرة والحلق متاعها، في علبة هدية.', 'The crescent necklace and its matching studs, presented in their box.'],
    189, 228, 'None', 8, ['new', 'her']),
  p('boucles', 'puces-perle', ['Puces perle', 'حلق بالجوهر', 'Pearl studs'],
    ['Une perle ronde et blanche, sertie sur argent. La pièce qui va avec tout.', 'جوهرة بيضاء مدوّرة على الفضة. تمشي مع كل شي.', 'One round white pearl set on silver. The piece that goes with everything.'],
    95, null, 'Perle', 16, ['her']),
  p('bagues', 'bague-jonc', ['Bague jonc', 'خاتم رقيق', 'Band ring'],
    ['Un jonc lisse et fin, à porter seul ou empilé. Ajustable.', 'خاتم أملس ورقيق، وحدو ولا مركّب. يتعدّل.', 'A smooth, slim band to wear alone or stacked. Adjustable.'],
    69, null, 'None', 25, ['her', 'layering']),
  p('colliers', 'collier-initiale', ['Collier initiale', 'سلسلة بالحرف', 'Initial necklace'],
    ['Une médaille gravée de votre lettre. Indiquez-la dans la note de commande.', 'ميدالية منقوش فيها الحرف متاعك. اكتبو في الملاحظة وقت الكوموند.', 'A disc engraved with your letter. Tell us which one in the order note.'],
    129, null, 'None', 12, ['new', 'her', 'initials', 'layering']),
  p('bagues', 'chevaliere', ['Chevalière', 'خاتم شوفاليار', 'Signet ring'],
    ['Un plateau ovale laissé nu, prêt à être gravé.', 'وجه بيضاوي فارغ، حاضر للنقش.', 'An oval face left bare, ready to engrave.'],
    179, null, 'None', 7, ['him'], MEN),
  p('colliers', 'chaine-gourmette', ['Chaîne maille gourmette', 'سلسلة غورميت', 'Curb chain'],
    ['Une maille gourmette souple et dense, avec un beau poids sur la peau.', 'سلسلة غورميت مليانة، وزنها باهي على الرقبة.', 'A supple, dense curb link with a good weight on the skin.'],
    199, null, 'None', 10, ['him']),
  p('bagues', 'anneau-classique', ['Anneau classique', 'خاتم كلاسيك', 'Classic band'],
    ['Un anneau large, brossé à la main.', 'خاتم عريض، مخدوم باليد.', 'A wide band, brushed by hand.'],
    149, null, 'None', 11, ['him'], MEN),
  p('colliers', 'pendentif-plaque', ['Pendentif plaque à graver', 'بندنتيف يتنقش', 'Engravable tag pendant'],
    ['Une plaque brossée à graver d’un nom ou d’une date. Écrivez-nous le texte dans la note.', 'بلاكة تنقش فيها اسم ولا تاريخ. اكتبلنا النص في الملاحظة.', 'A brushed tag to engrave with a name or a date. Write the text in the order note.'],
    159, null, 'None', 9, ['him', 'initials']),
  p('packs', 'pack-duo-couple', ['Pack Duo couple', 'باك ديو للكوبل', 'Couple duo pack'],
    ['Deux anneaux assortis, un fin et un large, dans un même écrin. Indiquez les deux tailles dans la note.', 'زوز خواتم متماشين، رقيق وعريض، في علبة وحدة. اكتب القياسات في الملاحظة.', 'Two matching bands, one slim and one wide, in a single box. Tell us both sizes in the order note.'],
    199, 248, 'None', 6, ['new', 'him']),
];

writeFileSync(new URL('../api/src/main/resources/seed/catalogue.json', import.meta.url), JSON.stringify({ categories, products }, null, 2) + '\n');
console.log(`${categories.length} categories, ${products.length} products`);
