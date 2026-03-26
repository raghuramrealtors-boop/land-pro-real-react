# 🎨 React Theme/Template Downloader Guide

Complete solutions for downloading and extracting React themes from HTTP links.

## 📦 Three Downloader Options

### 1. **Basic Downloader** (`downloadTheme.js`)
Simple, straightforward theme downloader with automatic extraction.

#### Installation
```bash
npm install tar extract-zip
```

#### Usage
```bash
# Basic usage
node scripts/downloadTheme.js <url>

# With custom destination
node scripts/downloadTheme.js <url> ./my-theme

# Without extraction
node scripts/downloadTheme.js <url> ./my-theme --no-extract

# Show help
node scripts/downloadTheme.js --help
```

#### Examples
```bash
# Download from GitHub
node scripts/downloadTheme.js https://github.com/user/react-theme

# Download from direct link
node scripts/downloadTheme.js https://example.com/theme.zip

# Download and save to specific folder
node scripts/downloadTheme.js https://example.com/theme.zip ./themes/my-theme

# Download without extracting
node scripts/downloadTheme.js https://example.com/theme.zip --no-extract
```

---

### 2. **Advanced Downloader** (`downloadThemeAdvanced.js`)
Feature-rich downloader with GitHub support, NPM packages, and project analysis.

#### Features
- ✅ GitHub repository direct support
- ✅ Multiple branch/release support
- ✅ NPM package download
- ✅ Project structure analysis
- ✅ Automatic framework detection
- ✅ Dependency counting

#### Usage
```bash
# GitHub repository
node scripts/downloadThemeAdvanced.js https://github.com/user/repo

# Specific GitHub branch
node scripts/downloadThemeAdvanced.js https://github.com/user/repo/tree/develop

# Direct URL
node scripts/downloadThemeAdvanced.js https://example.com/theme.zip

# NPM package
node scripts/downloadThemeAdvanced.js --npm react-theme

# With custom destination
node scripts/downloadThemeAdvanced.js <url> --dest ./themes

# Skip extraction
node scripts/downloadThemeAdvanced.js <url> --no-extract

# Analyze project structure
node scripts/downloadThemeAdvanced.js <url> --analyze

# Show help
node scripts/downloadThemeAdvanced.js --help
```

#### Examples
```bash
# Download React Template from GitHub and analyze
node scripts/downloadThemeAdvanced.js https://github.com/vercel/next.js --analyze

# Download from specific branch
node scripts/downloadThemeAdvanced.js https://github.com/user/react-theme/tree/main

# Download NPM package with analysis
node scripts/downloadThemeAdvanced.js --npm awesome-react-theme --analyze

# Custom destination with analysis
node scripts/downloadThemeAdvanced.js https://github.com/...  --dest ./downloaded --analyze
```

#### Output Example
```
📊 Project Analysis:
  Framework: React
  Has package.json: ✅
  Has src: ✅
  Has public: ✅
  Has components: ✅
  Dependencies: 12
  Dev Dependencies: 8
  Project directory: ./downloaded/extracted/theme-main
```

---

### 3. **Interactive Web Downloader** (`downloadThemeWeb.js`)
Interactive CLI with menu-driven interface for easy theme selection and download.

#### Features
- ✅ Interactive menu system
- ✅ Popular templates library
- ✅ GitHub URL parsing
- ✅ Direct URL support
- ✅ Progress indicator
- ✅ Optional extraction

#### Usage
```bash
# Start interactive mode
node scripts/downloadThemeWeb.js

# Then follow the prompts:
# 1. Select source (GitHub, URL, Popular Templates)
# 2. Enter URL/address
# 3. Choose destination
# 4. Confirm extraction
```

#### Menu Options
```
1. GitHub Repository
   - Download from GitHub (user/repo)
   
2. Direct URL
   - Download from any HTTP/HTTPS URL
   
3. Popular React Templates
   - Create React App
   - Vite + React
   - Next.js
   - React Native Web
```

---

## 🚀 Complete Installation Setup

```bash
# 1. Install dependencies
npm install tar extract-zip

# 2. Make scripts executable (on Linux/Mac)
chmod +x scripts/downloadTheme.js
chmod +x scripts/downloadThemeAdvanced.js
chmod +x scripts/downloadThemeWeb.js

# 3. Run from anywhere
node scripts/downloadTheme.js <url>
```

---

## 📋 Supported File Formats

| Format | Support | Extension |
|--------|---------|-----------|
| ZIP | ✅ Full | `.zip` |
| TAR.GZ | ✅ Full | `.tar.gz`, `.tgz` |
| Other HTTP Files | ✅ Download Only | `.*` |

---

## 🎯 Use Cases

### Scenario 1: Download a GitHub React Theme
```bash
node scripts/downloadThemeAdvanced.js https://github.com/creativetimofficial/material-dashboard-react
```

### Scenario 2: Download and Analyze a Template
```bash
node scripts/downloadThemeAdvanced.js https://github.com/vercel/next.js/tree/main --analyze
```

