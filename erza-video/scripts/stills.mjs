// Renders still frames for layout checks: node scripts/stills.mjs 4.5 9.6 ...  (seconds)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const times = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.join(root, 'src', 'index.ts')});
const browserExecutable = process.env.REMOTION_BROWSER || null;
const composition = await selectComposition({serveUrl, id: 'Erza', browserExecutable});
for (const t of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * composition.fps));
  const output = path.join(root, 'out', 'stills', `t${t.toFixed(2).replace('.', '_')}.jpg`);
  await renderStill({serveUrl, composition, frame, output, imageFormat: 'jpeg', jpegQuality: 90, overwrite: true, browserExecutable});
  console.log('wrote', output);
}
