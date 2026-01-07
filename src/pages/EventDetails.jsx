import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import BlogSidebar from '../components/blog/BlogSidebar';

const EventDetails = () => {
  return (
    <main>
      <Breadcrumbs
        title="Event Details"
        items={[
          { label: 'Home', link: '/' },
          { label: 'Event Details' },
        ]}
      />

      <div className="ul-container ul-section-spacing">
        <div className="ul-blog-details-grid">
          {/* sidebar */}
          <div className="ul-blog-details-sidebar">
            <BlogSidebar />
          </div>

          {/* event details */}
          <div className="ul-blog-details-content">
            <div className="ul-event-details ul-donation-details">
              <div className="ul-event-details-img">
                <img src="/assets/img/event-details.jpg" alt="Image" />
              </div>
              <div className="ul-event-details-infos">
                {/* single info */}
                <div className="ul-event-details-info">
                  <span className="icon"><i className="flaticon-account"></i></span>
                  <span className="text">By Admin</span>
                </div>
                {/* single info */}
                <div className="ul-event-details-info">
                  <span className="icon"><i className="flaticon-price-tag"></i></span>
                  <span className="text">Donation</span>
                </div>
              </div>
              <h2 className="ul-event-details-title">Manager Disapproved of the Most Recent Work.</h2>
              <p className="ul-event-details-descr">I must explain to you how all this mistaken idea of pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful.</p>
              <p>Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise.</p>
              <h3 className="ul-event-details-inner-title">Our Event Mission</h3>
              <p className="ul-event-details-descr">Cast obscure badger jeep quail congenialy when changed as cat jeepers affectionate thus facilisi goodness this far like ipsum dolor sit amet, consectetur adipisicing elits eiusmod tempo incididunt et laboret dolore magna aliqua enim ad minim. Eveniet in vulputate esse molestie consequat, illum Eveniet in vulputate esse molestie dolore .</p>
              <ul className="ul-event-details-list">
                <li>Creating and editing content</li>
                <li>Workflows, reporting, and content organization</li>
                <li>User & role-based administration and security</li>
                <li>Flexibility, scalability, and performance and analysis</li>
                <li>Multilingual content capabilities</li>
              </ul>
              <h3 className="ul-event-inner-title">See Our Locations</h3>
              <div className="ul-event-details-map">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6138.2324980070525!2d90.43028998193272!3d23.825180986890324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c63855fb64f1%3A0xb613b7b7edbcab99!2sBlock%20G%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1736745125068!5m2!1sen!2sbd" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default EventDetails;
