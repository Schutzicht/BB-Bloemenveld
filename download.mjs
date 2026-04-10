import fs from 'fs/promises';
import path from 'path';

async function downloadImages() {
  const html = await fs.readFile('/tmp/bloemenveld_home.html', 'utf8');
  // Match URLs ending in image extensions
  const urls = [...html.matchAll(/https:\/\/www\.tbloemenveld\.nl\/wp-content\/uploads\/[a-zA-Z0-9_\-\/]+\.(jpg|jpeg|png|webp|svg)/gi)].map(m => m[0]);
  
  const uniqueUrls = [...new Set(urls)];
  console.log(`Found ${uniqueUrls.length} images.`);
  
  await fs.mkdir('src/assets/images', { recursive: true });
  
  for (const url of uniqueUrls) {
    const filename = path.basename(url);
    const dest = path.join('src/assets/images', filename);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const buffer = await res.arrayBuffer();
      await fs.writeFile(dest, Buffer.from(buffer));
      console.log(`Downloaded ${filename}`);
    } catch (err) {
      console.error(`Failed to download ${url}`, err);
    }
  }
}

downloadImages();
