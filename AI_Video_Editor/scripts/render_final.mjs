#!/usr/bin/env node
/**
 * RF-12: Final Render Pipeline (ONLY run after explicit user approval: APPROVATO / RENDER)
 * 1. Renders Remotion composition to temporary MP4
 * 2. Normalizes voice audio (-14 LUFS) and optionally mixes background music (-20 dB)
 * 3. Writes final MP4 to 05_exports/<project>_final.mp4
 *
 * Usage:
 *   node scripts/render_final.mjs --project project_01 [--composition VideoComposition] [--music path/to/bgm.mp3]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REMOTION_DIR = path.join(ROOT, 'remotion_studio');
const EXPORTS_DIR = path.join(ROOT, '05_exports');

function getArg(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
}

const project = getArg('--project');
const composition = getArg('--composition', 'VideoComposition');
const musicPath = getArg('--music', null);
const musicVolume = getArg('--music-volume', '0.10');

if (!project) {
  console.error('[ERROR] Missing --project <project_name>');
  process.exit(1);
}

fs.mkdirSync(EXPORTS_DIR, { recursive: true });
const workDir = path.join(ROOT, '02_raw_footage', project, 'work');
fs.mkdirSync(workDir, { recursive: true });

const rawRenderPath = path.join(workDir, `${project}_remotion_raw.mp4`);
const finalOutputPath = path.join(EXPORTS_DIR, `${project}_final.mp4`);

console.log(`[RF-12] Rendering Remotion composition "${composition}" -> ${rawRenderPath}`);
execFileSync(
  'npx',
  ['remotion', 'render', 'src/index.ts', composition, rawRenderPath],
  { cwd: REMOTION_DIR, stdio: 'inherit', shell: process.platform === 'win32' }
);

console.log(`[RF-12] Finalizing audio normalization & export -> ${finalOutputPath}`);
if (musicPath && fs.existsSync(musicPath)) {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      rawRenderPath,
      '-stream_loop',
      '-1',
      '-i',
      musicPath,
      '-filter_complex',
      `[0:a]loudnorm=I=-14:TP=-1.5:LRA=11[voice];[1:a]volume=${musicVolume}[bgm];[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]`,
      '-map',
      '0:v',
      '-map',
      '[aout]',
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-ar',
      '48000',
      '-movflags',
      '+faststart',
      finalOutputPath,
    ],
    { stdio: 'inherit' }
  );
} else {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      rawRenderPath,
      '-af',
      'loudnorm=I=-14:TP=-1.5:LRA=11',
      '-c:v',
      'copy',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-ar',
      '48000',
      '-movflags',
      '+faststart',
      finalOutputPath,
    ],
    { stdio: 'inherit' }
  );
}

console.log(`[OK] Final export ready: ${finalOutputPath}`);
