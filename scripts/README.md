# 📜 Scripts Directory - React Theme Downloader

This directory contains utility scripts for downloading and extracting React themes and templates from HTTP/HTTPS links, including GitHub repositories and npm packages.

## 🚀 Quick Start

### Installation

```bash
# Already have tar and extract-zip installed
# If not, run:
npm install tar extract-zip
```

### NPM Scripts (Easy Mode)

```bash
# Basic downloader
npm run download:theme https://github.com/user/theme

# Advanced downloader with GitHub/NPM support
npm run download:theme:advanced https://github.com/user/theme

# Interactive menu downloader
npm run download:theme:interactive

# Show help
npm run download:help
```

---

## 📋 Scripts Overview

### 1. `downloadTheme.js` - Basic Downloader ⚡

**Purpose:** Simple, lightweight theme downloader  
**Best for:** Quick downloads from any HTTP/HTTPS URL

**Usage:**
```bash
node scripts/downloadTheme.js <url> [destination] [options]
```

**Examples:**
```bash
# Download and auto-extract
node scripts/downloadTheme.js https://example.com/theme.zip

# Custom destination
node scripts/downloadTheme.js https://example.com/theme.zip ./my-themes

# Skip extraction
node scripts/downloadTheme.js https://example.com/theme.zip --no-extract
```

**Features:**
- ✅ Direct HTTP/HTTPS downloads
- ✅ Auto-detect file type (.zip, .tar.gz)
- ✅ Progress indicator
- ✅ Automatic extraction
- ✅ Error handling

---

### 2. `downloadThemeAdvanced.js` - Advanced Downloader 🚀

**Purpose:** Feature-rich downloader with GitHub and npm support  
**Best for:** GitHub repos, multiple branches, project analysis

**Usage:**
```bash
node scripts/downloadThemeAdvanced.js <url|package> [options]
```

**Options:**
```
--npm              Download from npm registry
--dest <path>      Custom destination (default: ./downloaded-theme)
--no-extract       Skip extraction
--analyze          Show detailed project analysis
--help             Show usage help
```

**Examples:**
```bash
# GitHub repository
node scripts/downloadThemeAdvanced.js https://github.com/user/react-theme

# Specific branch
node scripts/downloadThemeAdvanced.js https://github.com/user/repo/tree/develop

# NPM package
node scripts/downloadThemeAdvanced.js --npm @chakra-ui/react

# GitHub with analysis
node scripts/downloadThemeAdvanced.js https://github.com/vercel/next.js --analyze

# Custom destination
node scripts/downloadThemeAdvanced.js https://github.com/... --dest ./themes
```

**Features:**
- ✅ GitHub URL parsing
- ✅ Multiple branch support
- ✅ NPM package download
- ✅ Project analysis
- ✅ Framework detection
- ✅ Dependency counting
- ✅ Progress bar

**Analysis Output:**
```
📊 Project Analysis:
  Framework: React
  Has package.json: ✅
  Has src: ✅
  Dependencies: 15
  Dev Dependencies: 8
```

---

### 3. `downloadThemeWeb.js` - Interactive Downloader 🎨

**Purpose:** User-friendly interactive CLI interface  
**Best for:** Users who prefer guided experience

**Usage:**
```bash
node scripts/downloadThemeWeb.js
```

**Features:**
- ✅ Interactive menu system
- ✅ Popular templates library
- ✅ URL validation
- ✅ Progress indicator
- ✅ Extraction confirmation
- ✅ Step-by-step guidance

**Popular Templates Included:**
1. Create React App
2. Vite + React
3. Next.js
4. React Native Web

---

## 🎯 Common Use Cases

### Use Case 1: Download from GitHub

```bash
# Using basic downloader
node scripts/downloadTheme.js https://github.com/shadcn/ui

# Using advanced downloader
npm run download:theme:advanced https://github.com/shadcn/ui
```

### Use Case 2: Download with Analysis

```bash
npm run download:theme:advanced https://github.com/vercel/next.js --analyze
```

### Use Case 3: Download from NPM

```bash
npm run download:theme:advanced --npm @mui/material
```

### Use Case 4: Interactive Selection

```bash
npm run download:theme:interactive
# Follow the menu prompts
```

### Use Case 5: Multiple Themes

```bash
# Create a batch download script
node scripts/downloadTheme.js https://github.com/user/theme1 ./themes/1
node scripts/downloadTheme.js https://github.com/user/theme2 ./themes/2
node scripts/downloadTheme.js https://github.com/user/theme3 ./themes/3
```

---

## 📊 Features Comparison

| Feature | Basic | Advanced | Interactive |
|---------|-------|----------|-------------|
| Direct URL | ✅ | ✅ | ✅ |
| GitHub Support | Basic | ✅ Full | ✅ Full |
| NPM Packages | ❌ | ✅ | ❌ |
| Branch Selection | ❌ | ✅ | ❌ |
| Auto Extract | ✅ | ✅ | ✅ |
| Project Analysis | ❌ | ✅ | ❌ |
| Menu Interface | ❌ | ❌ | ✅ |
| Terminal UI | Basic | Intermediate | Advanced |
| Command Line | ✅ | ✅ | ❌ |

---

## 📁 Output Structure

After download, files are organized as:

```
./downloaded-theme/
├── theme-1234567890.zip           # Original file
└── extracted/                      # Extracted folder
    └── theme-name-main/            # Project content
        ├── src/
        ├── public/
        ├── package.json
        └── ...
```

---

## 🔗 Popular GitHub Repositories

### React Frameworks
- **Next.js** - https://github.com/vercel/next.js
- **Create React App** - https://github.com/facebook/create-react-app
- **Vite** - https://github.com/vitejs/vite
- **Remix** - https://github.com/remix-run/remix

### UI Libraries
- **Material-UI** - https://github.com/mui/material-ui
- **Chakra UI** - https://github.com/chakra-ui/chakra-ui
- **React Bootstrap** - https://github.com/react-bootstrap/react-bootstrap
- **Tailwind CSS** - https://github.com/tailwindlabs/tailwindcss

### Admin Templates
- **Admin Dashboard** - https://github.com/...
- **React Admin** - https://github.com/marmelab/react-admin

### E-commerce Templates
- **Commerce** - https://github.com/...

---

## 🛠️ Installation Tips

### Windows
```bash
# Download as Administrator if permission issues
npm install tar extract-zip
```

### macOS
```bash
# Might need unzip
brew install unzip
npm install tar extract-zip
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install unzip
npm install tar extract-zip
```

---

## 🐛 Troubleshooting

### Problem: "unzip: command not found"
**Solution:**
```bash
# Ubuntu/Debian
sudo apt-get install unzip

# macOS
brew install unzip

# Windows: Already included with Node.js
```

### Problem: "extract-zip" not installed
**Solution:**
```bash
npm install extract-zip
```

### Problem: Download timeout
**Solution:**
```bash
# Try advanced downloader (better error handling)
npm run download:theme:advanced <url>

# Or check your internet connection
```

### Problem: Permission denied
**Solution:**
```bash
# Run as administrator (Windows)
# Or use sudo (Linux/Mac)
```

### Problem: Large files are slow
**Solution:**
- Check internet connection
- Try a different file format (.tar.gz might be faster than .zip)
- Consider downloading during off-peak hours

---

## 💡 Tips & Tricks

### 1. Save to Environment Variable
```bash
# Linux/Mac
THEME_URL=https://github.com/user/theme node scripts/downloadTheme.js $THEME_URL

# Windows
set THEME_URL=https://github.com/user/theme
node scripts/downloadTheme.js %THEME_URL%
```

### 2. Download with Timestamp
```bash
node scripts/downloadTheme.js <url> "./themes/$(date +%s)"
```

### 3. Parse Theme Name from GitHub
```bash
# Extract repo name automatically
REPO="user/react-theme"
node scripts/downloadThemeAdvanced.js https://github.com/$REPO
```

### 4. Batch Download Script
```bash
# themes.txt
https://github.com/user/theme1
https://github.com/user/theme2
https://github.com/user/theme3

# Then run:
cat themes.txt | while read url; do
  node scripts/downloadTheme.js "$url"
done
```

---

## 🔐 Security Notes

1. **Only download from trusted sources**
   - Verify GitHub URLs before downloading
   - Be cautious with unknown URLs

2. **Check extracted content**
   - Scan for suspicious code
   - Review package.json dependencies
   - Check for sensitive files

3. **Keep dependencies updated**
   ```bash
   npm update tar extract-zip
   ```

4. **Backup important files**
   ```bash
   cp -r ./downloaded-theme ./backup/
   ```

---

## 📚 Resources

- [Node.js File System](https://nodejs.org/api/fs.html)
- [HTTP/HTTPS Requests](https://nodejs.org/api/https.html)
- [TAR Module](https://www.npmjs.com/package/tar)
- [Extract ZIP](https://www.npmjs.com/package/extract-zip)
- [GitHub Archive API](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives)

---

## 📞 Support

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Verify your internet connection
3. Update to latest Node.js version
4. Run `npm install` to ensure dependencies
5. Check file permissions

---

## 📝 Examples File

See `THEME_DOWNLOADER_GUIDE.md` for comprehensive examples and workflows.

---

**Version:** 1.0  
**Last Updated:** March 26, 2026  
**Status:** ✅ Production Ready

Made with ❤️ for React developers
