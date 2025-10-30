'use client'

import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <a href="/">
              <svg width="120" height="40" viewBox="0 0 120 40">
                <text x="10" y="28" fill="#369590" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="bold">
                  Selexio
                </text>
              </svg>
            </a>
          </div>
          <nav className={`nav-primary ${mobileMenuOpen ? 'active' : ''}`}>
            <ul>
              <li><a href="/over-ons">Over ons</a></li>
              <li><a href="/opdrachtgevers">Voor opdrachtgevers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="nav-secondary">
            <a href="/vacatures" className="btn-vacatures">Vacatures</a>
            <button className="btn-favorites" aria-label="Favorieten">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
          </div>
          <button
            className="hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
