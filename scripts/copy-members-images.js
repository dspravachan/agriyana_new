const fs = require('fs');
const path = require('path');

const sourceDir = "C:\\Users\\User\\OneDrive\\Desktop\\AGRIYANA WEB\\Agriyana_images\\members";
const targetDir = path.join(__dirname, '..', 'public', 'members');

function copyMembersImages() {
  try {
    if (!fs.existsSync(sourceDir)) {
      console.log(`[Members Images] Source directory not found: ${sourceDir}`);
      return;
    }

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      console.log(`[Members Images] Created directory: ${targetDir}`);
    }

    const mapping = [
      { subFolder: "Managing Director", src: "naveen-r-s.jpg", dest: "naveen-r-s.jpg" },
      { subFolder: "ceo", src: "harsha-d-n.jpeg", dest: "harsha-d-n.jpeg" },
      { subFolder: "cto", src: "pooja-m-s.jpeg", dest: "pooja-m-s.jpeg" },
      { subFolder: "operation_manager", src: "archana-c-s.jpeg", dest: "archana-c-s.jpeg" },
    ];

    mapping.forEach(item => {
      const srcPath = path.join(sourceDir, item.subFolder, item.src);
      const destPath = path.join(targetDir, item.dest);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`[Members Images] Copied ${item.subFolder}/${item.src} -> ${item.dest}`);
      } else {
        console.warn(`[Members Images] Source file missing: ${srcPath}`);
      }
    });
  } catch (err) {
    console.error("[Members Images] Error copying images:", err);
  }
}

copyMembersImages();

module.exports = copyMembersImages;
