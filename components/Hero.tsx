'use client'

import { useState } from 'react'

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Search Query:', searchQuery)
    alert('Zoeken naar: ' + searchQuery)
  }

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1>Opzoek naar een nieuwe uitdaging?</h1>
          <p className="hero-subtitle">
            Bij Selexio vinden we de perfecte match tussen jouw talent en de ideale werkgever.
            Met onze expertise en persoonlijke aanpak maken we het verschil.
          </p>

          <div className="hero-benefits">
            <div className="benefit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Landelijk meer dan 1000 vacatures</span>
            </div>
            <div className="benefit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Hét platform voor technici</span>
            </div>
            <div className="benefit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>48-uur reactiegarantie</span>
            </div>
            <div className="benefit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Snel solliciteren</span>
            </div>
          </div>

          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Zoek naar vacatures..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn-search">Zoeken</button>
          </form>

          <div className="hero-cta">
            <a href="#vacatures" className="btn btn-primary">Bekijk vacatures</a>
            <a href="#salarischeck" className="btn btn-secondary">Salarischeck</a>
          </div>
        </div>
      </div>
    </section>
  )
}
