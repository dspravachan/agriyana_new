const fs = require('fs');
const path = require('path');

const posterSourceKn = "C:\\Users\\User\\OneDrive\\Desktop\\WhatsApp Image 2026-08-15 at 4.35.01 PM.jpeg";
let posterSourceEn = "C:\\Users\\User\\.gemini\\antigravity\\brain\\c60b45e1-7c01-434d-8004-fe1b6253b565\\nati_habba_poster_english_1786989021038.png";
const targetDir = path.join(__dirname, '..', 'public', 'events');

function copyEventImages() {
  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      console.log(`[Event Images] Created directory: ${targetDir}`);
    }

    if (!fs.existsSync(posterSourceEn)) {
      const brainDir = "C:\\Users\\User\\.gemini\\antigravity\\brain";
      if (fs.existsSync(brainDir)) {
        const dirs = fs.readdirSync(brainDir);
        for (const d of dirs) {
          const p = path.join(brainDir, d);
          if (fs.statSync(p).isDirectory()) {
            const files = fs.readdirSync(p);
            const found = files.find(f => f.startsWith("nati_habba_poster_english") && f.endsWith(".png"));
            if (found) {
              posterSourceEn = path.join(p, found);
              break;
            }
          }
        }
      }
    }

    if (fs.existsSync(posterSourceKn)) {
      const destPath = path.join(targetDir, 'nati-habba-poster.jpeg');
      fs.copyFileSync(posterSourceKn, destPath);
      console.log(`[Event Images] Copied poster -> ${destPath}`);
    } else {
      console.warn(`[Event Images] Kannada poster source not found: ${posterSourceKn}`);
    }

    if (fs.existsSync(posterSourceEn)) {
      const destPathEn = path.join(targetDir, 'nati-habba-poster-en.png');
      fs.copyFileSync(posterSourceEn, destPathEn);
      console.log(`[Event Images] Copied English poster -> ${destPathEn}`);
    } else {
      console.warn(`[Event Images] English poster source not found: ${posterSourceEn}`);
    }
  } catch (err) {
    console.error("[Event Images] Error copying poster:", err);
  }
}

copyEventImages();

module.exports = copyEventImages;

