# 🎨 React Theme Downloader - Complete Setup & Usage Guide

Complete solution for downloading and extracting React themes, templates, and frameworks from HTTP/HTTPS links, GitHub repositories, and NPM packages.

## 📦 What's Included

✅ **3 Different Downloader Scripts**
- Basic downloader (lightweight, straightforward)
- Advanced downloader (GitHub, NPM, analysis)
- Interactive downloader (menu-driven interface)

✅ **Full Documentation**
- README with all features explained
- Examples file with 10+ use cases
- This comprehensive guide

✅ **NPM Integration**
- Ready-to-use npm scripts
- Zero configuration needed
- Works immediately after installation

✅ **All Dependencies Installed**
- tar (v7.5.13) - for .tar.gz/.tgz extraction
- extract-zip (v2.0.1) - for .zip extraction
- Security vulnerabilities fixed

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Verify Installation
```bash
npm list tar extract-zip
```

### Step 2: Try the Interactive Downloader
```bash
npm run download:theme:interactive
```
Then follow the menu prompts to download a template.

### Step 3: Download a GitHub Theme
```bash
npm run download:theme:advanced https://github.com/vercel/next.js
```

### Step 4: Check Downloaded Files
```bash
ls ./downloaded-theme/extracted/
```

That's it! 🎉

---

## 📋 NPM Scripts Quick Reference

| Command | Purpose | Best For |
|---------|---------|----------|
| `npm run download:theme <url>` | Basic download | Quick downloads |
| `npm run download:theme:advanced <url>` | Advanced with GitHub/NPM | GitHub repos, analysis |
| `npm run download:theme:interactive` | Interactive menu | Guided experience |
| `npm run download:help` | Show help | Learning the tool |

---

## 🎯 Common Tasks

### Task 1: Download a GitHub Repository
```bash
npm run download:theme:advanced https://github.com/vercel/next.js
```

### Task 2: Download with Project Analysis
```bash
npm run download:theme:advanced https://github.com/userepo --analyze
```

### Task 3: Download from NPM Package
```bash
npm run download:theme:advanced --npm @chakra-ui/react
```

### Task 4: Download to Custom Location
```bash
npm run download:theme:advanced https://github.com/... --dest ./my-themes
```

### Task 5: Download Specific GitHub Branch
```bash
npm run download:theme:advanced https://github.com/user/repo/tree/develop
```

### Task 6: Use Interactive Menu
```bash
npm run download:theme:interactive
# Select option
# Enter URL
# Confirm extraction
```

### Task 7: Download and Don't Extract
```bash
npm run download:theme:advanced <url> --no-extract
```

---

## 📂 Output Structure

After downloading, files are organized as:

```
downloaded-theme/
│
├── theme-1234567890.zip          # Original downloaded file
│
└── extracted/                     # Extracted content
    └── project-main/              # Actual project folder
        ├── src/
        ├── public/
        ├── package.json
        ├── vite.config.js
        └── ... (rest of project)
```

---

## 🔗 Popular URLs to Download

### React Frameworks
```bash
# Next.js
npm run download:theme:advanced https://github.com/vercel/next.js

# Create React App
npm run download:theme:advanced https://github.com/facebook/create-react-app

# Vite + React
npm run download:theme https://github.com/vitejs/vite
```

### UI Component Libraries
```bash
# Material-UI
npm run download:theme:advanced https://github.com/mui/material-ui

# Chakra UI
npm run download:theme:advanced https://github.com/chakra-ui/chakra-ui

# React Bootstrap
npm run download:theme:advanced https://github.com/react-bootstrap/react-bootstrap
```

### Admin Dashboards & Templates
```bash
# Admin Dashboard React
npm run download:theme https://github.com/...

# E-commerce Template
npm run download:theme https://github.com/...
```

---

## 📚 Script Details

### Script 1: `downloadTheme.cjs` (Basic)

**When to use:** Quick downloads from any HTTP/HTTPS URL

**Command:**
```bash
node scripts/downloadTheme.cjs <url> [destination] [options]
```

**Options:**
- `--extract` - Auto-extract (default for .zip, .tar.gz)
- `--no-extract` - Skip extraction
- `--help` - Show help

**Example:**
```bash
node scripts/downloadTheme.cjs https://example.com/theme.zip

npm run download:theme https://github.com/user/theme
```

