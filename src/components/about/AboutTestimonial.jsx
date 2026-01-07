import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const AboutTestimonial = () => {
  const testimonials = [
    {
      description: 'Climb it see the world, not so the world can see you. This is due to their excellent service.Targ consultation apartments. ndulgence off under folly death wrote cause her yet a spite. Plan upon yet way cold spot its week. Almost do am or limits hearts. Resolve a hearts. Almost do hearts.',
      image: '/assets/img/reviewer-1.png',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
    {
      description: 'Climb it see the world, not so the world can see you. This is due to their excellent service.Targ consultation apartments. ndulgence off under folly death wrote cause her yet a spite. Plan upon yet way cold spot its week. Almost do am or limits hearts. Resolve a hearts. Almost do hearts.',
      image: '/assets/img/reviewer-2.png',
      name: 'Daniyel karlos',
      role: 'Web Designer',
    },
  ];

  const reviewers = [
    '/assets/img/reviewer-1.png',
    '/assets/img/reviewer-2.png',
    '/assets/img/reviewer-3.png',
    '/assets/img/reviewer-4.png',
  ];

  return (
    <section className="ul-testimonial-2 ul-section-spacing">
      <div className="ul-container wow animate__fadeInUp">
        <div className="ul-section-heading">
          <div>
            <span className="ul-section-sub-title">Start donating poor people</span>
            <h2 className="ul-section-title">What People Say About us</h2>
          </div>
          <a href="#" className="ul-btn">
            <i className="flaticon-fast-forward-double-right-arrows-symbol"></i> All Testimonials
          </a>
        </div>

        <div className="row ul-testimonial-2-row gy-4">
          <div className="col-md-4">
            <div className="ul-testimonial-2-overview">
              <span className="rating">4.9</span>
              <div className="ul-testimonial-2-overview-stars">
                <i className="flaticon-star"></i>
                <i className="flaticon-star"></i>
                <i className="flaticon-star"></i>
                <i className="flaticon-star"></i>
                <i className="flaticon-star-1"></i>
              </div>
              <span className="ul-testimonial-2-overview-title">5 Start Rating</span>
              <p className="ul-testimonial-2-overview-descr">
                Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.
              </p>
              <div className="ul-testimonial-2-overview-reviewers">
                {reviewers.map((reviewer, index) => (
                  <img key={index} src={reviewer} alt="Reviewer" />
                ))}
              </div>
            </div>
          </div>

          <div className="col-md-8">
            <div className="ul-testimonial-2-slider swiper">
              <Swiper
                modules={[Navigation]}
                navigation={{
                  nextEl: '.ul-testimonial-2-slider-nav .next',
                  prevEl: '.ul-testimonial-2-slider-nav .prev',
                }}
                loop={true}
              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index}>
                    <div className="ul-review ul-review-2">
                      <span className="icon">
                        <i className="flaticon-quote-1"></i>
                      </span>
                      <p className="ul-review-descr">{testimonial.description}</p>
                      <div className="ul-review-bottom">
                        <div className="ul-review-reviewer">
                          <div className="reviewer-image">
                            <img src={testimonial.image} alt="reviewer image" />
                          </div>
                          <div>
                            <h3 className="reviewer-name">{testimonial.name}</h3>
                            <span className="reviewer-role">{testimonial.role}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="ul-testimonial-2-slider-nav">
                <button className="prev">
                  <i className="flaticon-back"></i>
                </button>
                <button className="next">
                  <i className="flaticon-next"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonial;


