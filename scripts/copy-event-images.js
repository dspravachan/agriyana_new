const fs = require('fs');
const path = require('path');

const posterSource = "C:\\Users\\User\\OneDrive\\Desktop\\WhatsApp Image 2026-08-15 at 4.35.01 PM.jpeg";
const targetDir = path.join(__dirname, '..', 'public', 'events');

function copyEventImages() {
  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      console.log(`[Event Images] Created directory: ${targetDir}`);
    }

    if (fs.existsSync(posterSource)) {
      const destPath = path.join(targetDir, 'nati-habba-poster.jpeg');
      fs.copyFileSync(posterSource, destPath);
      console.log(`[Event Images] Copied poster -> ${destPath}`);
    } else {
      console.warn(`[Event Images] Poster source file missing: ${posterSource}`);
    }
  } catch (err) {
    console.error("[Event Images] Error copying poster:", err);
  }
}

copyEventImages();

module.exports = copyEventImages;
