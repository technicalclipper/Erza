// Converts Remotion's full-range render (yuvj420p) into standard-range yuv420p (BT.709) with faststart.
// It uses the ffmpeg that ships with Remotion (`remotion ffmpeg`), so it runs on Windows, macOS and Linux.
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';

const require = createRequire(import.meta.url);
const cliDir = dirname(require.resolve('@remotion/cli/package.json'));
const remotionCli = join(cliDir, require('@remotion/cli/package.json').bin.remotion);

const src = 'out/erza-demo-raw.mp4';
const dst = 'out/erza-demo.mp4';
const args = [
  remotionCli, 'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src,
  '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-movflags', '+faststart', '-c:a', 'copy', dst,
];
const r = spawnSync(process.execPath, args, {stdio: 'inherit'});
if (r.status !== 0) process.exit(r.status ?? 1);
console.log('Wrote ' + dst);
