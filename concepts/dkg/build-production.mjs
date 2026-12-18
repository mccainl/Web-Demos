import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Dependency-free production export; the GitHub Pages concept stays unchanged.
const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'public');
await mkdir(output, { recursive: true });
let html = await readFile(path.join(root, 'index.html'), 'utf8');
function replaceOnce(before, after) {
  if (html.split(before).length !== 2) throw new Error('Production template changed: ' + before.slice(0, 60));
  html = html.replace(before, after);
}
replaceOnce('<meta name="robots" content="noindex, nofollow">', '<meta name="robots" content="index, follow">\n  <link rel="canonical" href="https://dkgjoubv.nl/">\n  <meta property="og:type" content="website">\n  <meta property="og:title" content="DKG B.V. | Bemiddeling in opdrachten">\n  <meta property="og:description" content="Wij verbinden opdrachtgevers met uitvoerende partijen.">\n  <meta property="og:url" content="https://dkgjoubv.nl/">\n  <meta property="og:image" content="https://dkgjoubv.nl/hero-business.webp">\n  <meta property="og:locale" content="nl_NL">');
replaceOnce('<div class="concept-bar">DKG B.V. <span> / </span> Websiteconcept door MCC <span> / </span> Ter beoordeling</div>', '<div class="concept-bar">DKG B.V. <span> / </span> Bemiddeling in opdrachten <span> / </span> Amsterdam</div>');
replaceOnce('Websiteconcept door <a', 'Website door <a');
replaceOnce('Illustratieve fotografie · Teksten ter goedkeuring door DKG · <button id="privacy-button" class="preview-link">Over deze preview</button>', 'Illustratieve fotografie · <button id="privacy-button" class="preview-link">Privacy en contact</button>');
replaceOnce('<div class="dialog-label">Over deze preview</div><h2 class="dialog-title" id="privacy-title">Een eerste indruk.</h2>', '<div class="dialog-label">DKG B.V.</div><h2 class="dialog-title" id="privacy-title">Privacy en contact.</h2>');
replaceOnce('Deze website is een ontwerpconcept van MCC voor DKG B.V. De bedrijfsnaam, het adres en het KVK-nummer zijn gebaseerd op de aangeleverde KVK-gegevens. De dienstverleningstekst is gebaseerd op de zichtbare activiteitenomschrijving en moet nog door DKG worden goedgekeurd.', 'DKG B.V. is gevestigd aan Jarmuiden 27 A, 1046 AC Amsterdam en ingeschreven bij de KVK onder nummer 42154328. Voor vragen over uw gegevens kunt u mailen naar Dkg_bv@outlook.com.');
replaceOnce('Deze website bewaart de ingevulde gegevens niet.', 'De website slaat de ingevulde formuliergegevens niet op. Wanneer u de e-mail zelf verstuurt, ontvangt DKG de door u ingevulde gegevens om uw vraag te beantwoorden. Deel uitsluitend de gegevens die daarvoor nodig zijn. De website wordt gehost bij Vercel, dat technische gegevens verwerkt om de website te leveren en te beveiligen.');
await writeFile(path.join(output, 'index.html'), html);
for (const name of ['styles.css', 'app.js', 'favicon.png', 'hero-business.webp', 'logo-dkg.webp']) {
  await copyFile(path.join(root, name), path.join(output, name));
}
await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://dkgjoubv.nl/sitemap.xml\n');
await writeFile(path.join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://dkgjoubv.nl/</loc></url></urlset>\n');
await writeFile(path.join(output, '404.html'), '<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Pagina niet gevonden | DKG B.V.</title><body style="font-family:system-ui;background:#f6f5f1;color:#1b1e1d;padding:10vw"><h1>Pagina niet gevonden.</h1><p>Ga terug naar <a href="/">DKG B.V.</a></p></body></html>');
console.log('DKG production export ready: ' + output);
