#!/usr/bin/env node

/**
 * Example Usage: Download React Themes Programmatically
 * 
 * This file shows how to use the downloader functions directly in your Node.js code
 * instead of from the command line.
 */

// Example 1: Simple Command Line Execution
console.log('📚 Example 1: Basic Download via Command Line\n');
console.log('Command:');
console.log('  node scripts/downloadTheme.js https://github.com/user/theme\n');

// Example 2: Using child_process to run scripts
console.log('📚 Example 2: Run Script from Node.js\n');

const { execSync } = require('child_process');
const exampleDownload = () => {
  try {
    console.log('Example code:');
    console.log(`
const { execSync } = require('child_process');

// Download from GitHub
execSync('node scripts/downloadTheme.js https://github.com/vercel/next.js');

// Download with custom destination
execSync('node scripts/downloadTheme.js https://github.com/... ./my-theme');

// Download without extracting
execSync('node scripts/downloadTheme.js https://example.com/theme.zip --no-extract');
    `);
  } catch (error) {
    console.error('Error:', error.message);
  }
};

// Example 3: NPM Scripts
console.log('📚 Example 3: Using NPM Scripts\n');
console.log('Added to package.json:');
console.log(`
"scripts": {
  "download:theme": "node scripts/downloadTheme.js",
  "download:theme:advanced": "node scripts/downloadThemeAdvanced.js",
  "download:theme:interactive": "node scripts/downloadThemeWeb.js"
}

Usage:
  npm run download:theme <url>
  npm run download:theme:advanced <url> --analyze
  npm run download:theme:interactive
`);

// Example 4: Programmatic Download Function
console.log('📚 Example 4: Create a Wrapper Function\n');
console.log(`
// Create a file: lib/themeDownloader.js

const { execSync } = require('child_process');
const path = require('path');

function downloadTheme(url, options = {}) {
  const {
    destination = './downloaded-themes',
    extract = true,
    analyze = false
  } = options;

  try {
    let command = 'node scripts/downloadTheme.js';
    
    if (analyze) {
      command = 'node scripts/downloadThemeAdvanced.js';
      command += ' --analyze';
    }
    
    command += \` "\${url}"\`;
    
    if (destination) {
      command += \` "\${destination}"\`;
    }
    
    if (!extract) {
      command += ' --no-extract';
    }

    console.log('Downloading theme...');
    execSync(command, { stdio: 'inherit' });
    console.log('✅ Download complete!');
    
    return path.resolve(destination);
  } catch (error) {
    console.error('❌ Download failed:', error.message);
    throw error;
  }
}

module.exports = { downloadTheme };

// Usage in your app:
const { downloadTheme } = require('./lib/themeDownloader');

// Download React theme
try {
  downloadTheme('https://github.com/user/react-theme', {
    destination: './themes/my-theme',
    extract: true,
    analyze: true
  });
} catch (error) {
  console.error('Failed:', error);
}
`);

// Example 5: Batch Download
console.log('📚 Example 5: Batch Download Multiple Themes\n');
console.log(`
// File: lib/batchDownloader.js

const { execSync } = require('child_process');
const path = require('path');

const themes = [
  {
    name: 'admin-dashboard',
    url: 'https://github.com/user/admin-dashboard'
  },
  {
    name: 'ecommerce',
    url: 'https://github.com/user/ecommerce-theme'
  },
  {
    name: 'blog',
    url: 'https://github.com/user/blog-theme'
  }
];

function downloadAllThemes() {
  const baseDir = './downloaded-themes';
  
  themes.forEach((theme, index) => {
    console.log(\`\\n📥 [\${index + 1}/\${themes.length}] Downloading \${theme.name}...\`);
    
    const destination = path.join(baseDir, theme.name);
    const command = \`node scripts/downloadTheme.js "\${theme.url}" "\${destination}"\`;
    
    try {
      execSync(command, { stdio: 'inherit' });
      console.log(\`✅ \${theme.name} downloaded successfully!\`);
    } catch (error) {
      console.error(\`❌ Failed to download \${theme.name}\`);
    }
  });
  
  console.log('\\n🎉 All downloads complete!');
}

downloadAllThemes();
`);

// Example 6: Integration with Build Process
console.log('📚 Example 6: Integrate with Build Process\n');
console.log(`
// In your package.json:

"scripts": {
  "prebuild": "node scripts/downloadTheme.js https://... --no-extract",
  "build": "vite build",
  "postbuild": "echo 'Build complete!' "
}

// Or with custom script:

const { execSync } = require('child_process');

async function buildWithTheme() {
  try {
    // Step 1: Download latest theme
    console.log('📥 Downloading latest theme...');
    execSync('npm run download:theme:advanced <url> --analyze');
    
    // Step 2: Install dependencies
    console.log('📦 Installing dependencies...');
    execSync('npm install');
    
    // Step 3: Build
    console.log('🔨 Building application...');
    execSync('npm run build');
    
    console.log('✅ Build complete with latest theme!');
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

buildWithTheme();
`);

