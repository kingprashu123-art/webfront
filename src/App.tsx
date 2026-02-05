import { useEffect, useState } from "react";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";
import CareerSupport from "./pages/CareerSupport";
import ExploreProgramsPage from "./pages/ExploreProgramsPage";
import AboutUs from "./pages/AboutUs";
import GetStartedForm from "./components/GetStartedForm";
import "./styles/tailwind.css";
import SplineBackground from "./components/SplineBackground";

// Simple routing without React Router
type PageType = 'home' | 'coming-soon' | 'career-support' | 'explore-programs' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [showGetStartedForm, setShowGetStartedForm] = useState(false);

  // Handle navigation via URL hash or global navigation function
  useEffect(() => {
    // Listen for hash changes
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      if (hash === 'coming-soon') {
        setCurrentPage('coming-soon');
      } else if (hash === 'career-support') {
        setCurrentPage('career-support');
      } else if (hash === 'explore-programs') {
        setCurrentPage('explore-programs');
      } else if (hash === 'about') {
        setCurrentPage('about');
      } else {
        setCurrentPage('home');
      }
    };

    // Set initial page based on hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Global navigation function for navbar
    (window as any).navigateTo = (page: PageType) => {
      window.location.hash = page === 'home' ? '' : page;
      setCurrentPage(page);
      window.scrollTo(0, 0);
    };

    // Global function to open Get Started form
    (window as any).openGetStartedForm = () => {
      setShowGetStartedForm(true);
    };

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <>
      <SplineBackground />
      <GetStartedForm 
        isOpen={showGetStartedForm} 
        onClose={() => setShowGetStartedForm(false)}
      />
      {currentPage === 'coming-soon' ? (
        <ComingSoon />
      ) : currentPage === 'career-support' ? (
        <MainLayout>
          <CareerSupport />
        </MainLayout>
      ) : currentPage === 'explore-programs' ? (
        <MainLayout>
          <ExploreProgramsPage />
        </MainLayout>
      ) : currentPage === 'about' ? (
        <MainLayout>
          <AboutUs />
        </MainLayout>
      ) : (
        <MainLayout>
          <Home />
        </MainLayout>
      )}
    </>
  );
}
