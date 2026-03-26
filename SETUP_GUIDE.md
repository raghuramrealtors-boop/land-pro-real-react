# NewVilla React App - Setup Guide

## 🎯 Prerequisites

Before you start, make sure you have:
- Windows, macOS, or Linux
- Internet connection
- Administrator access (for Windows)

## 📦 Step 1: Install Node.js

Node.js is required to run this React application.

### Windows
1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the instructions
4. Restart your computer after installation
5. Open PowerShell and verify installation:
   ```powershell
   node --version
   npm --version
   ```

### macOS
```bash
# Using Homebrew (recommended)
brew install node

# Or download from https://nodejs.org/
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install nodejs npm
```

## 🚀 Step 2: Setup the React App

### Option A: Using Batch File (Windows)
1. Navigate to the `newvilla-react` folder
2. Double-click `setup.bat`
3. Wait for the installation to complete
4. Press any key to close the window

### Option B: Using Shell Script (macOS/Linux)
1. Navigate to the `newvilla-react` folder
2. Run the setup script:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

### Option C: Manual Setup (All Platforms)
1. Open terminal/PowerShell
2. Navigate to the project folder:
   ```bash
   cd path/to/newvilla-react
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## 🔧 Step 3: Run Development Server

Once setup is complete, start the development server:

```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

## 📁 Project Structure Explained

```
newvilla-react/
├── src/
│   ├── components/
│   │   ├── pages/          # Main website pages
│   │   ├── admin/          # Admin dashboard pages
│   │   └── common/         # Reusable components (Layout, Header, Footer)
│   ├── assets/
│   │   ├── css/            # Stylesheets
│   │   ├── img/            # Images (from original template)
│   │   ├── js/             # JavaScript plugins
│   │   └── video/          # Videos
│   ├── utils/
│   │   ├── hooks.js        # Custom React hooks
│   │   └── api.js          # API utilities
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── index.html              # HTML entry point
├── README.md               # Documentation
└── setup.bat/sh            # Setup scripts
```

## 🔗 Available Routes

The app is fully set up with React Router. You can navigate to:

**Main Pages:**
- `/` - Home Page 1
- `/index-2` - Home Page 2
- `/index-3` - Home Page 3
- `/index-4` - Home Page 4
- `/index-5` - Home Page 5
- `/listing` - Properties with Left Sidebar
- `/listing-right-sidebar` - Properties with Right Sidebar
- `/listing-list` - Properties in List View
- `/listing-details` - Single Property Details
- `/about` - About Us
- `/blog` - Blog/News
- `/blog-details` - Blog Post
- `/contact` - Contact Us
- `/project` - Projects
- `/project-details` - Project Details
- `/services-details` - Services
- `/login` - Login
- `/sign-up` - Sign Up

**Admin Dashboard:**
- `/admin/dashboard` - Dashboard
- `/admin/create-listing` - Create New Listing
- `/admin/chat` - Messages
- `/admin/my-favorites` - Favorite Properties
- `/admin/my-package` - Package Info
- `/admin/my-properties` - My Properties
- `/admin/profile` - User Profile
- `/admin/reviews` - Reviews
- `/admin/saved-search` - Saved Searches
- `/admin/settings` - Settings

## ✏️ Customization Guide

### Adding Content to Components

Each component file has a basic structure. To add content:

1. Open a component file (e.g., `src/components/pages/Home.jsx`)
2. Replace the placeholder content with your actual HTML
3. Save the file - changes will reflect immediately

Example:
```jsx
function Home() {
  return (
    <div className="home-page">
      <section className="hero__section">
        <h1>Your Title Here</h1>
        <p>Your content here</p>
      </section>
    </div>
  );
}
```

### Adding Images

1. Copy images to `src/assets/img/`
2. Reference them in components:
```jsx
<img src="/assets/img/your-image.jpg" alt="description" />
```

### Adding Styles

Modify `src/assets/css/style.css` or create new CSS files and import them in components.

### Adding Third-Party Libraries

```bash
npm install package-name
```

Then import in your component:
```jsx
import PackageName from 'package-name';
```

## 📦 Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### Preview Production Build

```bash
npm run preview
```

## 🔗 API Integration

The app includes utilities for API calls. Edit `src/utils/api.js`:

```jsx
import { apiCall } from '../utils/api';

// In your component
useEffect(() => {
  apiCall('/properties')
    .then(data => setProperties(data))
    .catch(error => console.error(error));
}, []);
```

## 🐛 Troubleshooting

### Issue: "npm command not found"
**Solution:** Node.js is not installed or not in PATH
- Reinstall Node.js
- Restart your computer
- Verify: `node --version`

### Issue: "Port 3000 already in use"
**Solution:** Change the port in `vite.config.js`:
```js
server: {
  port: 3001,
}
```

### Issue: CSS not loading
**Solution:** Make sure you're importing Bootstrap at the top of `App.jsx`:
```jsx
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/style.css';
```

### Issue: Images not showing
**Solution:** Use absolute paths starting with `/assets/`:
```jsx
<img src="/assets/img/logo.png" alt="logo" />
```

## 📚 Learn More

- **React Documentation:** https://react.dev
- **React Router:** https://reactrouter.com
- **Vite:** https://vitejs.dev
- **Bootstrap 5:** https://getbootstrap.com

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Build: `npm run build`
2. Upload `dist/` folder to Netlify

### Deploy to GitHub Pages
Edit `vite.config.js` and add:
```js
base: '/repository-name/',
```

## 💡 Next Steps

1. ✅ Install Node.js (if not already installed)
2. ✅ Run setup (double-click setup.bat or run setup.sh)
3. ✅ Start development server (npm run dev)
4. ✅ Begin customizing pages with your content
5. ✅ Add your images to src/assets/img/
6. ✅ Integrate with your backend API
7. ✅ Deploy to production when ready

## 🆘 Need Help?

If you encounter issues:
1. Check the troubleshooting section above
2. Review the terminal output for error messages
3. Make sure all files are in the correct locations
4. Verify Node.js is properly installed

## ✨ Features Included

✅ Full React conversion of HTML template
✅ React Router for page navigation
✅ Bootstrap 5 responsive design
✅ CSS from original template
✅ All JavaScript plugins (AOS, GLightbox, Swiper)
✅ Admin dashboard structure
✅ Utility functions and hooks
✅ API integration ready
✅ Development server with hot reload
✅ Production build optimization

---

**Happy coding! 🎉**
