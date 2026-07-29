const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '../src');

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

const allFiles = getAllFiles(srcPath);
const cssFiles = allFiles.filter(f => f.endsWith('.css'));
const tsxFiles = allFiles.filter(f => f.endsWith('.tsx'));

let report = `# Analisis Tipografi (Font Size) Komprehensif

Berikut adalah analisis mendalam mengenai seluruh pengaturan \`font-size\` yang digunakan di dalam proyek, baik yang terpusat di CSS global, di CSS per-komponen, maupun langsung di dalam TSX (Tailwind/inline).

`;

// 1. Globals
report += `## 1. Skala Global (\`globals.css\`)
Pada file ini, Anda mendefinisikan sistem utama.
`;
const globals = fs.readFileSync(path.join(srcPath, 'app/globals.css'), 'utf8');
const globalSizes = [...globals.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)]
  .filter(m => m[1].includes('font-size') || m[1].includes('text-h') || m[1].includes('text-body') || m[1].includes('text-hero') || m[1].includes('text-giant') || m[1].includes('text-mulatama'))
  .map(m => `- \`${m[1]}\`: **${m[2]}**`);
report += globalSizes.join('\n') + '\n\n';

// 2. CSS Components
report += `## 2. Pengaturan Font Size di File CSS Komponen
Berikut adalah nilai \`font-size\` yang di-hardcode (atau menggunakan variabel) di dalam file CSS tiap komponen:

`;
cssFiles.filter(f => !f.includes('globals.css')).forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(srcPath, file);
  // Match font-size: ...;
  const sizes = [...content.matchAll(/font-size\s*:\s*([^;]+);/g)].map(m => m[1].trim());
  if (sizes.length > 0) {
    report += `### \`${relPath}\`\n`;
    sizes.forEach(s => {
      report += `- \`${s}\`\n`;
    });
    report += '\n';
  }
});

// 3. TSX Components
report += `## 3. Pengaturan Font Size di File TSX (Tailwind / Inline)
Berikut adalah utility classes (seperti \`text-xl\`, \`text-[...]\`) yang ditemukan pada komponen TSX:

`;
tsxFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(srcPath, file);
  
  const classMatches = [...content.matchAll(/className=["']([^"']+)["']/g)].map(m => m[1]);
  const classNames = classMatches.join(' ').split(/\s+/);
  
  const textClasses = classNames.filter(c => /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl|\[.*?\])/.test(c));
  
  if (textClasses.length > 0) {
    report += `### \`${relPath}\`\n`;
    const uniqueClasses = [...new Set(textClasses)];
    uniqueClasses.forEach(c => {
      report += `- \`${c}\`\n`;
    });
    report += '\n';
  }
});

report += `## 4. Kesimpulan dan Identifikasi Inkonsistensi

Berdasarkan data di atas, terdapat percampuran yang sangat tinggi antara:
1. **Variabel CSS Global:** (Contoh: \`var(--font-size-h1-desktop)\`)
2. **Ukuran Hardcode di CSS:** (Contoh: \`15vw\`, \`9.5vw\`, \`clamp(4.5rem, 12vw, 15rem)\`)
3. **Tailwind Classes:** (Contoh: \`text-5xl\`, \`text-[var(--text-mulatama-mobile)]\`)

**Dampak:**
- Ukuran heading di Home (\`home.css\`) diatur dengan persentase layar statis (\`vw\`) dan \`clamp\` yang angkanya berbeda dengan \`globals.css\`.
- Footer menggunakan ukuran ekstrim \`15vw\` dan \`16vw\` yang tidak masuk ke sistem manapun.
- TSX menggunakan utility \`text-5xl\` yang membawa default ukuran Tailwind (3rem), bukan skala yang di-set di globals.

**Solusi:**
Untuk mencapai konsistensi "heading-1, heading-2", semua ukuran hardcode (\`vw\`, \`clamp\` spesifik) di CSS komponen dan Tailwind class (\`text-5xl\`) harus diganti dengan memanggil variabel yang berpusat di \`globals.css\`.
`;

fs.writeFileSync(path.join(__dirname, '../analysis_font_size.md'), report);
console.log('Report generated at analysis_font_size.md');
