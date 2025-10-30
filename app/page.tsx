'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Specializations from '@/components/Specializations'
import Testimonials from '@/components/Testimonials'
import ValueProposition from '@/components/ValueProposition'
import JobAlertCTA from '@/components/JobAlertCTA'
import Footer from '@/components/Footer'
import JobAlertModal from '@/components/JobAlertModal'
import CookieConsent from '@/components/CookieConsent'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <main>
      <Header />
      <Hero />
      <Specializations />
      <Testimonials />
      <ValueProposition />
      <JobAlertCTA onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <JobAlertModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <CookieConsent />
    </main>
  )
}
