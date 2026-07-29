const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, '../src');

function getAllFiles(dirPath, arrayOfFiles) {
  files = fs.readdirSync(dirPath);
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

const results = {
  css: {},
  tsx: {}
};

// Analyze CSS
cssFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(srcPath, file);
  results.css[relPath] = {
    padding: [...content.matchAll(/padding[a-zA-Z-]*\s*:\s*([^;]+);/g)].map(m => m[1].trim()),
    margin: [...content.matchAll(/margin[a-zA-Z-]*\s*:\s*([^;]+);/g)].map(m => m[1].trim()),
    gap: [...content.matchAll(/gap\s*:\s*([^;]+);/g)].map(m => m[1].trim()),
    fontSize: [...content.matchAll(/font-size\s*:\s*([^;]+);/g)].map(m => m[1].trim()),
  };
});

// Analyze TSX (Tailwind classes)
tsxFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const relPath = path.relative(srcPath, file);
  
  // match className="..."
  const classMatches = [...content.matchAll(/className=["']([^"']+)["']/g)].map(m => m[1]);
  const classNames = classMatches.join(' ').split(/\s+/);
  
  results.tsx[relPath] = {
    padding: classNames.filter(c => /^p[xytrbl]?-\w+/.test(c) || /^p-\w+/.test(c)),
    margin: classNames.filter(c => /^m[xytrbl]?-\w+/.test(c) || /^m-\w+/.test(c)),
    gap: classNames.filter(c => /^gap-\w+/.test(c)),
    fontSize: classNames.filter(c => /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl|\[.*?\])/.test(c))
  };
});

fs.writeFileSync(path.join(__dirname, 'analysis_output.json'), JSON.stringify(results, null, 2));
console.log('Analysis complete. Output saved to analysis_output.json');
