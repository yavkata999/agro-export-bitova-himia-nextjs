// Zips the ./out folder into site.zip, ready to upload in cPanel File Manager and "Extract".
import { createWriteStream, existsSync } from 'node:fs';
import archiver from 'archiver';

if (!existsSync('out/index.html')) {
    console.error('No build found. Run "npm run build" first.');
    process.exit(1);
}

const output = createWriteStream('site.zip');
const zip = archiver('zip', { zlib: { level: 9 } });

output.on('close', () => console.log(`site.zip ready (${(zip.pointer() / 1024).toFixed(0)} KB). Upload it to public_html and extract.`));
zip.on('error', (err) => { throw err; });

zip.pipe(output);
zip.glob('**/*', { cwd: 'out', dot: true });
await zip.finalize();
