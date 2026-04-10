import fs from 'fs';
import path from 'path';

async function download() {
  const images = JSON.parse(fs.readFileSync('/tmp/bb_images.json', 'utf8'));
  const destDir = 'src/assets/images';
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  
  for (const url of images) {
    const filename = path.basename(url);
    const dest = path.join(destDir, filename);
    if (!fs.existsSync(dest)) {
      try {
        console.log('Downloading:', url);
        const res = await fetch(url);
        const buffer = await res.arrayBuffer();
        fs.writeFileSync(dest, Buffer.from(buffer));
        console.log('Downloaded:', filename);
      } catch (e) {
        console.error('Failed:', url, e.message);
      }
    }
  }
}

download();
