import { Phone, Mail, MapPin } from 'lucide-react';

const ContactInfos = () => {
  return (
    <div className="ul-contact-infos">
      <div className="ul-section-spacing ul-container">
        <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row">
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <Phone size={24} />
              </div>
              <div className="txt">
                <span className="title">Phone number</span>
                <a href="tel:+442045770077">+44 204 577 0077</a>
              </div>
            </div>
          </div>
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <Mail size={24} />
              </div>
              <div className="txt">
                <span className="title">Email address</span>
                <a href="mailto:fandi@gmail.com">fandi@gmail.com</a>
              </div>
            </div>
          </div>
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <MapPin size={24} />
              </div>
              <div className="txt">
                <span className="title">Office Address</span>
                <span className="descr">Washington Ave, NY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfos;