// Example 7: Download from Environment Variable
console.log('📚 Example 7: Environment Variable Configuration\n');
console.log(`
// File: config/themeConfig.js

const path = require('path');

const themeConfig = {
  // URLs from environment variables or defaults
  defaultTheme: process.env.REACT_THEME_URL || 'https://github.com/vercel/next.js',
  
  downloadDir: process.env.REACT_THEME_DIR || './downloaded-themes',
  
  // Pre-configured templates
  templates: {
    'nextjs': 'https://github.com/vercel/next.js',
    'create-react-app': 'https://github.com/facebook/create-react-app',
    'vite': 'https://github.com/vitejs/vite',
    'remix': 'https://github.com/remix-run/remix'
  },
  
  // Custom command builder
  buildCommand(templateKey, options = {}) {
    const url = this.templates[templateKey];
    if (!url) throw new Error(\`Unknown template: \${templateKey}\`);
    
    const { destination, extract = true } = options;
    
    let cmd = 'node scripts/downloadTheme.js';
    cmd += \` "\${url}"\`;
    if (destination) cmd += \` "\${destination}"\`;
    if (!extract) cmd += ' --no-extract';
    
    return cmd;
  }
};

module.exports = themeConfig;

// Usage:
const config = require('./config/themeConfig');
const { execSync } = require('child_process');

const cmd = config.buildCommand('nextjs', {
  destination: config.downloadDir + '/nextjs'
});

execSync(cmd);
`);

// Example 8: GitHub API Integration
console.log('📚 Example 8: GitHub API Integration\n');
console.log(`
// File: lib/githubThemeManager.js

const https = require('https');

function getLatestGithubRelease(owner, repo) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: \`/repos/\${owner}/\${repo}/releases/latest\`,
      headers: { 'User-Agent': 'React-Theme-Downloader' }
    };
    
    https.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const release = JSON.parse(data);
          resolve(release.zipball_url);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function downloadLatestTheme(owner, repo, destination) {
  const { execSync } = require('child_process');
  
  try {
    const zipUrl = await getLatestGithubRelease(owner, repo);
    console.log(\`📥 Downloading latest release from \${owner}/\${repo}\`);
    execSync(\`node scripts/downloadTheme.js "\${zipUrl}" "\${destination}"\`);
    console.log('✅ Latest theme downloaded!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Usage:
downloadLatestTheme('vercel', 'next.js', './themes/nextjs-latest');
`);

// Example 9: Validation and Error Handling
console.log('📚 Example 9: Robust Error Handling\n');
console.log(`
// File: lib/safeThemeDownload.js

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class ThemeDownloadError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
}

function validateUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    throw new ThemeDownloadError('Invalid URL format', 'INVALID_URL');
  }
}

function checkDiskSpace(directory) {
  // Simple check - ensure directory is writable
  try {
    fs.accessSync(directory, fs.constants.W_OK);
    return true;
  } catch {
    throw new ThemeDownloadError(
      \`Cannot write to: \${directory}\`,
      'NO_WRITE_PERMISSION'
    );
  }
}

async function safeDownloadTheme(url, destination = './downloaded-theme') {
  try {
    // Validate
    validateUrl(url);
    
    // Create destination if needed
    if (!fs.existsSync(destination)) {
      fs.mkdirSync(destination, { recursive: true });
    }
    
    // Check permissions
    checkDiskSpace(destination);
    
    // Download
    console.log(\`📥 Downloading from: \${url}\`);
    execSync(\`node scripts/downloadTheme.js "\${url}" "\${destination}"\`);
    
    console.log('✅ Download successful!');
    return path.resolve(destination);
    
  } catch (error) {
    if (error instanceof ThemeDownloadError) {
      console.error(\`❌ Download error [\${error.code}]: \${error.message}\`);
    } else {
      console.error('❌ Unexpected error:', error.message);
    }
    throw error;
  }
}

module.exports = { safeDownloadTheme, ThemeDownloadError };
`);

// Example 10: Express API Endpoint
console.log('📚 Example 10: Express.js API Endpoint\n');
console.log(`
// File: routes/theme.js

const express = require('express');
const { execSync } = require('child_process');
const router = express.Router();

// POST /api/theme/download
router.post('/download', async (req, res) => {
  try {
    const { url, destination = './themes' } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL required' });
    }
    
    // Validate URL
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ error: 'Invalid URL' });
    }
    
    // Download in background
    execSync(\`node scripts/downloadTheme.js "\${url}" "\${destination}"\`);
    
    res.json({
      success: true,
      message: 'Theme downloaded successfully',
      location: destination
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

// Usage:
// POST /api/theme/download
// {
//   "url": "https://github.com/user/theme",
//   "destination": "./themes/my-theme"
// }
`);

console.log('\n✅ All examples loaded!\n');
console.log('See individual files for complete code examples and usage patterns.\n');
