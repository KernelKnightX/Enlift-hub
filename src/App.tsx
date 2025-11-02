import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';
import Home from './pages/Home';
import AboutSSBPage from './pages/AboutSSBPage';
import AboutUsPage from './pages/AboutUsPage';
import BlogsPage from './pages/BlogsPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import ProgramsPage from './pages/ProgramsPage';
import ContactPage from './pages/ContactPage';
import EnrollmentPage from './enrollment/EnrollPage';
import AdminPage from './pages/AdminPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { ProfileManager } from './components/ProfileManager';
import { useAuth } from './contexts/AuthContext';

function AppContent() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedProgram, setSelectedProgram] = useState(null);

  // Extract current page from URL path
  const getCurrentPageFromPath = (pathname: string) => {
    const path = pathname.substring(1); // Remove leading slash
    return path || 'home';
  };

  const currentPage = getCurrentPageFromPath(location.pathname);

  const handleNavigate = (page: string, program = null) => {
    setSelectedProgram(program);
    navigate(`/${page}`);
  };

  return (
    <div className="min-h-screen">
      <WelcomeModal onNavigate={handleNavigate} />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <Routes>
        <Route path="/" element={<Home onNavigate={handleNavigate} />} />
        <Route path="/home" element={<Home onNavigate={handleNavigate} />} />
        <Route path="/about-ssb" element={<AboutSSBPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/enrollment" element={<EnrollmentPage program={selectedProgram} onNavigate={handleNavigate} />} />
        <Route path="/profile" element={<ProfileManager />} />
        <Route path="/enlift-hub-adminaccess" element={<AdminLoginPage onSuccess={() => navigate('/admin')} />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Home onNavigate={handleNavigate} />} />
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

