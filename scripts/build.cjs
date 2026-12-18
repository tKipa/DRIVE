'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const bootstrap = require('../src/bootstrap.js');
const layout = require('../src/layout.js');
const styles = require('../src/styles.js');

const modules = ['engine', 'sound', 'ui']
  .map(name => `\n/* ===== ${name.toUpperCase()} ===== */\n${fs.readFileSync(path.join(src, name + '.js'), 'utf8')}`)
  .join('\n');

const bundle = [
  '/* DRIVE V0.3.1 | JUMPRIFF | Responsive JavaScript game demo */',
  '(function () {',
  "'use strict';",
  `const bootstrap = ${bootstrap.toString()};`,
  `bootstrap(${JSON.stringify(layout)}, ${JSON.stringify(styles)}, function initializeGame() {`,
  modules,
  '});',
  '})();',
  ''
].join('\n');

// The repository itself contains zero HTML files. Hosting requires an HTML
// entry document, so the build writes a tiny loader into the generated dist.
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'drive.js'), bundle);
fs.writeFileSync(path.join(dist, 'index.html'), [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '  <meta charset="utf-8">',
  '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
  '  <meta name="theme-color" content="#11151c">',
  '  <title>DRIVE — JUMPRIFF</title>',
  '  <script defer src="./drive.js"></script>',
  '</head>',
  '<body><div id="drive-root"></div></body>',
  '</html>',
  ''
].join('\n'));
if (process.argv.includes('--bundle')) fs.writeFileSync(path.join(root,'drive.js'),bundle);
console.log('Build complete: dist/drive.js + generated browser entry.');
