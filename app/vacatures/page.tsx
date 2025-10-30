'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import VacancyCard from '@/components/VacancyCard'
import VacancyFilters from '@/components/VacancyFilters'

interface Vacancy {
  id: string
  title: string
  company: string
  location: string
  province: string
  employmentType: string
  category: string
  salary: string
  description: string
  contactEmail: string
  publishedAt: string
}

export default function VacaturesPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([])
  const [filteredVacancies, setFilteredVacancies] = useState<Vacancy[]>([])
  const [filters, setFilters] = useState({
    search: '',
    province: '',
    employmentType: '',
    category: '',
  })

  useEffect(() => {
    // Load vacancies from JSON file
    fetch('/data/vacancies.json')
      .then((res) => res.json())
      .then((data) => {
        setVacancies(data)
        setFilteredVacancies(data)
      })
  }, [])

  useEffect(() => {
    // Apply filters
    let filtered = vacancies

    if (filters.search) {
      filtered = filtered.filter(
        (v) =>
          v.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          v.company.toLowerCase().includes(filters.search.toLowerCase()) ||
          v.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.province) {
      filtered = filtered.filter((v) => v.province === filters.province)
    }

    if (filters.employmentType) {
      filtered = filtered.filter((v) => v.employmentType === filters.employmentType)
    }

    if (filters.category) {
      filtered = filtered.filter((v) => v.category === filters.category)
    }

    setFilteredVacancies(filtered)
  }, [filters, vacancies])

  return (
    <>
      <Header />
      <main className="vacatures-page">
        <section className="vacatures-hero">
          <div className="container">
            <h1>Vacatures</h1>
            <p>Vind jouw nieuwe baan bij een van onze partners</p>
          </div>
        </section>

        <section className="vacatures-content">
          <div className="container">
            <VacancyFilters filters={filters} setFilters={setFilters} />

            <div className="vacatures-results">
              <p className="results-count">
                {filteredVacancies.length} {filteredVacancies.length === 1 ? 'vacature' : 'vacatures'} gevonden
              </p>

              <div className="vacancies-grid">
                {filteredVacancies.map((vacancy) => (
                  <VacancyCard key={vacancy.id} vacancy={vacancy} />
                ))}
              </div>

              {filteredVacancies.length === 0 && (
                <div className="no-results">
                  <p>Geen vacatures gevonden met de huidige filters.</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setFilters({ search: '', province: '', employmentType: '', category: '' })}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
