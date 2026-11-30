/**
 * Cloudflare Workers Builds del proyecto corre el despliegue con
 *   npx wrangler versions upload --config dist/server/wrangler.json
 * (ruta que genera Astro 6). Esta rama usa Astro 5, que no crea ese archivo,
 * así que lo generamos aquí a partir de wrangler.jsonc, con las rutas
 * ajustadas para que sean relativas a dist/server/.
 *
 * Con esto el despliegue funciona tanto con ese comando como con
 * `npx wrangler deploy` / `npx wrangler versions upload` sin --config.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';

const root = process.cwd();
const outFile = resolve(root, 'dist/server/wrangler.json');

// wrangler.jsonc admite comentarios: los quitamos antes de parsear
const raw = readFileSync(resolve(root, 'wrangler.jsonc'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');
const config = JSON.parse(raw);

const fromOut = (p) => relative(dirname(outFile), resolve(root, p)) || '.';
if (config.main) config.main = fromOut(config.main);
if (config.assets?.directory) config.assets.directory = fromOut(config.assets.directory);

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(config, null, 2) + '\n');
console.log(`[deploy-config] ${relative(root, outFile)} escrito (main: ${config.main})`);
