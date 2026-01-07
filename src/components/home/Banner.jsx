import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Thumbs } from 'swiper/modules';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronsRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';

const Banner = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const mainSwiperRef = useRef(null);
  const thumbSwiperRef = useRef(null);

  const slides = [
    {
      image: '/assets/Images/banner-2-slide-1.jpeg',
      thumb: '/assets/Images/banner-2-slide-1.svg',
      subtitle: 'Change The World Together',
      title: 'Empowering Hope Futures Lives Through Giving',
      description: 'It is a long established fact that a reader will be distracted lorem the readable content of a page when looking at layout the point lorem established fact that It is a long established',
    },
    {
      image: '/assets/Images/banner-2-slide-2.jpg',
      thumb: '/assets/Images/banner-2-slide-2.svg',
      subtitle: 'Change The World Together',
      title: 'Empowering Hope Futures Lives Through Giving',
      description: 'It is a long established fact that a reader will be distracted lorem the readable content of a page when looking at layout the point lorem established fact that It is a long established',
    },
    {
      image: '/assets/Images/banner-2-slide-3.webp',
      thumb: '/assets/Images/banner-2-slide-3.svg',
      subtitle: 'Change The World Together',
      title: 'Empowering Hope Futures Lives Through Giving',
      description: 'It is a long established fact that a reader will be distracted lorem the readable content of a page when looking at layout the point lorem established fact that It is a long established',
    },
  ];

  // #region agent log
  useEffect(() => {
    if (mainSwiperRef.current) {
      const swiper = mainSwiperRef.current.swiper;
      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:useEffect-main',message:'Main swiper initialized',data:{loop:swiper.params.loop,slidesCount:swiper.slides.length,realIndex:swiper.realIndex,activeIndex:swiper.activeIndex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    }
  }, [mainSwiperRef.current]);
  // #endregion

  // #region agent log
  useEffect(() => {
    if (thumbSwiperRef.current) {
      const swiper = thumbSwiperRef.current.swiper;
      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:useEffect-thumb',message:'Thumb swiper initialized',data:{loop:swiper.params.loop,slidesPerView:swiper.params.slidesPerView,slidesCount:swiper.slides.length,realIndex:swiper.realIndex,activeIndex:swiper.activeIndex,centeredSlides:swiper.params.centeredSlides},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
    }
  }, [thumbSwiperRef.current]);
  // #endregion

  // Sync thumb slider when main slider changes
  useEffect(() => {
    if (mainSwiperRef.current?.swiper && thumbsSwiper && !thumbsSwiper.destroyed) {
      const mainSwiper = mainSwiperRef.current.swiper;
      const syncThumb = () => {
        if (thumbsSwiper.realIndex !== mainSwiper.realIndex) {
          // #region agent log
          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:useEffect-sync',message:'Syncing thumb to main',data:{mainRealIndex:mainSwiper.realIndex,thumbRealIndex:thumbsSwiper.realIndex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'SYNC'})}).catch(()=>{});
          // #endregion
          thumbsSwiper.slideToLoop(mainSwiper.realIndex);
        }
      };
      mainSwiper.on('slideChange', syncThumb);
      return () => {
        mainSwiper.off('slideChange', syncThumb);
      };
    }
  }, [mainSwiperRef.current, thumbsSwiper]);

  return (
    <section className="ul-banner ul-banner-2">
      <Swiper
        onSwiper={(swiper) => {
          mainSwiperRef.current = { swiper };
          // #region agent log
          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:onSwiper-main',message:'Main swiper onSwiper callback',data:{loop:swiper.params.loop,slidesCount:swiper.slides.length,realIndex:swiper.realIndex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
          // #endregion
        }}
        onSlideChange={(swiper) => {
          // #region agent log
          const thumbActiveIndex = thumbsSwiper?.realIndex ?? null;
          const thumbActiveSlide = thumbsSwiper?.slides[thumbsSwiper.realIndex];
          const thumbActiveClass = thumbActiveSlide?.classList.contains('swiper-slide-thumb-active');
          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:onSlideChange-main',message:'Main swiper slide changed',data:{realIndex:swiper.realIndex,activeIndex:swiper.activeIndex,isBeginning:swiper.isBeginning,isEnd:swiper.isEnd,thumbRealIndex:thumbActiveIndex,thumbHasActiveClass:thumbActiveClass},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'SYNC'})}).catch(()=>{});
          // #endregion
          // Sync thumb slider to main slider
          if (thumbsSwiper && !thumbsSwiper.destroyed && thumbsSwiper.realIndex !== swiper.realIndex) {
            thumbsSwiper.slideToLoop(swiper.realIndex);
          }
        }}
        modules={[Navigation, Autoplay, Thumbs]}
        navigation={{
          nextEl: '.ul-banner-2-slider-navigation .next',
          prevEl: '.ul-banner-2-slider-navigation .prev',
        }}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        speed={1000}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        className="ul-banner-2-slider"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="ul-banner-2-slide">
              <img
                src={slide.image}
                alt="Slide Background"
                className="ul-banner-2-slide-bg-img"
              />
              <div className="row gy-4 align-items-center">
                <div className="col-md-7">
                  <div className="ul-banner-txt">
                    <div className="wow animate__fadeInUp">
                      <span className="ul-banner-sub-title ul-section-sub-title">
                        {slide.subtitle}
                      </span>
                      <h1 className="ul-banner-title">{slide.title}</h1>
                      <p className="ul-banner-descr">{slide.description}</p>
                      <div className="ul-banner-btns">
                        <Link to="/donations" className="ul-btn" data-discover="true">
                          <ChevronsRight />
                          Donate Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="ul-banner-2-slider-navigation">
        <button className="prev">
          <img src="/assets/img/left-arrow.svg" alt="arrow" />
        </button>
        <div className="ul-banner-2-thumb-slider">
          <Swiper
            onSwiper={(swiper) => {
              setThumbsSwiper(swiper);
              thumbSwiperRef.current = { swiper };
              // #region agent log
              fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:onSwiper-thumb',message:'Thumb swiper onSwiper callback',data:{loop:swiper.params.loop,slidesPerView:swiper.params.slidesPerView,slidesCount:swiper.slides.length,realIndex:swiper.realIndex,centeredSlides:swiper.params.centeredSlides,loopAdditionalSlides:swiper.params.loopAdditionalSlides},timestamp:Date.now(),sessionId:'debug-session',runId:'post-fix',hypothesisId:'VERIFY'})}).catch(()=>{});
              // #endregion
            }}
            onSlideChange={(swiper) => {
              // #region agent log
              const activeSlide = swiper.slides[swiper.realIndex];
              const hasActiveClass = activeSlide?.classList.contains('swiper-slide-thumb-active');
              const mainRealIndex = mainSwiperRef.current?.swiper?.realIndex ?? null;
              fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Banner.jsx:onSlideChange-thumb',message:'Thumb swiper slide changed',data:{realIndex:swiper.realIndex,activeIndex:swiper.activeIndex,isBeginning:swiper.isBeginning,isEnd:swiper.isEnd,visibleSlides:swiper.visibleSlidesIndexes,visibleSlidesCount:swiper.visibleSlidesIndexes?.length,hasActiveClass:hasActiveClass,mainRealIndex:mainRealIndex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'SYNC'})}).catch(()=>{});
              // #endregion
            }}
            modules={[Thumbs]}
            slidesPerView={3}
            spaceBetween={10}
            slideToClickedSlide={true}
            loop={true}
            loopAdditionalSlides={2}
            speed={1000}
            centeredSlides={true}
            className="swiper"
            watchSlidesProgress={true}
            allowTouchMove={true}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <img src={slide.thumb} alt="Banner Thumb" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <button className="next">
          <img src="/assets/img/right-arrow.svg" alt="arrow" />
        </button>
      </div>
    </section>
  );
};

export default Banner;

