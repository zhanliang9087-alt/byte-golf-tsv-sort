import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR, output = process.env.MAKEFUN_OUTPUT_DIR, name = readdirSync(input)[0], key = row => row.split('\t')[1].replace(/\d+/g, m => m.padStart(100, 0));
writeFileSync(output + '/' + name.slice(0, -2) + 'out', readFileSync(input + '/' + name, 'utf8').split('\n').slice(0, -1).sort((a, b) => (key(a) > key(b)) - (key(a) < key(b))).join('\n') + '\n');
