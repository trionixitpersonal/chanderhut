import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const GetHelpForm = () => {
  const containerRef = useRef(null);
  const location = useLocation();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    helpType: '',
    urgency: '',
    situation: '',
    additionalInfo: '',
    privacyAgreement: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Help request submitted:', formData);
  };

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location: 'GetHelpForm.jsx:37',
        message: 'GetHelpForm mount - moving container',
        data: { pathname: location.pathname, hasContainer: !!containerRef.current },
        timestamp: Date.now(),
        sessionId: 'debug-session',
        runId: 'run1',
        hypothesisId: 'A,B,C,D'
      })
    }).catch(() => { });
    // #endregion agent log

    // Move container to root level before footer
    const container = containerRef.current;
    if (container) {
      const root = document.getElementById('root');
      const footer = root?.querySelector('.ul-footer');

      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'GetHelpForm.jsx:48',
          message: 'Before moving container',
          data: {
            hasContainer: !!container,
            hasRoot: !!root,
            hasFooter: !!footer,
            containerParent: container?.parentElement?.className || 'none',
            containerInRoot: container?.parentElement === root
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'A,B'
        })
      }).catch(() => { });
      // #endregion agent log

      if (root && footer && container.parentElement !== root) {
        root.insertBefore(container, footer);

        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            location: 'GetHelpForm.jsx:65',
            message: 'Container moved to root',
            data: { containerParent: container.parentElement?.className || 'none' },
            timestamp: Date.now(),
            sessionId: 'debug-session',
            runId: 'run1',
            hypothesisId: 'A'
          })
        }).catch(() => { });
        // #endregion agent log
      }
    }

    return () => {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'GetHelpForm.jsx:78',
          message: 'GetHelpForm cleanup - removing container',
          data: {
            pathname: location.pathname,
            hasContainer: !!containerRef.current,
            containerParent: containerRef.current?.parentElement?.className || 'none',
            containerInRoot: containerRef.current?.parentElement?.id === 'root'
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'C,D'
        })
      }).catch(() => { });
      // #endregion agent log

      // Cleanup on unmount - remove container from root
      const container = containerRef.current;
      if (container && container.parentElement) {
        // Remove from DOM entirely if it's at root level
        if (container.parentElement.id === 'root') {
          container.remove();

          // #region agent log
          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              location: 'GetHelpForm.jsx:100',
              message: 'Container removed from root',
              data: { removed: true },
              timestamp: Date.now(),
              sessionId: 'debug-session',
              runId: 'run1',
              hypothesisId: 'C'
            })
          }).catch(() => { });
          // #endregion agent log
        } else {
          // Fallback: move back to section if it exists
          const section = document.getElementById('help-form');
          if (section) {
            section.appendChild(container);
          }
        }
      }
    };
  }, [location.pathname]);

  // #region agent log
  useEffect(() => {
    // Instrumentation: Check for orphaned containers on other pages
    const checkOrphanedContainers = () => {
      const root = document.getElementById('root');
      const allContainers = root?.querySelectorAll('.ul-container') || [];
      const helpFormContainers = Array.from(allContainers).filter(c =>
        c.querySelector('.ul-inner-contact-container')
      );

      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'GetHelpForm.jsx:160',
          message: 'Checking for orphaned containers',
          data: {
            pathname: location.pathname,
            isGetHelpPage: location.pathname === '/get-help',
            totalContainers: allContainers.length,
            helpFormContainers: helpFormContainers.length,
            containersInRoot: helpFormContainers.map(c => ({
              hasParent: !!c.parentElement,
              parentId: c.parentElement?.id || 'none'
            }))
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'E'
        })
      }).catch(() => { });

      // Remove orphaned containers if not on Get Help page
      if (location.pathname !== '/get-help' && helpFormContainers.length > 0) {
        helpFormContainers.forEach(container => {
          if (container.parentElement?.id === 'root') {
            container.remove();

            fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                location: 'GetHelpForm.jsx:185',
                message: 'Removed orphaned container from non-GetHelp page',
                data: { pathname: location.pathname, removed: true },
                timestamp: Date.now(),
                sessionId: 'debug-session',
                runId: 'run1',
                hypothesisId: 'E'
              })
            }).catch(() => { });
          }
        });
      }
    };

    const timeoutId = setTimeout(checkOrphanedContainers, 100);
    return () => clearTimeout(timeoutId);
  }, [location.pathname]);
  // #endregion agent log

  return (
    <>
      <section id="help-form" className="ul-inner-contact ul-section-spacing">
      </section>
      <div ref={containerRef} className="ul-container">
        <div className="ul-section-heading justify-content-center text-center wow animate__fadeInUp">
          <div>
            <span className="ul-section-sub-title">Request Assistance</span>
            <h2 className="ul-section-title">Fill Out the Help Request Form</h2>
            <p className="ul-section-descr">
              Please provide us with your information and details about the
              assistance you need. Our team will review your request and contact
              you as soon as possible.
            </p>
          </div>
        </div>

        <div className="ul-inner-contact-container">
          <form onSubmit={handleSubmit} className="ul-contact-form ul-form">
            <div className="row row-cols-2 row-cols-xxs-1 ul-bs-row">
              <div className="col">
                <div className="form-group">
                  <input
                    type="text"
                    name="firstName"
                    id="help-first-name"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="text"
                    name="lastName"
                    id="help-last-name"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    id="help-email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    id="help-phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <input
                    type="text"
                    name="address"
                    id="help-address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="text"
                    name="city"
                    id="help-city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col">
                <div className="form-group">
                  <input
                    type="text"
                    name="zip"
                    id="help-zip"
                    placeholder="ZIP/Postal Code"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <select
                    name="helpType"
                    id="help-type"
                    value={formData.helpType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Type of Help Needed</option>
                    <option value="financial">Financial Assistance</option>
                    <option value="food">Food & Nutrition</option>
                    <option value="medical">Medical & Healthcare</option>
                    <option value="education">Educational Support</option>
                    <option value="housing">Housing & Shelter</option>
                    <option value="emergency">Emergency Support</option>
                    <option value="counseling">Counseling & Guidance</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <select
                    name="urgency"
                    id="help-urgency"
                    value={formData.urgency}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Urgency Level</option>
                    <option value="emergency">
                      Emergency - Immediate Assistance Needed
                    </option>
                    <option value="urgent">Urgent - Needed Within 48 Hours</option>
                    <option value="soon">Soon - Needed Within a Week</option>
                    <option value="moderate">Moderate - Can Wait</option>
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <textarea
                    name="situation"
                    id="help-situation"
                    placeholder="Please describe your situation and the type of assistance you need"
                    rows="5"
                    value={formData.situation}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <textarea
                    name="additionalInfo"
                    id="help-additional"
                    placeholder="Any additional information that might help us assist you better"
                    rows="3"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label className="ul-checkbox-wrapper">
                    <input
                      type="checkbox"
                      name="privacyAgreement"
                      id="help-privacy"
                      checked={formData.privacyAgreement}
                      onChange={handleChange}
                      required
                      hidden
                    />
                    <span className="ul-checkbox">
                      <i className="flaticon-tick"></i>
                    </span>
                    <span className="ul-checkbox-txt">
                      I agree to the <a href="#">Privacy Policy</a> and understand
                      that my information will be kept confidential
                    </span>
                  </label>
                </div>
              </div>
              <div className="col-12 text-center">
                <button type="submit" className="ul-btn">
                  <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>
                  Submit Request
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default GetHelpForm;


