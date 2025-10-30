'use client'

import { useState, useEffect } from 'react'

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const cookieResponse = localStorage.getItem('cookieConsent')
    if (!cookieResponse) {
      setTimeout(() => {
        setIsVisible(true)
      }, 1000)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setIsVisible(false)
  }

  const handleCustomize = () => {
    localStorage.setItem('cookieConsent', 'customized')
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className={`cookie-consent ${isVisible ? 'active' : ''}`}>
      <div className="cookie-content">
        <p>We gebruiken cookies om uw ervaring te verbeteren. Door verder te gaan, gaat u akkoord met ons cookiebeleid.</p>
        <div className="cookie-buttons">
          <button className="btn btn-primary" onClick={handleAccept}>
            Alles accepteren
          </button>
          <button className="btn btn-secondary" onClick={handleCustomize}>
            Aanpassen
          </button>
          <button className="btn btn-secondary" onClick={handleReject}>
            Alles afwijzen
          </button>
        </div>
      </div>
    </div>
  )
}
