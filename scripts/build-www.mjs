// Prepara la carpeta www/ que se mete dentro de la app de iPhone.
// La web (GitHub Pages) se sirve tal cual desde la raíz del repositorio; aquí solo se copia
// lo necesario y se añade el puente de Capacitor (capacitor.js) para los plugins nativos.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'www';
const FILES = ['index.html', 'styles.css', 'app.js', 'db.js', 'exercises.js', 'exercises-ek.js', 'hevy-import.js', 'coach.js', 'native.js', 'manifest.webmanifest'];
const DIRS = ['icons', 'img'];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of FILES) cpSync(f, `${OUT}/${f}`);
for (const d of DIRS) cpSync(d, `${OUT}/${d}`, { recursive: true });
cpSync('node_modules/@capacitor/core/dist/capacitor.js', `${OUT}/capacitor.js`);

const html = readFileSync('index.html', 'utf8');
const tag = '<script type="module" src="app.js"></script>';
if (!html.includes(tag)) throw new Error('index.html: no se encontró la etiqueta de app.js');
writeFileSync(`${OUT}/index.html`, html.replace(tag, `<script src="capacitor.js"></script>\n  ${tag}`));
console.log('www/ listo');
