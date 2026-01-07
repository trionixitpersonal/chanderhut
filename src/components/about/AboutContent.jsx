import { Link } from 'react-router-dom';

const AboutContent = () => {
  return (
    <section className="ul-about ul-section-spacing wow animate__fadeInUp">
      <div className="ul-container">
        <div className="row row-cols-md-2 row-cols-1 align-items-center gy-4 ul-about-row">
          <div className="col">
            <div className="ul-about-imgs">
              <div className="img-wrapper">
                <img src="/assets/img/about-img.png" alt="Image" />
              </div>
              <div className="ul-about-imgs-vectors">
                <img src="/assets/img/about-img-vector-2.svg" alt="Image" className="vector-2" />
              </div>
            </div>
          </div>

          <div className="col">
            <div className="ul-about-txt">
              <span className="ul-section-sub-title ul-section-sub-title--2">About US</span>
              <h2 className="ul-section-title">Helping Each Other can Make World Better</h2>
              <p className="ul-section-descr">
                Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit The aspernaturaut odit aut fugit, sed quia consequuntur. Nonprofits around the world apply and join us to access more funding.
              </p>

              <div className="ul-about-block">
                <div className="block-left">
                  <div className="block-heading">
                    <div className="icon">
                      <i className="flaticon-love"></i>
                    </div>
                    <h3 className="block-title">Start Helping Team</h3>
                  </div>

                  <ul className="block-list">
                    <li>There are many variations of solve</li>
                  </ul>
                </div>
                <div className="block-right">
                  <img src="/assets/img/about-block-img.jpg" alt="Image" />
                </div>
              </div>

              <div className="ul-about-bottom">
                <Link to="/about" className="ul-btn">
                  <i className="flaticon-fast-forward-double-right-arrows-symbol"></i> Explore More
                </Link>

                <div className="ul-about-call">
                  <div className="icon">
                    <i className="flaticon-telephone-call"></i>
                  </div>
                  <div className="txt">
                    <span className="call-title">Call Any Time</span>
                    <a href="tel:+612345678990">+61 2345 678 990</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ul-about-vectors">
        <img src="/assets/img/about-vector-1.png" alt="vector" className="vector-1" />
      </div>
    </section>
  );
};

export default AboutContent;

