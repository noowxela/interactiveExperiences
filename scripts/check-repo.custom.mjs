// interactiveExperiences: inline <script> blocks must parse.
import fs from 'node:fs';
import vm from 'node:vm';
export default function ({ err }) {
  const html = fs.readFileSync('index.html', 'utf8');
  let i = 0;
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)) {
    i++;
    if (/type=["'](?!text\/javascript|module)/i.test(m[1])) continue;
    try { new vm.Script(m[2]); } catch (e) { err('index.html', `inline script #${i} has a syntax error: ${e.message}`); }
  }
  if (!/id="modeTitle"/.test(html)) err('index.html', 'missing #modeTitle');
}
