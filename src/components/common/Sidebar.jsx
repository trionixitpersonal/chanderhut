import { Link } from 'react-router-dom';
import { X, Facebook, Twitter, Linkedin, Youtube, ChevronsRight } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="ul-sidebar">
      <div className="ul-sidebar-header">
        <div className="ul-sidebar-header-logo">
          <Link to="/" onClick={() => {
            const sidebar = document.querySelector('.ul-sidebar');
            sidebar?.classList.remove('active');
            document.body.style.overflow = '';
          }}>
            <img src="/assets/logo/Chanderhut_logo_large.png" alt="logo" className="logo" />
          </Link>
        </div>
        <button
          className="ul-sidebar-closer"
          aria-label="Close sidebar"
          onClick={() => {
            const sidebar = document.querySelector('.ul-sidebar');
            sidebar?.classList.remove('active');
            document.body.style.overflow = '';
          }}
        >
          <X size={24} />
        </button>
      </div>

      <div className="ul-sidebar-header-nav-wrapper d-block d-lg-none"></div>

      <Link
        to="/contact"
        className="ul-btn d-sm-inline-flex d-none"
        data-discover="true"
        onClick={() => {
          const sidebar = document.querySelector('.ul-sidebar');
          sidebar?.classList.remove('active');
          document.body.style.overflow = '';
        }}
      >
        <ChevronsRight />
        Donation Now
      </Link>

      <div className="ul-sidebar-footer">
        <span className="ul-sidebar-footer-title">Follow us</span>
        <div className="ul-sidebar-footer-social">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <Facebook size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <Youtube size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

