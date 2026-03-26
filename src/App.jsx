import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/style.css';
import Layout from './components/common/Layout';
import Home from './components/pages/Home';
import Index2 from './components/pages/Index2';
import Index3 from './components/pages/Index3';
import Index4 from './components/pages/Index4';
import Index5 from './components/pages/Index5';
import Listing from './components/pages/Listing';
import ListingRightSidebar from './components/pages/ListingRightSidebar';
import ListingList from './components/pages/ListingList';
import ListingDetails from './components/pages/ListingDetails';
import About from './components/pages/About';
import Blog from './components/pages/Blog';
import BlogDetails from './components/pages/BlogDetails';
import Contact from './components/pages/Contact';
import Login from './components/pages/Login';
import SignUp from './components/pages/SignUp';
import Project from './components/pages/Project';
import ProjectDetails from './components/pages/ProjectDetails';
import ServicesDetails from './components/pages/ServicesDetails';
import NotFound from './components/pages/NotFound';
import Dashboard from './components/admin/Dashboard';
import CreateListing from './components/admin/CreateListing';
import Chat from './components/admin/Chat';
import MyFavorites from './components/admin/MyFavorites';
import MyPackage from './components/admin/MyPackage';
import MyProperties from './components/admin/MyProperties';
import Profile from './components/admin/Profile';
import Reviews from './components/admin/Reviews';
import SavedSearch from './components/admin/SavedSearch';
import Settings from './components/admin/Settings';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Home Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/index-2" element={<Index2 />} />
          <Route path="/index-3" element={<Index3 />} />
          <Route path="/index-4" element={<Index4 />} />
          <Route path="/index-5" element={<Index5 />} />

          {/* Listing Routes */}
          <Route path="/listing" element={<Listing />} />
          <Route path="/listing-right-sidebar" element={<ListingRightSidebar />} />
          <Route path="/listing-list" element={<ListingList />} />
          <Route path="/listing-details" element={<ListingDetails />} />

          {/* Main Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-details" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project" element={<Project />} />
          <Route path="/project-details" element={<ProjectDetails />} />
          <Route path="/services-details" element={<ServicesDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/create-listing" element={<CreateListing />} />
          <Route path="/admin/chat" element={<Chat />} />
          <Route path="/admin/my-favorites" element={<MyFavorites />} />
          <Route path="/admin/my-package" element={<MyPackage />} />
          <Route path="/admin/my-properties" element={<MyProperties />} />
          <Route path="/admin/profile" element={<Profile />} />
          <Route path="/admin/reviews" element={<Reviews />} />
          <Route path="/admin/saved-search" element={<SavedSearch />} />
          <Route path="/admin/settings" element={<Settings />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
