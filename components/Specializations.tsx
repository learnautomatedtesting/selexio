'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

export default function Specializations() {
  const specializations = [
    {
      title: 'Werkplaats',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="16" width="32" height="24" stroke="#369590" strokeWidth="2"/>
          <path d="M16 8h16v8H16z" stroke="#369590" strokeWidth="2"/>
        </svg>
      ),
      link: '#werkplaats',
    },
    {
      title: 'Aftersales & Receptie',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="16" stroke="#369590" strokeWidth="2"/>
          <path d="M24 16v8l6 4" stroke="#369590" strokeWidth="2"/>
        </svg>
      ),
      link: '#aftersales',
    },
    {
      title: 'Verkoop',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path d="M8 24h32M24 8v32" stroke="#369590" strokeWidth="2"/>
          <circle cx="24" cy="24" r="8" stroke="#369590" strokeWidth="2"/>
        </svg>
      ),
      link: '#verkoop',
    },
    {
      title: 'Schadeherstel',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <path d="M12 36L36 12M12 12l24 24" stroke="#369590" strokeWidth="2"/>
          <circle cx="24" cy="24" r="16" stroke="#369590" strokeWidth="2"/>
        </svg>
      ),
      link: '#schadeherstel',
    },
  ]

  return (
    <section className="specializations">
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
          className="specialization-swiper"
        >
          {specializations.map((spec, index) => (
            <SwiperSlide key={index}>
              <div className="specialization-card">
                <div className="card-icon">{spec.icon}</div>
                <h3>{spec.title}</h3>
                <a href={spec.link} className="card-link">
                  Bekijk vacatures →
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
