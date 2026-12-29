// mkfn-pancakes_1229 — entrypoint for make.fun bounty
// u-zbgdsb-one-line-recipe-for-the-perfect-pancakes-6ab0ba08
// "One-Line Recipe for the Perfect Pancakes": one cookable one-line recipe,
// written to /output/entry.txt (UTF-8, 1-200 characters).
// Runs on Node 22 with no dependencies: node main.ts

import { writeFileSync, mkdirSync } from 'node:fs';

const entry =
  'Use a 1:1 flour-to-buttermilk ratio: 1 cup flour, 1 cup buttermilk, ' +
  '1 egg, 1 tsp baking soda; rest 10 min, cook on medium-hot pan, ' +
  'flip when bubbles pop — trick: fold in one whipped egg white last.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
