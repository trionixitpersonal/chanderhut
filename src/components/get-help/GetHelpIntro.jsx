import { Link } from 'react-router-dom';

const GetHelpIntro = () => {
  return (
    <section className="ul-about ul-section-spacing wow animate__fadeInUp">
      <div className="ul-container">
        <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
          <div className="col">
            <div className="ul-about-imgs">
              <div className="img-wrapper">
                <img src="/assets/img/about-img.png" alt="Help Image" />
              </div>
              <div className="ul-about-imgs-vectors">
                <img
                  src="/assets/img/about-img-vector-2.svg"
                  alt="Image"
                  className="vector-2"
                />
              </div>
            </div>
          </div>

          {/* txt */}
          <div className="col">
            <div className="ul-about-txt">
              <span className="ul-section-sub-title ul-section-sub-title--2">
                We're Here to Help
              </span>
              <h2 className="ul-section-title">
                Helping Each Other can Make World Better
              </h2>
              <p className="ul-section-descr">
                We understand that life can present challenges, and we're here to
                support you. Our organization provides various assistance programs
                to help individuals and families in need. Whether you need emergency
                support, financial assistance, or guidance, we're committed to
                helping you through difficult times.
              </p>

              <div className="ul-about-block">
                <div className="block-left">
                  <div className="block-heading">
                    <div className="icon">
                      <i className="flaticon-love"></i>
                    </div>
                    <h3 className="block-title">Available Support</h3>
                  </div>

                  <ul className="block-list">
                    <li>Emergency Financial Assistance</li>
                    <li>Food & Nutrition Programs</li>
                    <li>Medical & Healthcare Support</li>
                    <li>Educational Scholarships</li>
                    <li>Housing & Shelter Assistance</li>
                  </ul>
                </div>
                <div className="block-right">
                  <img
                    src="/assets/img/about-block-img.jpg"
                    alt="Support Image"
                  />
                </div>
              </div>

              <div className="ul-about-bottom">
                <a href="#help-form" className="ul-btn">
                  <i className="flaticon-fast-forward-double-right-arrows-symbol"></i>
                  Request Help
                </a>

                <div className="ul-about-call">
                  <div className="icon">
                    <i className="flaticon-telephone-call"></i>
                  </div>
                  <div className="txt">
                    <span className="call-title">Emergency Hotline</span>
                    <a href="tel:+612345678990">+61 2345 678 990</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* vector */}
      <div className="ul-about-vectors">
        <img
          src="/assets/img/about-vector-1.png"
          alt="vector"
          className="vector-1"
        />
      </div>
    </section>
  );
};

export default GetHelpIntro;