### Scenario 3: Interactive Download Session
```bash
node scripts/downloadThemeWeb.js
# Choose option 3 for popular templates
# Select Create React App template
# Let it download and extract
```

### Scenario 4: Download Multiple Themes
```bash
node scripts/downloadTheme.js https://github.com/user/theme1 ./themes/theme1
node scripts/downloadTheme.js https://github.com/user/theme2 ./themes/theme2
node scripts/downloadTheme.js https://github.com/user/theme3 ./themes/theme3
```

### Scenario 5: Download NPM Package
```bash
node scripts/downloadThemeAdvanced.js --npm @material-ui/core
```

---

## 🔗 Popular React Theme Sources

### GitHub
- **Next.js** - https://github.com/vercel/next.js
- **Create React App** - https://github.com/facebook/create-react-app
- **React Bootstrap** - https://github.com/react-bootstrap/react-bootstrap
- **Material-UI** - https://github.com/mui/material-ui
- **Chakra UI** - https://github.com/chakra-ui/chakra-ui

### NPM Packages
```bash
# Popular theme packages
node scripts/downloadThemeAdvanced.js --npm @chakra-ui/react
node scripts/downloadThemeAdvanced.js --npm @mui/material
node scripts/downloadThemeAdvanced.js --npm react-bootstrap
node scripts/downloadThemeAdvanced.js --npm tailwindcss
```

### Direct Links
```bash
# Admin Templates
https://example.com/admin-dashboard.zip
https://templates.github.io/theme.zip

# UI Kits
https://cdn.example.com/uikit.tar.gz
```

---

## 💾 File Organization

After downloading, files are organized as:

```
./downloaded-theme/
├── theme-1234567890.zip          # Original downloaded file
└── extracted/                     # Extracted content
    ├── theme-name-main/           # Project folder
    │   ├── src/
    │   ├── public/
    │   ├── package.json
    │   └── ...
    └── ...
```

---

## 🛠️ Advanced: Create Custom Script

```javascript
// custom-downloader.js
const { downloadFile } = require('./scripts/downloadThemeWeb');

async function downloadMyTheme() {
  const url = 'https://github.com/user/my-react-theme/archive/main.zip';
  const destination = './my-themes/custom-theme.zip';
  
  try {
    await downloadFile(url, destination);
    console.log('✅ Downloaded!');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

downloadMyTheme();
```

---

## 🔧 Troubleshooting

### Issue: "Extract-zip not found"
**Solution:**
```bash
npm install extract-zip
```

### Issue: "Unzip command not found" (Linux/Mac)
**Solution:**
```bash
# Ubuntu/Debian
sudo apt-get install unzip

# macOS
brew install unzip
```

### Issue: Download fails with 404
**Solution:**
- Check URL is correct
- Verify the file exists on the server
- Try alternative branch if GitHub URL

### Issue: Large files timeout
**Solution:**
```javascript
// Edit timeout in script (if needed)
protocol.get(url, { timeout: 60000 }, callback);
```

---

## 📊 Performance Tips

1. **Use Advanced Downloader** for GitHub URLs (faster parsing)
2. **Skip extraction** if script only needs to download
3. **Use dedicated folder** to avoid merging with existing files
4. **Check destination disk space** before large downloads

---

## ✅ Features Comparison

| Feature | Basic | Advanced | Interactive |
|---------|-------|----------|-------------|
| Direct URL | ✅ | ✅ | ✅ |
| GitHub Support | Basic | ✅ Full | ✅ Full |
| NPM Packages | ❌ | ✅ | ❌ |
| Auto Extract | ✅ | ✅ | ✅ |
| Project Analysis | ❌ | ✅ | ❌ |
| Menu Interface | ❌ | ❌ | ✅ |
| Progress Bar | ✅ | ✅ | ✅ |
| Batch Download | Manual | Manual | ❌ |

---

## 📝 Example Workflows

### Workflow 1: Quick Download
```bash
node scripts/downloadTheme.js https://example.com/theme.zip
```

### Workflow 2: GitHub Analysis
```bash
node scripts/downloadThemeAdvanced.js https://github.com/user/theme --analyze
```

### Workflow 3: Interactive Menu
```bash
node scripts/downloadThemeWeb.js
# Follow prompts → Select template → Download
```

### Workflow 4: Batch Download
```bash
for theme in themes.txt; do
  node scripts/downloadTheme.js $theme ./themes/
done
```

---

## 🎓 Learning Resources

- [Node.js File System](https://nodejs.org/api/fs.html)
- [HTTP/HTTPS Requests](https://nodejs.org/api/https.html)
- [TAR Extraction](https://www.npmjs.com/package/tar)
- [ZIP Extraction](https://www.npmjs.com/package/extract-zip)

---

**Last Updated:** March 26, 2026  
**Version:** 1.0  
**Status:** ✅ Production Ready
