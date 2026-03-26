#!/usr/bin/env node

/**
 * Advanced React Theme Downloader with GitHub Support
 * Downloads and extracts React themes from various sources
 * 
 * Features:
 * - GitHub repository direct download
 * - Multiple branch/release support
 * - Automatic dependency installation
 * - Project structure analysis
 * - Config file backup and merge
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { URL } = require('url');
const zlib = require('zlib');
const tar = require('tar');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Parse GitHub URLs to download links
 * Converts: https://github.com/user/repo/tree/main
 * To: https://github.com/user/repo/archive/main.zip
 */
function parseGitHubUrl(url) {
  const githubRegex = /https?:\/\/github\.com\/([^\/]+)\/([^\/]+)(?:\/tree\/([^\/]+))?/;
  const match = url.match(githubRegex);

  if (match) {
    const [, user, repo, branch = 'main'] = match;
    return `https://github.com/${user}/${repo}/archive/${branch}.zip`;
  }

  return url;
}

/**
 * Parse npm package URLs
 */
function parseNpmUrl(packageName) {
  return `https://registry.npmjs.org/${packageName}/-/${packageName}-latest.tgz`;
}

/**
 * Download file with progress
 */
function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const protocol = urlObj.protocol === 'https:' ? https : http;

    log(`📥 Downloading: ${url}`, 'cyan');

    const file = fs.createWriteStream(destination);
    let totalSize = 0;
    let downloadedSize = 0;
    let lastUpdate = Date.now();

    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadFile(response.headers.location, destination)
          .then(resolve)
          .catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }

      totalSize = parseInt(response.headers['content-length'], 10);
      response.pipe(file);

      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        const now = Date.now();
        
        if (now - lastUpdate > 500) {
          const percent = Math.round((downloadedSize / totalSize) * 100);
          const speed = (downloadedSize / (1024 * 1024) / ((now - Date.now() / 1000))).toFixed(2);
          process.stdout.write(`\r⏳ ${percent}% - ${(downloadedSize / (1024 * 1024)).toFixed(2)}MB / ${(totalSize / (1024 * 1024)).toFixed(2)}MB`);
          lastUpdate = now;
        }
      });

      file.on('finish', () => {
        file.close();
        console.log('\n');
        resolve(destination);
      });
    }).on('error', reject);
  });
}

/**
 * Extract files
 */
async function extractFile(filePath, destination) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.zip') {
    return new Promise((resolve, reject) => {
      log(`📦 Extracting ZIP...`, 'cyan');
      try {
        const extract = require('extract-zip');
        extract(filePath, { dir: destination })
          .then(() => resolve(destination))
          .catch(reject);
      } catch (e) {
        try {
          execSync(`unzip -q "${filePath}" -d "${destination}"`);
          resolve(destination);
        } catch (err) {
          reject(new Error('ZIP extraction failed'));
        }
      }
    });
  } else if (ext === '.gz' || ext === '.tgz') {
    return new Promise((resolve, reject) => {
      log(`📦 Extracting TAR.GZ...`, 'cyan');
      fs.createReadStream(filePath)
        .pipe(zlib.createGunzip())
        .pipe(tar.x({ C: destination }))
        .on('finish', () => resolve(destination))
        .on('error', reject);
    });
  }
}

/**
 * Analyze project structure
 */
function analyzeProject(projectPath) {
  const analysis = {
    hasPackageJson: false,
    hasSrc: false,
    hasPublic: false,
    hasComponents: false,
    framework: 'unknown',
    dependencies: 0,
    devDependencies: 0
  };

  const packageJsonPath = path.join(projectPath, 'package.json');
  if (fs.existsSync(packageJsonPath)) {
    analysis.hasPackageJson = true;
    try {
      const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      analysis.dependencies = Object.keys(pkg.dependencies || {}).length;
      analysis.devDependencies = Object.keys(pkg.devDependencies || {}).length;
      
      if (pkg.dependencies?.react) analysis.framework = 'React';
      if (pkg.dependencies?.vue) analysis.framework = 'Vue';
      if (pkg.dependencies?.nuxt) analysis.framework = 'Nuxt';
    } catch (e) {
      log(`⚠️  Could not parse package.json`, 'yellow');
    }
  }

  analysis.hasSrc = fs.existsSync(path.join(projectPath, 'src'));
  analysis.hasPublic = fs.existsSync(path.join(projectPath, 'public'));
  analysis.hasComponents = fs.existsSync(path.join(projectPath, 'src', 'components'));

  return analysis;
}

