/**
 * Benchmark runner.
 *
 *   npm run bench                    measure, print a table
 *   npm run bench -- --save NAME     also write bench/results/NAME.json
 *   npm run bench -- --against NAME  compare against a saved run
 *
 * Drives the BUILT UMD bundle in headless Chromium via Playwright, so the numbers
 * reflect what ships rather than the source tree.
 */
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve, extname } from 'path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const resultsDir = resolve(here, 'results');

const args = process.argv.slice(2);
const flag = (name) => {
    const i = args.indexOf(`--${name}`);
    return i === -1 ? null : args[i + 1];
};

const PAGE = `<!doctype html><html><head><style>
  body { margin: 0 }
  #stage { position: relative; width: 2000px; height: 2000px }
  .obj { width: 40px; height: 40px; background: #39c }
</style></head><body>
  <div id="stage"></div>
  <script src="/transformer.umd.js"></script>
  <script src="/scenarios.js"></script>
</body></html>`;

const FILES = {
    '/transformer.umd.js': resolve(root, 'dist/transformer.umd.js'),
    '/scenarios.js': resolve(here, 'scenarios.js')
};

function serve() {
    const server = createServer((req, res) => {
        const url = req.url.split('?')[0];
        if (url === '/' || url === '/index.html') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(PAGE);
            return;
        }
        const file = FILES[url];
        if (!file || !existsSync(file)) {
            res.writeHead(404);
            res.end('not found');
            return;
        }
        res.writeHead(200, {
            'Content-Type': extname(file) === '.js' ? 'text/javascript' : 'text/plain'
        });
        res.end(readFileSync(file));
    });
    return new Promise((ok) => server.listen(0, () => ok(server)));
}

function pct(after, before) {
    if (before === 0) return '—';
    const change = (after - before) / before * 100;
    const sign = change > 0 ? '+' : '';
    return `${sign}${change.toFixed(1)}%`;
}

const bundle = resolve(root, 'dist/transformer.umd.js');
if (!existsSync(bundle)) {
    console.error('dist/transformer.umd.js missing — run `npm run build:lib` first.');
    process.exit(1);
}

const server = await serve();
const port = server.address().port;

// --disable-frame-rate-limit keeps requestAnimationFrame from pacing the harness to
// the display refresh, which would otherwise dominate anything touching a frame.
const browser = await chromium.launch({
    args: ['--disable-frame-rate-limit', '--disable-gpu-vsync']
});
const page = await browser.newPage();
await page.goto(`http://localhost:${port}/`);
await page.waitForFunction(() => window.__bench && window.Transformer);

const names = await page.evaluate(() => window.__bench.list());
const results = {};

for (const name of names) {
    const value = await page.evaluate((n) => window.__bench.run(n), name);
    const unit = await page.evaluate((n) => window.__bench.unit(n), name);
    results[name] = { value, unit };
    process.stderr.write('.');
}
process.stderr.write('\n');

await browser.close();
server.close();

const against = flag('against');
let baseline = null;
if (against) {
    const file = resolve(resultsDir, `${against}.json`);
    if (!existsSync(file)) {
        console.error(`no saved run named "${against}" in bench/results/`);
        process.exit(1);
    }
    baseline = JSON.parse(readFileSync(file, 'utf8')).results;
}

const nameWidth = Math.max(...names.map((n) => n.length), 16);
const header = baseline
    ? `${'scenario'.padEnd(nameWidth)}  ${against.padStart(12)}  ${'now'.padStart(12)}  ${'change'.padStart(8)}  unit`
    : `${'scenario'.padEnd(nameWidth)}  ${'value'.padStart(12)}  unit`;

console.log(header);
console.log('-'.repeat(header.length));

for (const name of names) {
    const { value, unit } = results[name];
    if (baseline && baseline[name]) {
        const before = baseline[name].value;
        console.log(
            `${name.padEnd(nameWidth)}  ${before.toFixed(2).padStart(12)}  ` +
            `${value.toFixed(2).padStart(12)}  ${pct(value, before).padStart(8)}  ${unit}`
        );
    } else {
        console.log(`${name.padEnd(nameWidth)}  ${value.toFixed(2).padStart(12)}  ${unit}`);
    }
}

const save = flag('save');
if (save) {
    mkdirSync(resultsDir, { recursive: true });
    const file = resolve(resultsDir, `${save}.json`);
    writeFileSync(file, JSON.stringify({ results }, null, 2) + '\n');
    console.log(`\nsaved -> bench/results/${save}.json`);
}
