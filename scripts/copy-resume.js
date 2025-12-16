const fs = require('fs');
const path = require('path');

// Default source path (the file you attached)
const defaultSrc = 'C:\\Users\\lclas\\OneDrive\\Desktop\\Resume .pdf';
const destDir = path.join(__dirname, '..', 'public');
const destPath = path.join(destDir, 'resume.pdf');

const src = process.argv[2] || defaultSrc;

try {
  if (!fs.existsSync(src)) {
    console.error(`Source file not found: ${src}`);
    console.error('Pass the path to your resume as the first argument if it is in a different location.');
    process.exit(2);
  }

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  fs.copyFileSync(src, destPath);
  console.log(`Copied resume to ${destPath}`);
} catch (err) {
  console.error('Error copying resume:', err.message || err);
  process.exit(1);
}
