import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import BlogSidebar from '../components/blog/BlogSidebar';

const BlogDetails = () => {
  const rowRef = useRef(null);
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);

  // #region agent log
  useEffect(() => {
    // Log component mount immediately
    fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location: 'BlogDetails.jsx:useEffect-mount',
        message: 'BlogDetails component mounted',
        data: { pathname: window.location.pathname },
        timestamp: Date.now(),
        sessionId: 'debug-session',
        runId: 'run1',
        hypothesisId: 'A'
      })
    }).catch(() => {});
    
    const checkLayout = () => {
      // Find elements within this component's scope
      const mainEl = document.querySelector('main');
      const sectionSpacing = mainEl?.querySelector('.ul-section-spacing');
      const container = sectionSpacing?.querySelector('.ul-container');
      const hasRefs = !!(rowRef.current && sidebarRef.current && contentRef.current);
      
      // Log even if refs aren't ready
      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'BlogDetails.jsx:checkLayout',
          message: 'Layout check attempt',
          data: {
            hasRowRef: !!rowRef.current,
            hasSidebarRef: !!sidebarRef.current,
            hasContentRef: !!contentRef.current,
            hasSectionSpacing: !!sectionSpacing,
            hasContainer: !!container,
            allReady: hasRefs && !!sectionSpacing && !!container
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'A'
        })
      }).catch(() => {});
      
      if (rowRef.current && sidebarRef.current && contentRef.current && sectionSpacing && container) {
        const rowEl = rowRef.current;
        const sidebarEl = sidebarRef.current;
        const contentEl = contentRef.current;
        const rowClasses = rowEl.className;
        const sidebarClasses = sidebarEl.className;
        const contentClasses = contentEl.className;
        const sectionClasses = sectionSpacing.className;
        const containerClasses = container.className;
        const rowStyles = window.getComputedStyle(rowEl);
        const sidebarStyles = window.getComputedStyle(sidebarEl);
        const contentStyles = window.getComputedStyle(contentEl);
        const sectionStyles = window.getComputedStyle(sectionSpacing);
        const containerStyles = window.getComputedStyle(container);
        const windowWidth = window.innerWidth;
        const sidebarParent = sidebarEl.parentElement;
        const sidebarParentStyles = sidebarParent ? window.getComputedStyle(sidebarParent) : null;
        
        fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            location: 'BlogDetails.jsx:useEffect',
            message: 'Layout structure check',
            data: {
              rowClasses,
              sidebarClasses,
              contentClasses,
              sectionClasses,
              containerClasses,
              rowDisplay: rowStyles.display,
              rowFlexDirection: rowStyles.flexDirection,
              rowGap: rowStyles.gap,
              rowGutterX: rowStyles.getPropertyValue('--bs-gutter-x'),
              rowGutterY: rowStyles.getPropertyValue('--bs-gutter-y'),
              sidebarWidth: sidebarStyles.width,
              sidebarPosition: sidebarStyles.position,
              sidebarTop: sidebarStyles.top,
              sidebarParentDisplay: sidebarParentStyles?.display,
              sidebarParentOverflow: sidebarParentStyles?.overflow,
              contentWidth: contentStyles.width,
              sectionPadding: sectionStyles.padding,
              containerMaxWidth: containerStyles.maxWidth,
              windowWidth,
              isMobile: windowWidth < 992
            },
            timestamp: Date.now(),
            sessionId: 'debug-session',
            runId: 'run1',
            hypothesisId: 'A'
          })
        }).catch(() => {});
      }
    };
    
    // Check immediately and after a short delay to ensure DOM is ready
    checkLayout();
    setTimeout(checkLayout, 100);
    setTimeout(checkLayout, 500);
  }, []);
  // #endregion agent log

  return (
    <main>
      <Breadcrumbs
        title="Blog Details"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Blog Details' },
        ]}
      />

      {/* BLOG SECTION START */}
      <div className="ul-section-spacing">
        <div className="ul-container">
          <div ref={rowRef} className="ul-blog-details-grid">
            {/* sidebar */}
            <div ref={sidebarRef} className="ul-blog-details-sidebar">
              <BlogSidebar />
            </div>

            {/* blog details */}
            <div ref={contentRef} className="ul-blog-details-content">
              <div className="ul-blog-details ul-blog-inner mb-0">
                <div className="ul-blog-2 ul-blog-inner">
                  <div className="ul-blog-img">
                    <img src="/assets/img/blog-b-1.jpg" alt="Blog Image" />
                  </div>
                  <div className="ul-blog-txt">
                    <div className="ul-blog-infos">
                      {/* single info */}
                      <div className="ul-blog-info">
                        <span className="icon">
                          <i className="flaticon-account"></i>
                        </span>
                        <span className="text">By Admin</span>
                      </div>
                      {/* single info */}
                      <div className="ul-blog-info">
                        <span className="icon">
                          <i className="flaticon-price-tag"></i>
                        </span>
                        <span className="text">Donation</span>
                      </div>
                    </div>
                    <h2 className="ul-blog-title">
                      Outstanding entrepreneurs and develop your skills.
                    </h2>
                    <div className="ul-donation-details-summary-txt ul-blog-details-txt">
                      <p>
                        When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.
                      </p>
                      <p>
                        One of the most remarkable applications of AI in healthcare is in diagnostics. Machine and learning algorithms are capable of analyzing vast amounts of medical data with speed to unprecedente speed and accuracy. This has led to earlier and more precise disease speed detection, greatly enhancing the chances of successful treatment.
                      </p>
                      <blockquote>
                        Mosico has been an invaluable partner to us. Any talent we've worked with ha shown a deep understanding of digital experiences. They're seamlessl integrate with or team and meet the level of craft that we hold ourselves accountable with our team and meet to. They're seamlessl integrate with our team and meet
                      </blockquote>
                      <p>
                        One of the most remarkable applications of AI in healthcare is in diagnostics. Machine and learning algorithms are capable of analyzing vast amounts of medical data with speed to unprecedente speed and accuracy. This has led to earlier and more precise disease speed detection, greatly enhancing the chances of successful treatment.
                      </p>
                      <div className="ul-donation-details-summary-imgs">
                        <img src="/assets/img/donation-details-inner-1.jpg" alt="image" />
                        <img src="/assets/img/donation-details-inner-2.jpg" alt="image" />
                      </div>
                      <p>
                        One of the most remarkable applications of AI in healthcare is in diagnostics. Machine and learning algorithms are capable of analyzing vast amounts of medical data with speed to unprecedente speed and accuracy. This has led to earlier and more precise disease speed detection, greatly enhancing the chances of successful treatment.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="ul-blog-details-actions">
                  {/* Tags */}
                  <div className="tags-wrapper">
                    <h4 className="actions-title">Tags: </h4>
                    <div className="ul-blog-sidebar-tags tags">
                      <a href="#">Reseller</a>
                      <a href="#">Hosting</a>
                      <a href="#">WP Hosting</a>
                    </div>
                  </div>

                  {/* Share */}
                  <div className="shares-wrapper">
                    <h4 className="actions-title">Share: </h4>
                    <div className="share-options">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BLOG SECTION END */}
    </main>
  );
};

export default BlogDetails;
