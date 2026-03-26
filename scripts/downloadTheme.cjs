#!/usr/bin/env node

/**
 * React Theme/Template Downloader
 * Downloads and extracts React themes from HTTP links
 * 
 * Usage:
 *   node scripts/downloadTheme.js <url> [destination]
 *   node scripts/downloadTheme.js <url> [destination] [options]
 * 
 * Examples:
 *   node scripts/downloadTheme.js https://example.com/theme.zip
 *   node scripts/downloadTheme.js https://example.com/theme.zip ./my-theme
 *   node scripts/downloadTheme.js https://github.com/user/repo/archive/main.zip --extract
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { URL } = require('url');
const zlib = require('zlib');
const tar = require('tar');

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

/**
 * Log with color
 */
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Show usage/help
 */
function showHelp() {
  console.log(`
${colors.blue}React Theme/Template Downloader${colors.reset}

${colors.cyan}Usage:${colors.reset}
  node scripts/downloadTheme.js <url> [destination] [options]

${colors.cyan}Arguments:${colors.reset}
  <url>          - HTTP/HTTPS link to the theme file (zip, tar.gz, tgz)
  [destination]  - Where to extract/save (default: ./downloaded-theme)

${colors.cyan}Options:${colors.reset}
  --extract      - Auto-extract if compressed (default: true for .zip, .tar.gz)
  --no-extract   - Don't extract after download
  --help         - Show this help message

${colors.cyan}Examples:${colors.reset}
  node scripts/downloadTheme.js https://example.com/theme.zip
  node scripts/downloadTheme.js https://example.com/theme.zip ./my-theme
  node scripts/downloadTheme.js https://github.com/user/repo/archive/main.zip --no-extract

${colors.cyan}Supported Formats:${colors.reset}
  - .zip files (extracted with native unzip or tar)
  - .tar.gz / .tgz files (extracted with tar)
  - Any HTTP/HTTPS file
  `);
}

/**
 * Parse command line arguments
 */
function parseArgs(args) {
  const config = {
    url: null,
    destination: './downloaded-theme',
    extract: true,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === '--help') {
      config.help = true;
    } else if (arg === '--no-extract') {
      config.extract = false;
    } else if (arg === '--extract') {
      config.extract = true;
    } else if (!config.url && (arg.startsWith('http://') || arg.startsWith('https://'))) {
      config.url = arg;
    } else if (!config.url) {
      config.url = arg;
    } else if (config.destination === './downloaded-theme') {
      config.destination = arg;
    }
  }

  return config;
}

/**
 * Get file extension
 */
function getFileExtension(url) {
  const urlObj = new URL(url);
  const pathname = urlObj.pathname;
  return path.extname(pathname).toLowerCase();
}

/**
 * Download file from URL
 */
function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const protocol = urlObj.protocol === 'https:' ? https : http;

    log(`📥 Downloading from: ${url}`, 'cyan');

    const file = fs.createWriteStream(destination);
    let totalSize = 0;
    let downloadedSize = 0;

    protocol.get(url, (response) => {
      // Check for redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadFile(response.headers.location, destination)
          .then(resolve)
          .catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: HTTP ${response.statusCode}`));
        return;
      }

      totalSize = parseInt(response.headers['content-length'], 10);

      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        const percent = Math.round((downloadedSize / totalSize) * 100);
        const mb = (downloadedSize / (1024 * 1024)).toFixed(2);
        const totalMb = (totalSize / (1024 * 1024)).toFixed(2);
        process.stdout.write(`\r⏳ Downloading: ${percent}% (${mb}MB / ${totalMb}MB)`);
      });

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log('\n');
        log(`✅ Downloaded successfully: ${destination}`, 'green');
        resolve(destination);
      });
    }).on('error', reject);
  });
}

/**
 * Extract ZIP file
 */
function extractZip(zipPath, destination) {
  return new Promise((resolve, reject) => {
    log(`📦 Extracting ZIP file...`, 'cyan');

    try {
      const extract = require('extract-zip');
      
      extract(zipPath, { dir: destination })
        .then(() => {
          log(`✅ ZIP extracted successfully`, 'green');
          resolve(destination);
        })
        .catch(reject);
    } catch (e) {
      // Fallback: try using tar if extract-zip is not available
      log(`⚠️  extract-zip not found, trying alternative method...`, 'yellow');
      
      const { execSync } = require('child_process');
      try {
        execSync(`unzip -q "${zipPath}" -d "${destination}"`);
        log(`✅ ZIP extracted successfully (using system unzip)`, 'green');
        resolve(destination);
      } catch (err) {
        reject(new Error('Failed to extract ZIP file. Install extract-zip: npm install extract-zip'));
      }
    }
  });
}

/**
 * Extract TAR.GZ file
 */
function extractTarGz(tarPath, destination) {
  return new Promise((resolve, reject) => {
    log(`📦 Extracting TAR.GZ file...`, 'cyan');

    fs.createReadStream(tarPath)
      .pipe(zlib.createGunzip())
      .pipe(tar.x({ C: destination }))
      .on('finish', () => {
        log(`✅ TAR.GZ extracted successfully`, 'green');
        resolve(destination);
      })
      .on('error', reject);
  });
}

/**
 * Extract file based on extension
 */
function extractFile(filePath, destination) {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.zip') {
    return extractZip(filePath, destination);
  } else if (ext === '.gz' || ext === '.tgz') {
    return extractTarGz(filePath, destination);
  } else {
    return Promise.reject(new Error(`Unsupported file format: ${ext}`));
  }
}

/**
 * Main function
 */
async function main() {
  const args = process.argv.slice(2);
  const config = parseArgs(args);

  if (config.help || !config.url) {
    showHelp();
    process.exit(config.url ? 0 : 1);
  }

  try {
    // Validate URL
    new URL(config.url);

    // Create destination directory if it doesn't exist
    if (!fs.existsSync(config.destination)) {
      fs.mkdirSync(config.destination, { recursive: true });
      log(`📁 Created directory: ${config.destination}`, 'green');
    }

    // Get file extension
    const ext = getFileExtension(config.url);
    const filename = path.basename(new URL(config.url).pathname) || `theme${ext}`;
    const downloadPath = path.join(config.destination, filename);

    // Download file
    await downloadFile(config.url, downloadPath);

    // Check if should extract
    const shouldExtract = config.extract && (ext === '.zip' || ext === '.gz' || ext === '.tgz');

    if (shouldExtract) {
      const extractDestination = path.join(config.destination, 'extracted');
      
      if (!fs.existsSync(extractDestination)) {
        fs.mkdirSync(extractDestination, { recursive: true });
      }

      await extractFile(downloadPath, extractDestination);

      log(`\n${colors.green}✨ Theme downloaded and extracted successfully!${colors.reset}`);
      log(`📂 Location: ${extractDestination}`, 'green');
      log(`📄 Original file: ${downloadPath}`, 'green');
    } else {
      log(`\n${colors.green}✨ Theme downloaded successfully!${colors.reset}`);
      log(`📂 Location: ${downloadPath}`, 'green');
    }

  } catch (error) {
    log(`\n❌ Error: ${error.message}`, 'red');
    console.error(error);
    process.exit(1);
  }
}

// Run main function
main();
