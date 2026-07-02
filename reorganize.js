const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');
const appDir = path.join(srcDir, 'app');

// 1. Delete Unused Files
const filesToDelete = [
  'FeaturesSection.tsx', 'FeaturesSection.css',
  'WorksSection.tsx', 'WorksSection.css',
  'ServicesSection.tsx', 'ServicesSection.css',
  'ProjectList.tsx', 'ProjectList.css'
];

filesToDelete.forEach(file => {
  const filePath = path.join(componentsDir, file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`Deleted: ${file}`);
  }
});

// 2. Rename components (we do this by just changing their names before moving)
const renameMap = {
  'FreeFeaturesSection': 'FeaturesSection',
  'OurServicesSection': 'ServicesSection',
  'SelectedWorksSection': 'WorksSection'
};

Object.entries(renameMap).forEach(([oldName, newName]) => {
  ['.tsx', '.css'].forEach(ext => {
    const oldPath = path.join(componentsDir, oldName + ext);
    const newPath = path.join(componentsDir, newName + ext);
    if (fs.existsSync(oldPath)) {
      fs.renameSync(oldPath, newPath);
      console.log(`Renamed: ${oldName}${ext} -> ${newName}${ext}`);
    }
  });
});

// 3. Create folders
const folders = ['layout', 'ui', 'sections', 'effects'];
folders.forEach(folder => {
  const dirPath = path.join(componentsDir, folder);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }
});

// 4. Move files to folders
const moveMap = {
  'Navbar': 'layout',
  'Footer': 'layout',
  
  'AnimatedText': 'ui',
  'Logo': 'ui',
  'MobileDropdownText': 'ui',
  'ProjectCard': 'ui',
  
  'HeroSection': 'sections',
  'HeroVideoBackground': 'sections',
  'AboutSection': 'sections',
  'ServicesSection': 'sections',
  'WorksSection': 'sections',
  'FeaturesSection': 'sections',
  'SkillsSection': 'sections',
  
  'CursorBackground': 'effects',
  'LandingExperience': 'effects',
  'ScrollProgress': 'effects',
  'SmoothScroll': 'effects'
};

const importUpdates = {}; // oldImportPath -> newImportPath

Object.entries(moveMap).forEach(([compName, folderName]) => {
  ['.tsx', '.css'].forEach(ext => {
    const oldPath = path.join(componentsDir, compName + ext);
    const newPath = path.join(componentsDir, folderName, compName + ext);
    if (fs.existsSync(oldPath)) {
      fs.renameSync(oldPath, newPath);
      console.log(`Moved: ${compName}${ext} -> ${folderName}/${compName}${ext}`);
    }
  });
  
  // Mapping for import replacements
  importUpdates[`@/components/${compName}`] = `@/components/${folderName}/${compName}`;
  // For relative imports within components
  importUpdates[`./${compName}`] = `../${folderName}/${compName}`;
});

// We also need to map the renamed ones in old code
const legacyImportUpdates = {
  '@/components/FreeFeaturesSection': '@/components/sections/FeaturesSection',
  '@/components/OurServicesSection': '@/components/sections/ServicesSection',
  '@/components/SelectedWorksSection': '@/components/sections/WorksSection'
};

Object.assign(importUpdates, legacyImportUpdates);

// 5. Update imports in all .tsx files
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

const allTsxFiles = getAllFiles(srcDir).filter(f => f.endsWith('.tsx'));

allTsxFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let changed = false;

  // Replace component imports
  Object.entries(importUpdates).forEach(([oldImp, newImp]) => {
    // Escape for regex, but we can just use split.join for simple string replacement
    // However we want to make sure it's exactly the import string
    const regex1 = new RegExp(`from '${oldImp}'`, 'g');
    const regex2 = new RegExp(`from "${oldImp}"`, 'g');
    if (regex1.test(content) || regex2.test(content)) {
      content = content.replace(regex1, `from '${newImp}'`);
      content = content.replace(regex2, `from "${newImp}"`);
      changed = true;
    }
  });

  // Replace CSS imports inside the components themselves
  // e.g. import './FreeFeaturesSection.css' -> import './FeaturesSection.css'
  const cssRenames = {
    './FreeFeaturesSection.css': './FeaturesSection.css',
    './OurServicesSection.css': './ServicesSection.css',
    './SelectedWorksSection.css': './WorksSection.css'
  };
  
  Object.entries(cssRenames).forEach(([oldCss, newCss]) => {
    if (content.includes(oldCss)) {
      content = content.split(oldCss).join(newCss);
      changed = true;
    }
  });

  // Also replace class names or component names inside if needed, but the user only asked to fix file/folder names.
  // Wait, if I renamed `FreeFeaturesSection` to `FeaturesSection`, the export name inside the file is still `FreeFeaturesSection`.
  // It's better to replace `export default function FreeFeaturesSection` with `export default function FeaturesSection`.
  const componentRenames = {
    'FreeFeaturesSection': 'FeaturesSection',
    'OurServicesSection': 'ServicesSection',
    'SelectedWorksSection': 'WorksSection'
  };
  
  Object.entries(componentRenames).forEach(([oldComp, newComp]) => {
    // Only in the specific file or app page
    if (content.includes(oldComp)) {
      // replace all instances of the old component name
      const regex = new RegExp(`\\b${oldComp}\\b`, 'g');
      content = content.replace(regex, newComp);
      changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated imports/names in: ${file}`);
  }
});
