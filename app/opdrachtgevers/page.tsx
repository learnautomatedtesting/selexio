'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function OpdrachtgeversPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    privacy: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    })
  }

  return (
    <>
      <Header />
      <main className="opdrachtgevers-page">
        {/* Hero Section */}
        <section className="opdrachtgevers-hero">
          <div className="container">
            <div className="opdrachtgevers-hero-content">
              <div className="opdrachtgevers-hero-text">
                <h1>Voor opdrachtgevers</h1>
                <p>
                  Selexio wil een <strong>voorloper</strong> zijn in de <strong>transformatie</strong> van
                  de recruitmentsector door een efficiënte en onderbouwde <strong>pull-strategie</strong> te
                  implementeren. Wij streven ernaar het proces van het vinden van personeel te{' '}
                  <strong>versnellen, zonder concessies</strong> te doen aan de kwaliteit van de matches.
                </p>
              </div>
              <div className="opdrachtgevers-hero-image">
                <img src="/over-ons-hero.svg" alt="Voor opdrachtgevers" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <div className="container">
            <h2>Onze diensten</h2>
            <p className="services-intro">
              Wij bieden een breed scala aan diensten binnen de automotive-, bouw- en elektrotechnische
              sectoren om jouw personeelsbehoeften te vervullen.
            </p>

            <div className="services-grid">
              {/* Service 1: Werving en selectie */}
              <div className="service-card">
                <div className="service-image">
                  <img src="/service-werving.png" alt="Werving en selectie" />
                </div>
                <div className="service-content">
                  <h3>Werving en selectie</h3>
                  <p>
                    Op zoek naar vaste medewerkers voor jouw bedrijf? Wij helpen je met het vinden van de
                    juiste kandidaten die perfect passen bij jouw organisatie. Van screening tot selectie,
                    wij regelen het allemaal.
                  </p>
                  <div className="service-buttons">
                    <a href="#contact" className="btn btn-primary">
                      Contact
                    </a>
                    <a href="/over-ons" className="btn btn-secondary">
                      Over ons
                    </a>
                  </div>
                </div>
              </div>

              {/* Service 2: Uitzenden */}
              <div className="service-card">
                <div className="service-image">
                  <img src="/service-uitzenden.png" alt="Uitzenden" />
                </div>
                <div className="service-content">
                  <h3>Uitzenden</h3>
                  <p>
                    Of het nu gaat om tijdelijke krachten voor een drukke periode of vervanging voor een
                    langere tijd, wij hebben het juiste personeel voor jou. Flexibel en betrouwbaar.
                  </p>
                  <div className="service-buttons">
                    <a href="#contact" className="btn btn-primary">
                      Contact
                    </a>
                    <a href="/over-ons" className="btn btn-secondary">
                      Over ons
                    </a>
                  </div>
                </div>
              </div>

              {/* Service 3: ZZP-bemiddeling */}
              <div className="service-card">
                <div className="service-image">
                  <img src="/service-zzp.png" alt="ZZP-bemiddeling" />
                </div>
                <div className="service-content">
                  <h3>ZZP-bemiddeling</h3>
                  <p>
                    Heb je zelfstandige professionals nodig voor tijdelijke projecten of opdrachten? Ons
                    netwerk van ZZP'ers staat klaar om jouw organisatie te versterken met gespecialiseerde
                    kennis en ervaring.
                  </p>
                  <div className="service-buttons">
                    <a href="#contact" className="btn btn-primary">
                      Contact
                    </a>
                    <a href="/over-ons" className="btn btn-secondary">
                      Over ons
                    </a>
                  </div>
                </div>
              </div>

              {/* Service 4: Detacheren */}
              <div className="service-card">
                <div className="service-image">
                  <img src="/service-detacheren.png" alt="Detacheren" />
                </div>
                <div className="service-content">
                  <h3>Detacheren</h3>
                  <p>
                    Bij detachering bieden we professionals uit ons netwerk voor een langere periode aan. Zij
                    blijven formeel bij ons in dienst, maar werken volledig geïntegreerd binnen jouw
                    organisatie.
                  </p>
                  <div className="service-buttons">
                    <a href="#contact" className="btn btn-primary">
                      Contact
                    </a>
                    <a href="/over-ons" className="btn btn-secondary">
                      Over ons
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-image">
                <img src="/contact-form-header.png" alt="Contact" />
              </div>
              <div className="contact-form-container">
                <h2>Kom in contact</h2>
                <p>Vul het formulier in en we nemen zo snel mogelijk contact met je op.</p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">
                        Voornaam <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">
                        Achternaam <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">
                        E-mailadres <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Telefoonnummer</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Bericht</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="privacy"
                        checked={formData.privacy}
                        onChange={handleChange}
                        required
                      />
                      <span>
                        Ik ga akkoord met het{' '}
                        <a href="/privacybeleid" target="_blank">
                          privacybeleid
                        </a>{' '}
                        <span className="required">*</span>
                      </span>
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">
                    Verstuur
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
