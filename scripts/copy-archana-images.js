const fs = require('fs');
const path = require('path');

const sourceDir = "C:\\Users\\User\\OneDrive\\Desktop\\AGRIYANA WEB\\Agriyana_images\\archana_farm";
const targetDir = path.join(__dirname, '..', 'public', 'farms', 'archana-farm');

function copyArchanaImages() {
  try {
    if (!fs.existsSync(sourceDir)) {
      console.log(`[Archana Images] Source directory not found: ${sourceDir}`);
      return;
    }

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      console.log(`[Archana Images] Created directory: ${targetDir}`);
    }

    const mapping = [
      { src: "WhatsApp Image 2026-08-12 at 5.43.11 PM.jpeg", dest: "cover.jpg" },
      { src: "as.jpeg", dest: "img1.jpg" },
      { src: "WhatsApp Image 2026-08-04 at 7.00.54 PM.jpeg", dest: "img2.jpg" },
      { src: "WhatsApp Image 2026-08-12 at 5.43..jpeg", dest: "img3.jpg" },
    ];

    mapping.forEach(item => {
      const srcPath = path.join(sourceDir, item.src);
      const destPath = path.join(targetDir, item.dest);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`[Archana Images] Copied ${item.src} -> ${item.dest}`);
      } else {
        console.warn(`[Archana Images] Source file missing: ${srcPath}`);
      }
    });
  } catch (err) {
    console.error("[Archana Images] Error copying images:", err);
  }
}

copyArchanaImages();

module.exports = copyArchanaImages;
