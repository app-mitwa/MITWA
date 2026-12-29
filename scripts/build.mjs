import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import './test.mjs';

const root = resolve(import.meta.dirname, '..');
const src = resolve(root, 'src');
const dist = resolve(root, 'dist');
const read = name => readFile(resolve(src,name), 'utf8');

// Preview only. Do not promote the unreviewed content to the production site.
if (process.env.VERCEL_ENV === 'production') {
  throw new Error('MITWA India is awaiting clinical, Hindi and safeguarding review. See DECISIONS.md.');
}
await rm(dist, {recursive:true,force:true});
await mkdir(dist,{recursive:true});
await cp(src,dist,{recursive:true});
const config = {
  sanityProjectId: process.env.SANITY_PROJECT_ID || '98g4lhli',
  sanityDataset: process.env.SANITY_DATASET || 'staging',
  sanityApiVersion: process.env.SANITY_API_VERSION || '2026-09-01'
};
await writeFile(resolve(dist,'runtime-config.js'), 'window.__MITWA_CONFIG__ = '+JSON.stringify(config)+';\n');

if (process.argv.includes('--standalone')) {
  // Keep this portable copy outside the deployment directory. No CMS connection.
  let html = (await read('index.html')).replace('  <script src="runtime-config.js"></script>\n','');
  const css = await read('styles.css');
  html = html.replace('<link rel="stylesheet" href="styles.css">',()=>'<style>\n'+css+'</style>');
  for(const name of ['content.js','core.js','app.js']) {
    const js = await read(name);
    if (/<\/script/i.test(js)) throw new Error('Unsafe inline script delimiter');
    html = html.replace('<script src="'+name+'"></script>',()=>'<script>\n'+js+'</script>');
  }
  await writeFile(resolve(root,'../MITWA-India.html'),html);
}
console.log('MITWA India preview built.');
