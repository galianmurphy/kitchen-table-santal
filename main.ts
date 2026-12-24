// Entry for make.fun "Santal 33 at the Kitchen Table: A
// Beginner's Perfume Recipe": a short recipe text of at most
// 1000 characters, written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = [
  'Kitchen-Table Santal, a beginner perfume inspired by the',
  'publicly known notes of Santal 33 (100 g batch). Weigh into a',
  'clean glass bottle: perfumer alcohol 78 g, sandalwood oil',
  '6 g, cedarwood oil 4 g, ambroxan 3 g, cardamom oil 1.5 g,',
  'iris butter 1.5 g, violet leaf absolute 0.5 g, leather accord',
  '1 g, papyrus oil 1 g, and 3.5 g of a plain musk base. Add the',
  'woods first, then the spices and florals, then the alcohol;',
  'cap and roll gently, never shake hard. Rest it in a dark',
  'cupboard for three weeks, rolling once a day the first week,',
  'then chill overnight and decant off any sediment. It opens',
  'green and spicy, then settles into dry sandalwood, papyrus',
  'and a soft leather warmth that lasts the evening.',
  'Original proportions, not the brand formula and not affiliated. Safety: patch-test on the inner elbow and wait 24 hours',
  'before wearing; stop if it itches or reddens, keep away from',
  'eyes and flames, and do not use on broken skin.',
].join(' ');

const chars = [...recipe].length;
if (chars > 1000) throw new Error(`recipe too long: ${chars}`);
for (const note of ['sandalwood', 'cardamom', 'iris', 'violet',
                    'ambrox', 'leather', 'papyrus', 'cedar']) {
  if (!recipe.toLowerCase().includes(note)) {
    throw new Error(`recipe is missing the ${note} note`);
  }
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`wrote ${chars}/1000 chars`);
