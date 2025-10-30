'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JobAlertCTA from '@/components/JobAlertCTA'
import JobAlertModal from '@/components/JobAlertModal'

export default function OverOnsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <Header />
      <main className="over-ons-page">
        {/* Hero Section */}
        <section className="over-ons-hero">
          <div className="container">
            <div className="over-ons-hero-content">
              <div className="over-ons-hero-text">
                <h1>Hoe we zijn gestart</h1>
                <p>
                  Selexio is opgericht door een team van jonge professionals die zagen dat veel recruiters
                  zich meer richten op snelle winst dan op het welzijn van kandidaten. Wij geloven in een
                  andere aanpak: we bieden gratis marktkennis, luisteren echt naar de behoeften van
                  vakbekwame medewerkers, en zorgen voor de juiste match.
                </p>
              </div>
              <div className="over-ons-hero-image">
                <img src="/over-ons-hero.svg" alt="Selexio team" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="over-ons-section mission-section">
          <div className="container">
            <div className="section-content">
              <div className="section-image">
                <img src="/over-ons-mission.png" alt="Missie" />
              </div>
              <div className="section-text">
                <h2>Missie</h2>
                <p>
                  Ons doel is om de kloof tussen uitzendbureaus en kandidaten te overbruggen door
                  een eerlijk, transparant en ongecompliceerd sollicitatieproces aan te bieden.
                  We begrijpen de werkelijke situatie op de werkvloer voor vakmensen en werken
                  vanuit die kennis.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="over-ons-section vision-section">
          <div className="container">
            <div className="section-content reverse">
              <div className="section-image">
                <img src="/over-ons-vision.png" alt="Visie" />
              </div>
              <div className="section-text">
                <h2>Visie</h2>
                <p>
                  Wij streven naar een arbeidsmarkt waar vakbekwame professionals en werkgevers
                  elkaar gemakkelijk vinden, met wederzijds respect. Door gebruik te maken van
                  onze sectorkennis willen we eerlijke recruitmentstandaarden neerzetten.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Overview Section */}
        <section className="over-ons-section company-section">
          <div className="container">
            <div className="section-content">
              <div className="section-image">
                <img src="/over-ons-company.png" alt="Over ons" />
              </div>
              <div className="section-text">
                <h2>Over ons</h2>
                <p>
                  Selexio is gespecialiseerd in de automotive, bouw en elektrotechnische sectoren.
                  Opgericht door voormalige vakmensen, bieden we gepersonaliseerde oplossingen met
                  gratis, snelle en ongecompliceerde ondersteuning. We garanderen dat we binnen
                  48 uur reageren op elke aanvraag.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Job Alert CTA */}
        <JobAlertCTA onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      <JobAlertModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
