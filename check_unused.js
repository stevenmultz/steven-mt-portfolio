const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const appDir = path.join(__dirname, 'src', 'app');

function getAllFiles(dirPath, arrayOfFiles) {
  files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];
  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });
  return arrayOfFiles;
}

const allTsxFiles = getAllFiles(path.join(__dirname, 'src')).filter(f => f.endsWith('.tsx'));
const components = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx')).map(f => f.replace('.tsx', ''));

const usedComponents = new Set();

allTsxFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  components.forEach(comp => {
    // If the component is mentioned in the file and it's not the component's own file
    if (content.includes(comp) && !file.endsWith(comp + '.tsx')) {
      usedComponents.add(comp);
    }
  });
});

const unusedComponents = components.filter(c => !usedComponents.has(c));

console.log("Unused Components:");
console.log(unusedComponents.join('\n'));

// also check css files
const allCssFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.css')).map(f => f.replace('.css', ''));
const unusedCss = allCssFiles.filter(c => !usedComponents.has(c) && !components.includes(c)); // just basic check

console.log("\nPotentially Unused CSS based on unused components:");
console.log(allCssFiles.filter(c => unusedComponents.includes(c)).map(c => c + '.css').join('\n'));
