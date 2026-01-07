import { useState } from 'react';
import { Send } from 'lucide-react';

const VolunteerForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    availability: '',
    interestArea: '',
    experience: '',
    motivation: '',
    agreement: false,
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
    console.log('Form submitted:', formData);
  };

  return (
    <section className="ul-inner-contact ul-section-spacing">
      <div className="ul-container">
        <div className="ul-section-heading justify-content-center text-center wow animate__fadeInUp">
          <div>
            <span className="ul-section-sub-title">Join Our Team</span>
            <h2 className="ul-section-title">Volunteer Application Form</h2>
            <p className="ul-section-descr">
              Fill out the form below to become a volunteer. We'll review your
              application and get back to you soon.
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
                    id="volunteer-first-name"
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
                    id="volunteer-last-name"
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
                    id="volunteer-email"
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
                    id="volunteer-phone"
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
                    id="volunteer-address"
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
                    id="volunteer-city"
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
                    id="volunteer-zip"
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
                    name="availability"
                    id="volunteer-availability"
                    value={formData.availability}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Availability</option>
                    <option value="weekdays">Weekdays Only</option>
                    <option value="weekends">Weekends Only</option>
                    <option value="both">Both Weekdays & Weekends</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <select
                    name="interestArea"
                    id="volunteer-interest"
                    value={formData.interestArea}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Area of Interest</option>
                    <option value="education">Education & Teaching</option>
                    <option value="healthcare">Healthcare & Medical</option>
                    <option value="environment">Environment & Conservation</option>
                    <option value="elderly">Elderly Care</option>
                    <option value="children">Children & Youth</option>
                    <option value="emergency">Emergency Response</option>
                    <option value="fundraising">Fundraising & Events</option>
                    <option value="administrative">Administrative Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <textarea
                    name="experience"
                    id="volunteer-experience"
                    placeholder="Previous Volunteer Experience or Relevant Skills"
                    rows="4"
                    value={formData.experience}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <textarea
                    name="motivation"
                    id="volunteer-motivation"
                    placeholder="Why do you want to volunteer with us?"
                    rows="4"
                    value={formData.motivation}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
              </div>
              <div className="col-12">
                <div className="form-group">
                  <label 
                    className={`ul-checkbox-wrapper ${formData.agreement ? 'checked' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, agreement: !prev.agreement }))}
                  >
                    <span className="ul-checkbox">
                      {formData.agreement && <i className="flaticon-tick"></i>}
                    </span>
                    <span className="ul-checkbox-txt">
                      I agree to the <a href="#" onClick={(e) => e.stopPropagation()}>Terms & Conditions</a> and{' '}
                      <a href="#" onClick={(e) => e.stopPropagation()}>Privacy Policy</a>
                    </span>
                  </label>
                </div>
              </div>
              <div className="col-12 text-center">
                <button type="submit" className="ul-btn">
                  <Send size={18} />
                  Submit Application
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default VolunteerForm;

