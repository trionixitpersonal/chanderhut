import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';

const Blog = () => {
  const blogs = [
    {
      image: '/assets/Images/blog-1.jpeg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: "Give Education, It's The Best Gift Ever.",
    },
    {
      image: '/assets/Images/blog-2.webp',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: "Don't treat oceans as universal garbage cans",
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: 'The sun and the sand makes beaches beautiful',
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '20',
      month: 'Dec',
      author: 'By Admin',
      category: 'Volunteer',
      title: 'Building Hope Through Community Support',
    },
    {
      image: '/assets/Images/blog-2.webp',
      date: '25',
      month: 'Dec',
      author: 'By Admin',
      category: 'Education',
      title: 'Empowering Children Through Knowledge',
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '30',
      month: 'Dec',
      author: 'By Admin',
      category: 'Environment',
      title: 'Protecting Our Planet for Future Generations',
    },
  ];

  // Mobile blogs - only first 4 as per template
  const mobileBlogs = [
    {
      image: '/assets/Images/blog-1.jpeg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: "Give Education, It's The Best Gift Ever.",
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: "Don't treat oceans as universal garbage cans",
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: 'The sun and the sand makes beaches beautiful',
    },
    {
      image: '/assets/Images/blog-3.jpg',
      date: '15',
      month: 'Dec',
      author: 'By Admin',
      category: 'Donation',
      title: "Give Education, It's The Best Gift Ever.",
    },
  ];

  // Blog card component to avoid duplication
  const BlogCard = ({ blog }) => (
    <div className="ul-blog ul-blog-2">
      <div className="ul-blog-img">
        <img src={blog.image} alt="Blog Image" />
        <div className="date">
          <span className="icon">
            <i className="flaticon-calendar"></i>
          </span>
          <span className="number">{blog.date}</span>
          <span className="txt">{blog.month}</span>
        </div>
      </div>
      <div className="ul-blog-txt">
        <div className="ul-blog-infos">
          {/* single info */}
          <div className="ul-blog-info">
            <span className="icon">
              <i className="flaticon-account"></i>
            </span>
            <span className="text font-normal text-[14px] text-etGray">
              {blog.author}
            </span>
          </div>
          {/* single info */}
          <div className="ul-blog-info">
            <span className="icon">
              <i className="flaticon-price-tag"></i>
            </span>
            <span className="text font-normal text-[14px] text-etGray">
              {blog.category}
            </span>
          </div>
        </div>
        <Link to="/blog-details" className="ul-blog-title">
          {blog.title}
        </Link>
        <Link to="/blog-details" className="ul-blog-btn">
          Read More
          <span className="icon">
            <i className="flaticon-next"></i>
          </span>
        </Link>
      </div>
    </div>
  );

  return (
    <section className="ul-blogs ul-blogs-combined ul-section-spacing">
      <div className="ul-blogs-container wow animate__fadeInUp">
        {/* Desktop: Full width header at top */}
        <div className="ul-blogs-header-desktop d-none d-lg-block">
          <div className="ul-section-heading">
            <div className="left">
              <span className="ul-section-sub-title">
                <i className="flaticon-quote"></i> Latest Stories
              </span>
              <h2 className="ul-section-title">Read Our Latest Stories</h2>
              <p className="ul-section-descr">
                We help companies develop powerful corporate social
                responsibility, grantmaking, and employee engagement
                strategies.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop: Slider layout with 3 cards and arrows on both sides */}
        <div className="ul-blogs-grid-desktop d-none d-lg-block">
          <div className="ul-blogs-grid-wrapper position-relative">
            {/* Left navigation arrow */}
            <button className="ul-blogs-nav-left d-none d-lg-flex prev">
              <i className="flaticon-back"></i>
            </button>

            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={3}
              spaceBetween={30}
              loop={true}
              autoplay={false}
              navigation={{
                nextEl: '.ul-blogs-nav-right.next',
                prevEl: '.ul-blogs-nav-left.prev',
              }}
              breakpoints={{
                992: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}
              className="ul-blogs-slider-desktop swiper"
            >
              {blogs.map((blog, index) => (
                <SwiperSlide key={index}>
                  <BlogCard blog={blog} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Right navigation arrow */}
            <button className="ul-blogs-nav-right d-none d-lg-flex next">
              <i className="flaticon-next"></i>
            </button>
          </div>
        </div>

        {/* Mobile Section: Row layout with columns */}
        <div className="row gy-3 d-lg-none">
          {/* Section heading (Mobile) */}
          <div className="col-md-12 col-lg-5">
            <div className="ul-section-heading">
              <div className="left">
                <span className="ul-section-sub-title">
                  <i className="flaticon-quote"></i> Latest Stories
                </span>
                <h2 className="ul-section-title">Read Our Latest Stories</h2>
                <p className="ul-section-descr">
                  We help companies develop powerful corporate social
                  responsibility, grantmaking, and employee engagement
                  strategies.
                </p>
                {/* Mobile navigation buttons */}
                <div className="ul-blogs-slider-nav ul-slider-nav">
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

          {/* Blog content (Mobile) */}
          <div className="col-md-12 col-lg-7">
            <div className="ul-blogs-content-wrapper position-relative">
              {/* Mobile/Small screen: Slider layout */}
              <div className="ul-blogs-slider-wrapper">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  slidesPerView={1}
                  loop={true}
                  autoplay={true}
                  spaceBetween={30}
                  navigation={{
                    nextEl: '.ul-blogs-slider-nav .next',
                    prevEl: '.ul-blogs-slider-nav .prev',
                  }}
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                    },
                    480: {
                      slidesPerView: 1,
                      spaceBetween: 15,
                    },
                    576: {
                      slidesPerView: 1,
                      spaceBetween: 20,
                    },
                    768: {
                      slidesPerView: 1,
                      spaceBetween: 15,
                    },
                    991: {
                      slidesPerView: 1,
                      spaceBetween: 20,
                    },
                  }}
                  className="ul-blogs-slider swiper"
                >
                  {/* Mobile shows only first 4 blogs */}
                  {mobileBlogs.map((blog, index) => (
                    <SwiperSlide key={index}>
                      <BlogCard blog={blog} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;