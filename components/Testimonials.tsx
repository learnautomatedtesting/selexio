'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Image from 'next/image'

export default function Testimonials() {
  const logos = [
    { src: '/logo-1.png', alt: 'Company Logo 1' },
    { src: '/logo-2.png', alt: 'Company Logo 2' },
    { src: '/logo-3.png', alt: 'Company Logo 3' },
    { src: '/logo-4.png', alt: 'Company Logo 4' },
    { src: '/logo-5.png', alt: 'Company Logo 5' },
    { src: '/logo-6.png', alt: 'Company Logo 6' },
    { src: '/logo-7.png', alt: 'Company Logo 7' },
    { src: '/logo-8.png', alt: 'Company Logo 8' },
    { src: '/logo-9.png', alt: 'Company Logo 9' },
    { src: '/logo-10.png', alt: 'Company Logo 10' },
  ]

  return (
    <section className="testimonials">
      <div className="container">
        <h2>Wat anderen over ons zeggen</h2>
        <Swiper
          modules={[Autoplay, Navigation]}
          slidesPerView={1}
          spaceBetween={30}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
          }}
          className="testimonial-swiper"
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-logo">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={400}
                  height={250}
                  style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
