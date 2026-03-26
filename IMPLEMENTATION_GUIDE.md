# NewVilla React App - Implementation Guide

This guide explains how to complete the React app with actual functionality and content.

## 📋 Table of Contents

1. [Converting HTML Content to Components](#converting-html-content-to-components)
2. [Adding Real Data](#adding-real-data)
3. [API Integration](#api-integration)
4. [Form Handling](#form-handling)
5. [State Management](#state-management)
6. [Authentication](#authentication)
7. [Performance Optimization](#performance-optimization)

---

## Converting HTML Content to Components

### Step 1: Copy HTML Content

Original HTML files are in the `../newvilla/` folder. For each page:

1. Open the original HTML file (e.g., `index.html`)
2. Copy the main content (between `<body>` tags)
3. Convert HTML to JSX in the React component

### Step 2: HTML to JSX Conversion Rules

| HTML | JSX |
|------|-----|
| `class="..."` | `className="..."` |
| `for="id"` | `htmlFor="id"` |
| `onclick="..."` | `onClick={...}` |
| `style="..."` | `style={{...}}` |
| `<img src="..."` | `<img src="/assets/img/..."` |
| Self-closing tags | Must include `/` |

### Example Conversion:

**Original HTML:**
```html
<div class="property__card">
  <img src="assets/img/property.jpg" alt="Property">
  <h3>Property Title</h3>
  <button onclick="viewDetails()">View Details</button>
</div>
```

**React JSX:**
```jsx
<div className="property__card">
  <img src="/assets/img/property.jpg" alt="Property" />
  <h3>Property Title</h3>
  <button onClick={viewDetails}>View Details</button>
</div>
```

---

## Adding Real Data

### Sample Data Structure

```jsx
// Sample properties data
const properties = [
  {
    id: 1,
    title: "Modern Villa",
    location: "New York, USA",
    price: 450000,
    image: "/assets/img/property/villa1.jpg",
    bedrooms: 4,
    bathrooms: 3,
    area: "2500 sqft",
    featured: true
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Los Angeles, USA",
    price: 350000,
    image: "/assets/img/property/apartment1.jpg",
    bedrooms: 3,
    bathrooms: 2,
    area: "1800 sqft",
    featured: true
  }
];
```

### Displaying Data in Components

```jsx
import { useState, useEffect } from 'react';

function Listing() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    // In production, fetch from API
    setProperties(properties);
  }, []);

  return (
    <div className="properties__grid">
      {properties.map(property => (
        <div key={property.id} className="property__card">
          <img src={property.image} alt={property.title} />
          <div className="property__info">
            <h3>{property.title}</h3>
            <p>{property.location}</p>
            <span className="property__price">
              ${property.price.toLocaleString()}
            </span>
            <p>{property.bedrooms} Beds • {property.bathrooms} Baths • {property.area}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

## API Integration

### Setting Up API Calls

Edit `src/utils/api.js`:

```jsx
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
    
    if (!response.ok) throw new Error('API Error');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Specific API calls
export const getProperties = () => apiCall('/properties');
export const getPropertyById = (id) => apiCall(`/properties/${id}`);
export const createProperty = (data) => apiCall('/properties', {
  method: 'POST',
  body: JSON.stringify(data)
});
```

### Using API in Components

```jsx
import { useEffect, useState } from 'react';
import { getProperties } from '../utils/api';

function Listing() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="properties__grid">
      {properties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
```

---

## Form Handling

### Contact Form Example

```jsx
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Validate form
      if (!formData.name || !formData.email || !formData.message) {
        setError('Please fill all fields');
        return;
      }

      // Send to API
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {submitted && <div className="success">Thank you for your message!</div>}

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        rows="5"
        required
      />

      <button type="submit">Send Message</button>
    </form>
  );
}

export default Contact;
```

---

## State Management

### Using Context API for Global State

Create `src/context/AuthContext.jsx`:

```jsx
import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    // API call
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    setUser(data.user);
    localStorage.setItem('auth_token', data.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

Use in `src/App.jsx`:

```jsx
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* routes */}
      </Router>
    </AuthProvider>
  );
}
```

Use in components:

```jsx
import { useAuth } from '../context/AuthContext';

function Header() {
  const { user, logout } = useAuth();

  return (
    <header>
      {user ? (
        <>
          <span>Welcome, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <a href="/login">Login</a>
      )}
    </header>
  );
}
```

---

## Authentication

### Login Component

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
```

---

## Performance Optimization

### Code Splitting with React Router

```jsx
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const Listing = lazy(() => import('./pages/Listing'));
const Dashboard = lazy(() => import('./admin/Dashboard'));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Suspense fallback={<div>Loading...</div>}><Home /></Suspense>} />
        <Route path="/listing" element={<Suspense fallback={<div>Loading...</div>}><Listing /></Suspense>} />
        <Route path="/admin/dashboard" element={<Suspense fallback={<div>Loading...</div>}><Dashboard /></Suspense>} />
      </Routes>
    </Router>
  );
}
```

### Image Optimization

```jsx
function PropertyCard({ property }) {
  return (
    <img
      src={property.image}
      alt={property.title}
      loading="lazy"
      width="300"
      height="200"
    />
  );
}
```

### Memoization

```jsx
import { memo } from 'react';

const PropertyCard = memo(({ property }) => (
  <div className="property__card">
    <img src={property.image} alt={property.title} />
    {/* ... */}
  </div>
));

export default PropertyCard;
```

---

## Checklist for Full Implementation

- [ ] Copy HTML content from original files to components
- [ ] Add property data/mock data
- [ ] Implement API calls for properties
- [ ] Create property card components
- [ ] Implement search and filter functionality
- [ ] Add authentication context
- [ ] Create login/signup forms
- [ ] Implement admin dashboard
- [ ] Add image uploads (multer backend)
- [ ] Setup form validation
- [ ] Add error handling
- [ ] Optimize images
- [ ] Implement pagination
- [ ] Add user favorites functionality
- [ ] Create responsive mobile menu
- [ ] Add animations with AOS
- [ ] Setup environment variables
- [ ] Test all routes
- [ ] Build and deploy

---

## Next Steps

1. Install required packages if needed
2. Start the development server: `npm run dev`
3. Follow the patterns above to fill in components
4. Build and test before deployment
5. Deploy to production

For more help, refer to the official documentation:
- React: https://react.dev
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev
