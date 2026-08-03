import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

export default function TestimonialsSwiper({ testimonials }) {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayPause = () => {
    if (!swiperRef.current) return;
    if (isPaused) {
      swiperRef.current.autoplay.start();
      setIsPaused(false);
    } else {
      swiperRef.current.autoplay.stop();
      setIsPaused(true);
    }
  };

  return (
    <div className="testimonials-section">
      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={32}
        loop={true}
        speed={800}
        autoplay={{
          delay: 2800,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          nextEl: '.testimonials-button-next',
          prevEl: '.testimonials-button-prev',
        }}
        pagination={{
          el: '.swiper-pagination',
          clickable: true,
        }}
        className="swiper-testimonials"
      >
        {testimonials.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(item.stars || 5)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star"></i>
                ))}
              </div>
              <p className="testimonial-text">"{item.quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{item.avatar}</div>
                <div>
                  <div className="testimonial-name">{item.name}</div>
                  <div className="testimonial-role">{item.device}</div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="testimonials-nav-wrapper">
        <div className="testimonials-controls-group">
          <button className="testimonials-button-prev" aria-label="Previous Testimonial">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button
            className={`testimonials-button-playpause ${isPaused ? 'is-paused' : ''}`}
            aria-label={isPaused ? 'Resume Testimonials Auto-scroll' : 'Pause Testimonials Auto-scroll'}
            onClick={togglePlayPause}
          >
            <i className={`fa-solid ${isPaused ? 'fa-play' : 'fa-pause'}`}></i>
          </button>
          <button className="testimonials-button-next" aria-label="Next Testimonial">
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
      <div className="swiper-pagination" style={{ marginTop: '20px', position: 'relative' }}></div>
    </div>
  );
}