**Features:**
- ✅ Direct HTTP/HTTPS URLs
- ✅ Auto-detect file format
- ✅ Progress bar
- ✅ Automatic extraction
- ✅ Error handling

---

### Script 2: `downloadThemeAdvanced.cjs` (Advanced)

**When to use:** GitHub repos, NPM packages, or need project analysis

**Command:**
```bash
node scripts/downloadThemeAdvanced.cjs <url|package> [options]
```

**Options:**
- `--npm` - Download from NPM registry
- `--dest <path>` - Custom destination
- `--no-extract` - Skip extraction
- `--analyze` - Show project analysis
- `--help` - Show help

**Examples:**
```bash
# GitHub repository
npm run download:theme:advanced https://github.com/vercel/next.js
npm run download:theme:advanced https://github.com/user/repo/tree/develop

# NPM package
npm run download:theme:advanced --npm @chakra-ui/react

# With analysis
npm run download:theme:advanced https://github.com/... --analyze

# Custom destination
npm run download:theme:advanced https://github.com/... --dest ./my-themes
```

**Features:**
- ✅ GitHub URL parsing
- ✅ Multiple branch support
- ✅ NPM package download
- ✅ Project analysis
- ✅ Framework detection
- ✅ Dependency counting

**Analysis Output:**
```
📊 Project Analysis:
  Framework: React
  Has package.json: ✅
  Has src: ✅
  Has public: ✅
  Dependencies: 15
  Dev Dependencies: 8
```

---

### Script 3: `downloadThemeWeb.cjs` (Interactive)

**When to use:** Guided, step-by-step download experience

**Command:**
```bash
npm run download:theme:interactive
```

**Menu Options:**
1. GitHub Repository - Download from GitHub (user/repo)
2. Direct URL - Download from any HTTP/HTTPS URL
3. Popular Templates - Choose from pre-configured templates

**Popular Templates:**
- Create React App
- Vite + React
- Next.js
- React Native Web

**Features:**
- ✅ Interactive menu system
- ✅ Template library
- ✅ URL validation
- ✅ Progress indicator
- ✅ Step-by-step guidance

---

## 🔧 Advanced Usage

### Programmatic Download

```javascript
// File: lib/downloader.js
const { execSync } = require('child_process');

function downloadTheme(url, options = {}) {
  const { destination = './themes', analyze = false } = options;
  
  const script = analyze ? 'downloadThemeAdvanced.cjs' : 'downloadTheme.cjs';
  const cmd = `node scripts/${script} "${url}" "${destination}"`;
  
  execSync(cmd, { stdio: 'inherit' });
}

module.exports = { downloadTheme };

// Usage:
const { downloadTheme } = require('./lib/downloader');
downloadTheme('https://github.com/vercel/next.js', { analyze: true });
```

### Batch Download

```bash
# File: download-all.sh
#!/bin/bash

themes=(
  "https://github.com/vercel/next.js"
  "https://github.com/chakra-ui/chakra-ui"
  "https://github.com/mui/material-ui"
)

for url in "${themes[@]}"; do
  npm run download:theme:advanced "$url"
done
```

### Integration with Build Process

```json
{
  "scripts": {
    "prebuild": "npm run download:theme <url>",
    "build": "vite build",
    "postbuild": "echo Build complete!"
  }
}
```

---

## 🛠️ Troubleshooting

### Problem: "command not found" or "not recognized"
**Solution:**
```bash
# Make sure you're in the right directory
cd /path/to/newvilla-react

# Try with full node path
node scripts/downloadTheme.cjs --help
```

### Problem: Download fails with 404
**Solution:**
- Verify the URL is correct
- Check if the file exists on the server
- Try a different branch if GitHub URL
- Use `--analyze` to see what's happening

### Problem: "Permission denied"
**Solution:**
```bash
# On Windows, might need admin privileges
# Run Command Prompt as Administrator

# On Mac/Linux
sudo npm run download:theme <url>
```

### Problem: Large files timeout
**Solution:**
- Increase timeout in the script
- Check internet connection speed
- Try downloading during off-peak hours
- Split into smaller downloads

### Problem: "out of disk space"
**Solution:**
```bash
# Check available space
df -h

# Clean up old downloads
rm -rf ./downloaded-theme/
rm -rf ./node_modules/
npm ci
```

