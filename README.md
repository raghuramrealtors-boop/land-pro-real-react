# NewVilla React App

This is a React conversion of the NewVilla Real Estate HTML Template.

## Project Structure

```
src/
├── components/
│   ├── pages/          # Main page components
│   ├── admin/          # Admin dashboard components
│   └── common/         # Common components (Layout, Header, Footer)
├── assets/             # CSS, images, JS files
└── App.jsx             # Main app component with routing
```

## Features

- ✅ React 18+ with Vite
- ✅ React Router v6 for page navigation
- ✅ Bootstrap 5 integration
- ✅ Responsive design
- ✅ All original CSS maintained
- ✅ All original JavaScript functionality preserved

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the project directory:
```bash
cd newvilla-react
```

2. Install dependencies:
```bash
npm install
```

## Development

To start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Build

To build for production:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## Preview

To preview the production build:
```bash
npm run preview
```

## Available Routes

### Main Pages
- `/` - Home
- `/index-2` - Home 2
- `/index-3` - Home 3
- `/index-4` - Home 4
- `/index-5` - Home 5
- `/listing` - Listings
- `/listing-right-sidebar` - Listings with right sidebar
- `/listing-list` - Listings in list view
- `/listing-details` - Listing details
- `/about` - About Us
- `/blog` - Blog / News
- `/blog-details` - Blog post details
- `/contact` - Contact Us
- `/project` - Projects
- `/project-details` - Project details
- `/services-details` - Services details
- `/login` - Login page
- `/sign-up` - Sign up page

### Admin Dashboard
- `/admin/dashboard` - Dashboard
- `/admin/create-listing` - Create new listing
- `/admin/chat` - Messages/Chat
- `/admin/my-favorites` - Saved favorites
- `/admin/my-package` - Package information
- `/admin/my-properties` - User's properties
- `/admin/profile` - User profile
- `/admin/reviews` - User reviews
- `/admin/saved-search` - Saved searches
- `/admin/settings` - Settings

## CSS Files

All CSS files from the original template have been copied to `src/assets/css/`:
- `style.css` - Main styles (regenerated with React-friendly selectors)
- `plugins/` - Plugin CSS files
- `vendor/` - Vendor CSS files (Bootstrap, etc.)

## JavaScript Plugins

The following JavaScript libraries are integrated:
- Bootstrap 5 - UI components
- AOS (Animate On Scroll) - Scroll animations
- GLightbox - Lightbox gallery
- Swiper - Carousel/slider

## Converting to Full Functionality

To fully implement the original functionality:

1. **Add Real Content**: Replace placeholder content in each component with actual data
2. **Add API Integration**: Connect to your backend API for properties, listings, etc.
3. **Enhance Components**: Each component file has comments indicating where to add functionality
4. **State Management**: Consider using Redux or Context API for complex state
5. **Form Handling**: Implement form submissions and validation

## Next Steps

1. Install Node.js if you haven't already
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Begin customizing components with your content and functionality

## Support

For more information about React Router, visit: https://reactrouter.com/
For Bootstrap documentation: https://getbootstrap.com/
