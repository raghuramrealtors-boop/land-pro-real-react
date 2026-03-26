#!/usr/bin/env node

/**
 * Interactive Web-based Theme Downloader
 * Creates an interactive CLI interface for downloading React themes
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const readline = require('readline');
const { URL } = require('url');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m'
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(`${colors.cyan}${prompt}${colors.reset} `, (answer) => {
      resolve(answer);
    });
  });
}

/**
 * Available theme sources
 */
const THEME_SOURCES = {
  1: {
    name: 'GitHub Repository',
    description: 'Download from GitHub (user/repo)',
    format: 'https://github.com/user/repo',
    process: async (input) => {
      if (!input.includes('github.com')) {
        return `https://github.com/${input}/archive/main.zip`;
      }
      const match = input.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (match) {
        const branch = input.includes('/tree/') ? input.split('/tree/')[1] : 'main';
        return `https://github.com/${match[1]}/${match[2]}/archive/${branch}.zip`;
      }
      return input;
    }
  },
  2: {
    name: 'Direct URL',
    description: 'Download from any HTTP/HTTPS URL',
    format: 'https://example.com/theme.zip',
    process: async (input) => input
  },
  3: {
    name: 'Popular React Templates',
    description: 'Choose from pre-configured templates',
    format: 'Select from menu',
    process: async () => {
      log('\n📚 Popular React Templates:\n', 'cyan');
      
      const templates = [
        { name: 'Create React App', url: 'https://github.com/facebook/create-react-app/archive/main.zip' },
        { name: 'Vite + React', url: 'https://github.com/vitejs/vite/archive/main.zip' },
        { name: 'Next.js', url: 'https://github.com/vercel/next.js/archive/canary.zip' },
        { name: 'React Native Web', url: 'https://github.com/necolas/react-native-web/archive/master.zip' },
      ];

      templates.forEach((t, i) => {
        log(`  ${i + 1}. ${t.name}`, 'green');
      });

      const choice = await question('\nSelect template (1-' + templates.length + ')');
      const selectedIndex = parseInt(choice) - 1;

      if (selectedIndex >= 0 && selectedIndex < templates.length) {
        return templates[selectedIndex].url;
      }
      
      throw new Error('Invalid selection');
    }
  }
};

/**
 * Download with progress
 */
function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destination);
    const protocol = url.startsWith('https') ? https : http;
    let downloadedSize = 0;
    let totalSize = 0;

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
      let lastPercent = 0;

      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        const percent = Math.round((downloadedSize / totalSize) * 100);

        if (percent % 10 === 0 && percent !== lastPercent) {
          process.stdout.write(`\r${colors.cyan}⏳ Progress: ${percent}%${colors.reset}`);
          lastPercent = percent;
        }
      });

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log('\n');
        resolve(destination);
      });
    }).on('error', reject);
  });
}

/**
 * Main interactive menu
 */
async function showMenu() {
  log('\n' + '='.repeat(50), 'blue');
  log('🎨 React Theme/Template Downloader', 'bold');
  log('='.repeat(50) + '\n', 'blue');

  log('Select source to download from:\n', 'cyan');

  Object.entries(THEME_SOURCES).forEach(([key, source]) => {
    log(`  ${key}. ${source.name}`, 'green');
    log(`     ${source.description}`, 'gray');
    log(`     Format: ${source.format}\n`, 'gray');
  });

  return await question('Enter choice (1-3)');
}

/**
 * Main function
 */
async function main() {
  try {
    // Show menu
    const choice = await showMenu();
    const selected = THEME_SOURCES[choice];

    if (!selected) {
      throw new Error('Invalid choice');
    }

    log(`\n✅ Selected: ${selected.name}\n`, 'green');

    // Get input
    let input = await question(`Enter ${selected.name.toLowerCase()} URL/address`);
    if (!input) {
      throw new Error('No input provided');
    }

    // Process input
    const url = await selected.process(input);
    log(`\n📡 URL: ${url}\n`, 'cyan');

    // Get destination
    const destination = await question('Enter destination directory (default: ./downloaded-theme)');
    const finalDest = destination || './downloaded-theme';

    // Create directory
    if (!fs.existsSync(finalDest)) {
      fs.mkdirSync(finalDest, { recursive: true });
    }

    // Download
    const filename = `theme-${Date.now()}.${url.includes('.zip') ? 'zip' : 'tar.gz'}`;
    const filePath = path.join(finalDest, filename);

    log(`\n📥 Starting download...`, 'cyan');
    await downloadFile(url, filePath);

    log(`✅ Downloaded successfully!`, 'green');
    log(`📂 Location: ${filePath}\n`, 'green');

    // Extract option
    const shouldExtract = await question('Extract files? (y/n)');

    if (shouldExtract.toLowerCase() === 'y') {
      log(`\n📦 Extracting...`, 'cyan');
      const { execSync } = require('child_process');

      try {
        if (filename.includes('.zip')) {
          execSync(`unzip -q "${filePath}" -d "${finalDest}"`);
        } else {
          const zlib = require('zlib');
          const tar = require('tar');
          await new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
              .pipe(zlib.createGunzip())
              .pipe(tar.x({ C: finalDest }))
              .on('finish', resolve)
              .on('error', reject);
          });
        }
        log(`✅ Extraction complete!`, 'green');
      } catch (err) {
        log(`⚠️  Extraction failed, but file is downloaded`, 'yellow');
      }
    }

    log(`\n🎉 All done!`, 'green');
    log(`Destination: ${finalDest}\n`, 'green');

  } catch (error) {
    log(`\n❌ Error: ${error.message}\n`, 'red');
  } finally {
    rl.close();
  }
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { downloadFile, THEME_SOURCES };
