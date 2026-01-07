import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Info,
  Briefcase,
  BookOpen,
  HelpCircle,
  MessageCircle,
  Calendar,
  ChevronRight,
  Check,
  Facebook,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
  };

  return (
    <footer className="ul-footer">
      <div className="ul-footer-top">
        <div className="ul-footer-container">
          <div className="ul-footer-top-contact-infos">
            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <MapPin size={20} />
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">Address</span>
                <h5 className="ul-footer-top-contact-info-address">
                  4648 Rocky Road Philadelphia PA, 1920
                </h5>
              </div>
            </div>

            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <Mail size={20} />
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">Send Email</span>
                <h5 className="ul-footer-top-contact-info-address">
                  <a href="mailto:info@example.com">info@example.com</a>
                </h5>
              </div>
            </div>

            <div className="ul-footer-top-contact-info">
              <div className="ul-footer-top-contact-info-icon">
                <div className="ul-footer-top-contact-info-icon-inner">
                  <Phone size={20} />
                </div>
              </div>
              <div className="ul-footer-top-contact-info-txt">
                <span className="ul-footer-top-contact-info-label">Call Emergency</span>
                <h5 className="ul-footer-top-contact-info-address">
                  <a href="tel:88012365499">+88 0123 654 99</a>
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-middle">
        <div className="ul-footer-container">
          <div className="ul-footer-middle-wrapper wow animate__fadeInUp">
            <div className="ul-footer-about">
              <Link to="/">
                <img src="/public/assets/logo/Chanderhut_logo_large.png" alt="logo" className="logo" />
              </Link>
              <p className="ul-footer-about-txt">
                Phasellus ultricies aliquam volutpat ullamcorper laoreet neque,
                a lacinia curabitur lacinia mollis
              </p>
              <div className="ul-footer-socials">
                <a href="#">
                  <Facebook size={20} />
                </a>
                <a href="#">
                  <Twitter size={20} />
                </a>
                <a href="#">
                  <Linkedin size={20} />
                </a>
                <a href="#">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div className="ul-footer-widget">
              <h3 className="ul-footer-widget-title">Quick Links</h3>
              <div className="ul-footer-widget-links">
                <Link to="/about">
                  <Info size={16} />
                  <span>About Us</span>
                </Link>
                <Link to="/programs">
                  <Briefcase size={16} />
                  <span>Our Programs</span>
                </Link>
                <Link to="/blog">
                  <BookOpen size={16} />
                  <span>Our Blogs</span>
                </Link>
                <Link to="/faq">
                  <HelpCircle size={16} />
                  <span>FAQ'S</span>
                </Link>
                <Link to="/contact">
                  <MessageCircle size={16} />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>

            <div className="ul-footer-widget ul-footer-recent-posts">
              <h3 className="ul-footer-widget-title">Recent Posts</h3>
              <div className="ul-blog-sidebar-posts">
                <div className="ul-blog-sidebar-post ul-footer-post">
                  <div className="img">
                    <img src="/assets/Images/blog-1.jpeg" alt="Post Image" />
                  </div>
                  <div className="txt">
                    <span className="date">
                      <span className="icon">
                        <Calendar size={14} />
                      </span>
                      <span>May 12, 2025</span>
                    </span>
                    <h4 className="title">
                      <Link to="/blog-details">There are many vario ns of passages of</Link>
                    </h4>
                  </div>
                </div>

                <div className="ul-blog-sidebar-post ul-footer-post">
                  <div className="img">
                    <img src="/assets/Images/blog-3.jpg" alt="Post Image" />
                  </div>
                  <div className="txt">
                    <span className="date">
                      <span className="icon">
                        <Calendar size={14} />
                      </span>
                      <span>May 12, 2025</span>
                    </span>
                    <h4 className="title">
                      <Link to="/blog-details">There are many vario ns of passages of</Link>
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            <div className="ul-footer-widget ul-nwsltr-widget">
              <h3 className="ul-footer-widget-title">Contact Us</h3>
              <div className="ul-footer-widget-links ul-footer-contact-links">
                <a href="mailto:info@example.com">
                  <Mail size={16} />
                  <span>info@example.com</span>
                </a>
                <a href="tel:123-456-7890">
                  <Phone size={16} />
                  <span>123-456-7890</span>
                </a>
              </div>
              <form action="#" className="ul-nwsltr-form" onSubmit={handleNewsletterSubmit}>
                <div className="top">
                  <input
                    type="email"
                    name="email"
                    id="nwsltr-email"
                    placeholder="Your Email Address"
                    className="ul-nwsltr-input"
                  />
                  <button type="submit">
                    <ChevronRight size={18} />
                  </button>
                </div>
                <div className="agreement">
                  <label htmlFor="nwsltr-agreement" className="ul-checkbox-wrapper">
                    <input
                      type="checkbox"
                      name="agreement"
                      id="nwsltr-agreement"
                      hidden
                    />
                    <span className="ul-checkbox">
                      <Check size={12} />
                    </span>
                    <span className="ul-checkbox-txt">
                      I agree with the <a href="#">Privacy Policy</a>
                    </span>
                  </label>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-bottom">
        <div className="ul-footer-container">
          <div className="ul-footer-bottom-wrapper">
            <div className="ul-footer-bottom-left">
              <p className="copyright-txt">
                &copy;&nbsp;<span id="footer-copyright-year">{currentYear}</span>&nbsp;Chanderhut. All rights reserved
              </p>
              <div className="ul-footer-bottom-nav">
                <a href="#">Terms & Conditions</a>
                <a href="#">Privacy Policy</a>
              </div>
            </div>
            <div className="ul-footer-bottom-right">
              <span className="ul-footer-developer-text">Developed and Maintained By</span>
              <a href="https://clickbit.com.au/" target="_blank" rel="noopener noreferrer" className="ul-footer-developer-link">
                <img src="/public/assets/logo/clickbit_logo_large.png" alt="Clickbit" className="ul-footer-developer-logo" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-footer-vectors">
        <img
          src="/assets/img/footer-vector-img.png"
          alt="Footer Image"
          className="ul-footer-vector-1"
        />
      </div>
    </footer>
  );
};

export default Footer;

