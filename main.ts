import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [file] = readdirSync('/input');
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map((b) => b^((b&223)-65>>>0<26)*32));