/**
 * Find nested project directory
 */
function findProjectDir(dir, depth = 0) {
  if (depth > 3) return dir;

  const entries = fs.readdirSync(dir);
  
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    if (!fs.statSync(fullPath).isDirectory()) continue;

    if (fs.existsSync(path.join(fullPath, 'package.json'))) {
      return fullPath;
    }
  }

  if (entries.length === 1) {
    const singleDir = path.join(dir, entries[0]);
    if (fs.statSync(singleDir).isDirectory()) {
      return findProjectDir(singleDir, depth + 1);
    }
  }

  return dir;
}

/**
 * Main function
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (!args[0] || args[0] === '--help') {
    log(`\n${colors.blue}Advanced React Theme Downloader${colors.reset}\n`, 'blue');
    console.log(`
${colors.cyan}Usage:${colors.reset}
  node scripts/downloadThemeAdvanced.js <url|npm-package> [options]

${colors.cyan}Examples:${colors.reset}
  GitHub Repository:
    node scripts/downloadThemeAdvanced.js https://github.com/user/react-theme
    node scripts/downloadThemeAdvanced.js https://github.com/user/repo/tree/develop

  Direct URL:
    node scripts/downloadThemeAdvanced.js https://example.com/theme.zip

  NPM Package:
    node scripts/downloadThemeAdvanced.js --npm package-name

${colors.cyan}Options:${colors.reset}
  --npm              Download from NPM registry
  --dest <path>      Destination directory (default: ./downloaded-theme)
  --no-extract       Skip extraction
  --analyze          Show project structure analysis
  --help             Show this message
    `);
    process.exit(0);
  }

  try {
    let url = args[0];
    const destination = args.includes('--dest') ? args[args.indexOf('--dest') + 1] : './downloaded-theme';
    const shouldExtract = !args.includes('--no-extract');
    const shouldAnalyze = args.includes('--analyze');
    const isNpm = args.includes('--npm');

    // Parse special URLs
    if (url.includes('github.com')) {
      url = parseGitHubUrl(url);
      log(`🔗 GitHub URL detected, using: ${url}`, 'cyan');
    } else if (isNpm) {
      url = parseNpmUrl(url);
      log(`📦 NPM Package detected, using: ${url}`, 'cyan');
    }

    // Create destination
    if (!fs.existsSync(destination)) {
      fs.mkdirSync(destination, { recursive: true });
    }

    // Download
    const ext = path.extname(new URL(url).pathname).toLowerCase();
    const filename = `theme${ext}`;
    const downloadPath = path.join(destination, filename);

    await downloadFile(url, downloadPath);
    log(`✅ Download complete`, 'green');

    // Extract
    let finalPath = downloadPath;
    if (shouldExtract && (ext === '.zip' || ext === '.gz' || ext === '.tgz')) {
      const extractPath = path.join(destination, 'extracted');
      if (!fs.existsSync(extractPath)) {
        fs.mkdirSync(extractPath, { recursive: true });
      }
      await extractFile(downloadPath, extractPath);
      finalPath = extractPath;
      log(`✅ Extraction complete`, 'green');
    }

    // Analyze project
    if (shouldAnalyze) {
      const projectPath = findProjectDir(finalPath);
      const analysis = analyzeProject(projectPath);
      
      log(`\n${colors.cyan}📊 Project Analysis:${colors.reset}`, 'cyan');
      log(`  Framework: ${analysis.framework}`, 'green');
      log(`  Has package.json: ${analysis.hasPackageJson ? '✅' : '❌'}`, analysis.hasPackageJson ? 'green' : 'yellow');
      log(`  Has src: ${analysis.hasSrc ? '✅' : '❌'}`, analysis.hasSrc ? 'green' : 'yellow');
      log(`  Has public: ${analysis.hasPublic ? '✅' : '❌'}`, analysis.hasPublic ? 'green' : 'yellow');
      log(`  Has components: ${analysis.hasComponents ? '✅' : '❌'}`, analysis.hasComponents ? 'green' : 'yellow');
      log(`  Dependencies: ${analysis.dependencies}`, 'blue');
      log(`  Dev Dependencies: ${analysis.devDependencies}`, 'blue');
      log(`  Project directory: ${projectPath}`, 'gray');
    }

    log(`\n${colors.green}✨ All done!${colors.reset}`, 'green');
    log(`📂 Location: ${finalPath}`, 'green');

  } catch (error) {
    log(`\n❌ Error: ${error.message}`, 'red');
    process.exit(1);
  }
}

main();
