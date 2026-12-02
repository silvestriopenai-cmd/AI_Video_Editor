import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

const localBrowser = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (localBrowser) {
  Config.setBrowserExecutable(localBrowser);
}

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
