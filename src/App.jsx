import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useWowAnimation } from './hooks/useWowAnimation';
import { useMainEffects } from './hooks/useMainEffects';

// Import SCSS
import './styles/main.scss';

// Layout Components
import Preloader from './components/common/Preloader';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Sidebar from './components/common/Sidebar';
import SearchModal from './components/common/SearchModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import BecomeAVolunteer from './pages/BecomeAVolunteer';
import GetHelp from './pages/GetHelp';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Faq from './pages/Faq';
import Programs from './pages/Programs';
import ProgramDetails from './pages/ProgramDetails';
import EventDetails from './pages/EventDetails';
import BlogDetails from './pages/BlogDetails';

function App() {
  const location = useLocation();
  useWowAnimation();
  useMainEffects();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // #region agent log
  // Global cleanup: Remove orphaned help form containers on route change
  useEffect(() => {
    const root = document.getElementById('root');
    const allContainers = root?.querySelectorAll('.ul-container') || [];
    const helpFormContainers = Array.from(allContainers).filter(c => 
      c.querySelector('.ul-inner-contact-container')
    );

    // Remove containers if not on Get Help page
    if (location.pathname !== '/get-help' && helpFormContainers.length > 0) {
      helpFormContainers.forEach(container => {
        if (container.parentElement?.id === 'root') {
          container.remove();
          
          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              location: 'App.jsx:25',
              message: 'Global cleanup: removed orphaned container',
              data: { pathname: location.pathname, removed: true },
              timestamp: Date.now(),
              sessionId: 'debug-session',
              runId: 'run1',
              hypothesisId: 'E'
            })
          }).catch(() => {});
        }
      });
    }
  }, [location.pathname]);
  // #endregion agent log

  return (
    <>
      <Preloader />
      <Sidebar />
      <SearchModal />
      <Header />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/become-a-volunteer" element={<BecomeAVolunteer />} />
        <Route path="/get-help" element={<GetHelp />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/services" element={<Programs />} />
        <Route path="/program-details" element={<ProgramDetails />} />
        <Route path="/event-details" element={<EventDetails />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        {/* Add more routes as you create pages */}
      </Routes>

      <Footer />
    </>
  );
}

export default App;
