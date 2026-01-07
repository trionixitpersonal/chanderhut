import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonial = () => {
  const testimonials = [
    {
      rating: 4,
      description: 'Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.',
      image: '/assets/Images/avatar-1.jpg',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
    {
      rating: 4,
      description: 'Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.',
      image: '/assets/Images/avatar-2.jpg',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
    {
      rating: 4,
      description: 'Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.',
      image: '/assets/Images/avatar-1.jpg',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
    {
      rating: 4,
      description: 'Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.',
      image: '/assets/Images/avatar-2.jpg',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
    {
      rating: 4,
      description: 'Praesent ut lacus a velit tincidunt aliquam a eget urna. Sed ullamcorper tristique nisl at pharetra turpis accumsan et etiam eu sollicitudin eros. In imperdiet accumsan.',
      image: '/assets/Images/avatar-2.jpg',
      name: 'Esther Howard',
      role: 'Web Designer',
    },
  ];

  return (
    <section className="ul-testimonial ul-section-spacing" style={{ paddingTop: 0 }}>
      <div className="ul-testimonial-container">
        <div className="ul-section-heading text-center">
          <div>
            <span className="ul-section-sub-title">Testimonials</span>
            <h2 className="ul-section-title">
              What They Are Talking About Charitics
            </h2>
          </div>
        </div>

        <div className="ul-testimonial-slider swiper">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            loop={true}
            autoplay={true}
            spaceBetween={15}
            pagination={{
              el: '.ul-testimonial-slider-pagination',
              clickable: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              992: {
                spaceBetween: 20,
                slidesPerView: 3,
              },
              1200: {
                spaceBetween: 20,
                slidesPerView: 4,
              },
            }}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="ul-review">
                  <div className="ul-review-rating">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={i < testimonial.rating ? 'flaticon-star' : 'flaticon-star-1'}
                      ></i>
                    ))}
                  </div>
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

                    {/* icon */}
                    <div className="ul-review-icon">
                      <i className="flaticon-left"></i>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="ul-testimonial-slider-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