### Problem: Extract-zip or tar not found
**Solution:**
```bash
# Reinstall dependencies
npm install tar extract-zip

# Verify installation
npm list tar extract-zip
```

---

## 📊 Performance Metrics

**Download Speed Factors:**
- Internet connection (primary)
- File size
- Server response time
- System disk speed

**Typical Performance:**
- Small files (< 10MB): 1-5 seconds
- Medium files (10-100MB): 10-60 seconds
- Large files (> 100MB): 1-5 minutes

**Extraction Speed:**
- .zip files: Fast (native system call)
- .tar.gz files: Medium (Node.js decompression)

---

## 🔐 Security Best Practices

1. **Only Download from Trusted Sources**
   - Verify GitHub URLs
   - Check SSL certificates
   - Use HTTPS links

2. **Inspect Downloaded Content**
   ```bash
   # Before using, check the content
   cat ./downloaded-theme/extracted/package.json
   ```

3. **Keep Dependencies Updated**
   ```bash
   npm update tar extract-zip
   npm audit
   ```

4. **Check for Malicious Code**
   - Review main files
   - Check package.json dependencies
   - Scan for suspicious scripts

5. **Backup Important Files**
   ```bash
   cp -r ./downloaded-theme ./backup-theme
   ```

---

## 📝 Examples & Use Cases

See `scripts/EXAMPLES.md` for:
- ✅ 10+ detailed use cases
- ✅ Copy-paste ready code snippets
- ✅ Real-world integration examples
- ✅ Advanced patterns and workflows

---

## 📚 Project Structure

```
newvilla-react/
├── scripts/
│   ├── downloadTheme.cjs                 # Basic downloader
│   ├── downloadThemeAdvanced.cjs         # Advanced downloader
│   ├── downloadThemeWeb.cjs              # Interactive downloader
│   ├── README.md                         # Scripts documentation
│   └── EXAMPLES.md                       # 10+ use case examples
│
├── THEME_DOWNLOADER_GUIDE.md             # Comprehensive guide
├── ASSETS_SETUP_GUIDE.md                 # Asset setup instructions
└── package.json                          # NPM scripts defined
```

---

## ✅ Verification Checklist

- [x] All 3 scripts created (.cjs extension)
- [x] NPM scripts configured in package.json
- [x] tar and extract-zip installed
- [x] Dependencies security fixed
- [x] Documentation complete
- [x] Examples provided
- [x] Scripts tested and working

---

## 🎓 Learning Resources

### Resources for This Tool
- [Node.js File System API](https://nodejs.org/api/fs.html)
- [HTTP/HTTPS Modules](https://nodejs.org/api/https.html)
- [TAR Module Documentation](https://www.npmjs.com/package/tar)
- [Extract-ZIP Documentation](https://www.npmjs.com/package/extract-zip)

### React Theme Resources
- [GitHub Archive Downloads](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-features/downloading-source-code-archives)
- [NPM Registry Browser](https://www.npmjs.com/)
- [React Component Libraries](https://awesome-react.com/)

---

## 🤝 Contributing

To improve these scripts:
1. Fork the repository
2. Create a feature branch
3. Add improvements
4. Test thoroughly
5. Submit pull request

---

## 📞 Support & Help

**Getting Help:**

1. Check the Troubleshooting section above
2. Review `scripts/README.md` for detailed documentation
3. See `scripts/EXAMPLES.md` for code examples
4. Run `npm run download:help` for usage info
5. Check your internet connection and disk space

**Common Issues:**
- Files not downloading? → Check internet connection
- Extraction failing? → Ensure tar/extract-zip installed
- Permission issues? → Run with appropriate privileges
- Disk full? → Free up space or move destination

---

## 📈 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Mar 26, 2026 | Initial release with 3 downloaders |

---

## 📄 License

These scripts are provided as-is for use in your React projects.

---

## 🎉 You're All Set!

Everything is configured and ready to use. Start downloading themes with:

```bash
npm run download:theme:interactive
```

Or visit `scripts/README.md` for more detailed instructions.

**Happy themeing! 🎨**

---

**Last Updated:** March 26, 2026  
**Status:** ✅ Production Ready  
**Tested and Verified:** ✅ All Scripts Working

Made with ❤️ for React developers
