const GetHelpContactInfos = () => {
  return (
    <div className="ul-contact-infos">
      <div className="ul-section-spacing ul-container">
        <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row">
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <i className="flaticon-phone-call"></i>
              </div>
              <div className="txt">
                <span className="title">Emergency Hotline</span>
                <a href="tel:+612345678990">+61 2345 678 990</a>
              </div>
            </div>
          </div>
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <i className="flaticon-comment"></i>
              </div>
              <div className="txt">
                <span className="title">Email Support</span>
                <a href="mailto:help@charitics.org">help@charitics.org</a>
              </div>
            </div>
          </div>
          {/* single info */}
          <div className="col">
            <div className="ul-contact-info">
              <div className="icon">
                <i className="flaticon-location"></i>
              </div>
              <div className="txt">
                <span className="title">Office Hours</span>
                <span className="descr">Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetHelpContactInfos;


