// Writes the starter catalogue. Edit here, then run: node tools/make-seed.mjs
// Prices are in Tunisian dinars and, like stock, are placeholders. Each photo is api/src/main/resources/static/art/<slug>.webp.
import { writeFileSync } from 'node:fs';

const c = (slug, name, nameTn, nameEn, tagline, taglineTn, taglineEn) => ({ slug, name, nameTn, nameEn, tagline, taglineTn, taglineEn });
const categories = [
  c('bagues', 'Bagues', 'خواتم', 'Rings', 'Fines, empilables, ajustables.', 'رفيعة، قابلة للتنسيق والتعديل.', 'Fine, stackable, adjustable.'),
  c('boucles', 'Boucles d’oreilles', 'أقراط', 'Earrings', 'Créoles et puces du quotidien.', 'أقراط دائرية وناعمة لكل يوم.', 'Everyday hoops and studs.'),
  c('colliers', 'Colliers', 'قلائد', 'Necklaces', 'À porter seuls ou à superposer.', 'تُرتدى منفردة أو منسّقة معاً.', 'Worn alone or layered.'),
  c('packs', 'Packs', 'أطقم', 'Packs', 'Des pièces assorties, dans leur écrin.', 'قطع متناسقة في علبتها.', 'Matching pieces, in their box.'),
];

// [French, Arabic, English] for names and descriptions. `was` is the higher price before an offer, or null.
const p = (category, slug, names, descriptions, price, was, gemstone, stock, tags, sizes = []) => ({
  category, slug, name: names[0], nameTn: names[1], nameEn: names[2],
  description: descriptions[0], descriptionTn: descriptions[1], descriptionEn: descriptions[2],
  price, compareAtPrice: was, metal: 'Argent 925', gemstone, stock, featured: true, tags, sizes,
});
const MEN = ['58', '60', '62', '64', '66'];

const products = [
  p('colliers', 'collier-coeur', ['Collier cœur', 'قلادة قلب', 'Heart necklace'],
    ['Un petit cœur poli sur une chaîne fine. Il se porte au creux du cou, chaque jour.', 'قلب صغير مصقول على سلسلة رفيعة. يستقرّ عند العنق لتُرتدى كل يوم.', 'A small polished heart on a fine chain. It sits at the hollow of the neck, every day.'],
    119, null, 'None', 14, ['new', 'her', 'hearts', 'layering']),
  p('boucles', 'creoles-fines', ['Créoles fines', 'أقراط دائرية رفيعة', 'Fine hoops'],
    ['Des créoles légères, presque un trait. On oublie qu’on les porte.', 'أقراط دائرية خفيفة، تكاد تكون خطاً رفيعاً. تُنسى لخفّتها عند الارتداء.', 'Light hoops, barely a line. You forget you’re wearing them.'],
    79, null, 'None', 22, ['her', 'hoops']),
  p('bagues', 'bague-solitaire', ['Bague solitaire', 'خاتم سوليتير', 'Solitaire ring'],
    ['Un zircon rond tenu par des griffes fines. L’anneau s’ajuste à votre doigt.', 'حجر زيركون دائري مثبّت بمخالب دقيقة، مع حلقة قابلة للتعديل على مقاس إصبعك.', 'A round zircon held by fine prongs. The band adjusts to your finger.'],
    139, null, 'Zircon', 9, ['her']),
  p('packs', 'pack-duo-lune', ['Pack Duo Lune', 'طقم القمر الثنائي', 'Moon duo pack'],
    ['Le collier croissant et ses puces assorties, présentés dans leur écrin.', 'قلادة الهلال وأقراطها المتناسقة، مقدّمة في علبتها.', 'The crescent necklace and its matching studs, presented in their box.'],
    189, 228, 'None', 8, ['new', 'her']),
  p('boucles', 'puces-perle', ['Puces perle', 'أقراط باللؤلؤ', 'Pearl studs'],
    ['Une perle ronde et blanche, sertie sur argent. La pièce qui va avec tout.', 'لؤلؤة بيضاء مستديرة مرصّعة على الفضة. قطعة تليق بكل إطلالة.', 'One round white pearl set on silver. The piece that goes with everything.'],
    95, null, 'Perle', 16, ['her']),
  p('bagues', 'bague-jonc', ['Bague jonc', 'خاتم رفيع', 'Band ring'],
    ['Un jonc lisse et fin, à porter seul ou empilé. Ajustable.', 'خاتم أملس ورفيع، يُرتدى منفرداً أو منسّقاً مع غيره. قابل للتعديل.', 'A smooth, slim band to wear alone or stacked. Adjustable.'],
    69, null, 'None', 25, ['her', 'layering']),
  p('bagues', 'chevaliere', ['Chevalière', 'خاتم الختم', 'Signet ring'],
    ['Un plateau ovale, lisse et poli.', 'واجهة بيضاوية ملساء ومصقولة.', 'An oval face, smooth and polished.'],
    179, null, 'None', 7, ['him'], MEN),
  p('colliers', 'chaine-gourmette', ['Chaîne maille gourmette', 'سلسلة بحلقات مسطّحة', 'Curb chain'],
    ['Une maille gourmette souple et dense, avec un beau poids sur la peau.', 'سلسلة بحلقات مسطّحة مرنة ومتماسكة، ذات وزن متوازن ومريح على العنق.', 'A supple, dense curb link with a good weight on the skin.'],
    199, null, 'None', 10, ['him']),
  p('bagues', 'anneau-classique', ['Anneau classique', 'خاتم كلاسيكي', 'Classic band'],
    ['Un anneau large, brossé à la main.', 'خاتم عريض مصقول يدوياً بلمسة مطفأة.', 'A wide band, brushed by hand.'],
    149, null, 'None', 11, ['him'], MEN),
  p('colliers', 'pendentif-plaque', ['Pendentif plaque', 'قلادة لوحية', 'Tag pendant'],
    ['Une plaque en argent brossé, simple et nette.', 'لوحة من الفضة بلمسة مطفأة، بسيطة وأنيقة.', 'A tag in brushed silver, simple and clean.'],
    159, null, 'None', 9, ['him', 'initials']),
  p('packs', 'pack-duo-couple', ['Pack Duo couple', 'طقم خواتم للثنائي', 'Couple duo pack'],
    ['Deux anneaux assortis, un fin et un large, dans un même écrin. Choisissez une taille pour chacun.', 'خاتمان متناسقان، أحدهما رفيع والآخر عريض، في علبة واحدة. اختر مقاساً لكل منهما.', 'Two matching bands, one slim and one wide, in a single box. Choose a size for each.'],
    // A pair: the order carries one size per band, written "slim + wide".
    199, 248, 'None', 6, ['new', 'him', 'pair'], ['48', '50', '52', '54', '56', '58', '60', '62', '64', '66']),
];

writeFileSync(new URL('../api/src/main/resources/seed/catalogue.json', import.meta.url), JSON.stringify({ categories, products }, null, 2) + '\n');
console.log(`${categories.length} categories, ${products.length} products`);
