import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ChevronsRight, ChevronDown, Menu } from 'lucide-react';

const Header = () => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

  return (
    <header className="ul-header">
      <div className="ul-header-bottom to-be-sticky">
        <div className="ul-header-bottom-wrapper ul-header-container">
          <div className="logo-container">
            <Link to="/" className="d-inline-block">
              <img src="/assets/logo/Chanderhut_logo_large.png" alt="logo" className="logo" />
            </Link>
          </div>

          <div className="ul-header-nav-wrapper">
            <div className="to-go-to-sidebar-in-mobile">
              <nav className="ul-header-nav">
                <Link to="/">Home</Link>
                <Link to="/about">About Us</Link>
                <div className="has-sub-menu">
                  <Link to="/programs" role="button">
                    Our Programs
                    <ChevronDown className="dropdown-arrow" />
                  </Link>
                  <div className="ul-header-submenu">
                    <ul>
                      <li><Link to="/program-details">Program 1</Link></li>
                      <li><Link to="/program-details">Program 2</Link></li>
                    </ul>
                  </div>
                </div>
                <Link to="/events" data-discover="true">Events</Link>
                <Link to="/become-a-volunteer" data-discover="true">Become a Volunteer</Link>
                <Link to="/get-help" data-discover="true">Get help</Link>
              </nav>
            </div>
          </div>

          <div className="ul-header-actions">
            <button className="ul-header-search-opener">
              <i className="flaticon-search"></i>
            </button>
            <Link to="/contact" className="ul-btn d-sm-inline-flex d-none" data-discover="true">
              <ChevronsRight />
              Donation Now
            </Link>
            <button 
              className="ul-header-sidebar-opener d-lg-none d-inline-flex"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

