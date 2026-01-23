const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Install ajv-keywords@5.1.0 in packages that need it
const nodeModulesPath = path.join(__dirname, '..', 'node_modules');
const packagesToFix = [
  'fork-ts-checker-webpack-plugin',
  'babel-loader',
  'file-loader'
];

packagesToFix.forEach(pkgName => {
  const pkgPath = path.join(nodeModulesPath, pkgName);
  const pkgNodeModules = path.join(pkgPath, 'node_modules');
  
  if (fs.existsSync(pkgNodeModules)) {
    try {
      // Check if schema-utils exists and uses old ajv-keywords
      const schemaUtilsPath = path.join(pkgNodeModules, 'schema-utils', 'package.json');
      if (fs.existsSync(schemaUtilsPath)) {
        const schemaUtilsPkg = JSON.parse(fs.readFileSync(schemaUtilsPath, 'utf8'));
        if (schemaUtilsPkg.dependencies && schemaUtilsPkg.dependencies['ajv-keywords'] && 
            schemaUtilsPkg.dependencies['ajv-keywords'].startsWith('^3')) {
          // Install ajv-keywords@5.1.0 in this package's node_modules
          try {
            execSync('npm install ajv-keywords@^5.1.0 --no-save --legacy-peer-deps', { 
              stdio: 'ignore',
              cwd: pkgPath 
            });
            console.log(`Fixed ajv-keywords in ${pkgName}`);
          } catch (installErr) {
            // If npm install fails, try removing and symlinking
            const ajvKeywordsPath = path.join(pkgNodeModules, 'ajv-keywords');
            const topLevelAjvKeywords = path.join(nodeModulesPath, 'ajv-keywords');
            if (fs.existsSync(ajvKeywordsPath)) {
              execSync(`rm -rf "${ajvKeywordsPath}"`, { stdio: 'ignore' });
            }
            if (fs.existsSync(topLevelAjvKeywords)) {
              execSync(`ln -s "${topLevelAjvKeywords}" "${ajvKeywordsPath}"`, { stdio: 'ignore' });
              console.log(`Symlinked ajv-keywords in ${pkgName}`);
            }
          }
        }
      }
    } catch (err) {
      // Ignore errors
    }
  }
});

process.chdir(__dirname + '/..');
console.log('ajv compatibility fixes applied');
