#!/usr/bin/env node
/**
 * RF-04: Extract 1 frame every 0.5s (fps=2) from all reference videos in 01_references/
 * Output: 01_references/extracted_frames/<video_name>/frame_%04d.jpg
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REF_DIR = path.join(ROOT, '01_references');
const OUT_ROOT = path.join(REF_DIR, 'extracted_frames');
const VIDEO_EXTS = new Set(['.mp4', '.mov', '.mkv', '.webm', '.m4v']);

const args = process.argv.slice(2);
const fpsArgIdx = args.indexOf('--fps');
const fps = fpsArgIdx !== -1 && args[fpsArgIdx + 1] ? args[fpsArgIdx + 1] : '2';

if (!fs.existsSync(REF_DIR)) {
  console.error(`[ERROR] Directory not found: ${REF_DIR}`);
  process.exit(1);
}

const files = fs
  .readdirSync(REF_DIR, { withFileTypes: true })
  .filter((d) => d.isFile() && VIDEO_EXTS.has(path.extname(d.name).toLowerCase()))
  .map((d) => d.name);

if (files.length === 0) {
  console.log(`[INFO] Nessun video di riferimento trovato in ${REF_DIR}.`);
  console.log('       Inserisci 4–6 video (.mp4/.mov) in 01_references/ e riesegui questo script.');
  process.exit(0);
}

fs.mkdirSync(OUT_ROOT, { recursive: true });

for (const file of files) {
  const inputPath = path.join(REF_DIR, file);
  const baseName = path.parse(file).name.replace(/[^a-zA-Z0-9_-]/g, '_');
  const outDir = path.join(OUT_ROOT, baseName);
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`[RF-04] Estrazione frame (${fps} fps) da: ${file} -> ${path.relative(ROOT, outDir)}`);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      inputPath,
      '-vf',
      `fps=${fps},scale=iw*min(1\\,720/iw):-2`,
      '-q:v',
      '3',
      path.join(outDir, 'frame_%04d.jpg'),
    ],
    { stdio: 'inherit' }
  );
}

console.log(`[OK] Estrazione completata per ${files.length} video di riferimento.`);
