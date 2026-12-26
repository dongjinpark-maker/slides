import { build } from 'esbuild'; import fs from 'fs'; import path from 'path';
// 공개용은 이 폴더에 바로 만든다(index.html, main.js, style.css, lib/, CREDITS.txt). assets/ 는 그대로 쓴다. 시험용(--dev)은 dist/ 에 따로 만든다
const dev = process.argv.includes('--dev'), out = process.env.OUT || (dev ? 'dist' : '.'), own = path.resolve(out) !== path.resolve('.'); fs.mkdirSync(out + '/lib/basis', { recursive: true });
for (const f of ['basis_transcoder.js', 'basis_transcoder.wasm']) fs.copyFileSync('node_modules/three/examples/jsm/libs/basis/' + f, out + '/lib/basis/' + f);
const ent = ['src/main.js', ...(dev ? ['src/dev.js'] : [])].filter((f) => fs.existsSync(f));
await build({ entryPoints: ent, bundle: true, format: 'esm', target: 'es2022', outdir: out, minify: !dev, sourcemap: dev ? 'inline' : false, logLevel: 'warning', legalComments: 'eof' });
if (own) { fs.rmSync(out + '/assets', { recursive: true, force: true }); fs.cpSync('assets', out + '/assets', { recursive: true }); }
for (const f of ['index.html', 'style.css']) if (fs.existsSync('src/' + f)) fs.copyFileSync('src/' + f, out + '/' + f);
if (own) fs.cpSync('licenses', out + '/licenses', { recursive: true }); if (fs.existsSync('CREDITS.md')) fs.copyFileSync('CREDITS.md', out + '/CREDITS.txt');
if (dev) fs.writeFileSync(out + '/dev.html', '<!doctype html><meta charset=utf-8><style>html,body{margin:0;background:#000}</style><canvas id=cv></canvas><script type=module src=dev.js></script>');
let n = 0; const w = (p) => { const t = fs.statSync(p); if (t.isDirectory()) for (const f of fs.readdirSync(p)) w(path.join(p, f)); else n += t.size; }; for (const f of ['index.html', 'main.js', 'style.css', 'lib', 'assets']) if (fs.existsSync(path.join(out, f))) w(path.join(out, f)); console.log(out, (n / 1048576).toFixed(1), 'MB');
