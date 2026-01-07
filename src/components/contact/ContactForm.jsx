import { useState } from 'react';
import { Send } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Contact form submitted:', formData);
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="ul-inner-contact ul-section-spacing">
      <div className="ul-section-heading justify-content-center text-center">
        <div>
          <span className="ul-section-sub-title">Contact us</span>
          <h2 className="ul-section-title">Feel Free To Write Us Anytime</h2>
        </div>
      </div>

      <div className="ul-inner-contact-container">
        <form onSubmit={handleSubmit} className="ul-contact-form ul-form">
          {/* First Row: Name and Email */}
          <div className="row row-cols-2 row-cols-xxs-1 ul-bs-row">
            <div className="col">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  id="ul-contact-name"
                  placeholder="Your Name"
                  value={formData.name}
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
                  id="ul-contact-email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Second Row: Subject */}
          <div className="row ul-bs-row">
            <div className="col-12">
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  id="ul-contact-subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Third Row: Message */}
          <div className="row ul-bs-row">
            <div className="col-12">
              <div className="form-group">
                <textarea
                  name="message"
                  id="ul-contact-msg"
                  placeholder="Type your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>
          </div>

          {/* Fourth Row: Button */}
          <div className="row ul-bs-row">
            <div className="col-12 text-center">
              <button type="submit" className="ul-btn">
                <Send size={16} /> Get in Touch
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
