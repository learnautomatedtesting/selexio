import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import vacanciesData from '@/public/data/vacancies.json'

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

// Generate static paths for all vacancies
export async function generateStaticParams() {
  return vacanciesData.map((vacancy) => ({
    id: vacancy.id,
  }))
}

export default async function VacancyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const vacancies: Vacancy[] = vacanciesData
  const vacancy = vacancies.find((v) => v.id === id)

  if (!vacancy) {
    return (
      <>
        <Header />
        <main className="vacancy-detail-page">
          <div className="container">
            <p>Vacature niet gevonden...</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  // Get related vacancies (same category, exclude current)
  const relatedVacancies = vacancies
    .filter((v) => v.category === vacancy.category && v.id !== vacancy.id)
    .slice(0, 3)

  return (
    <>
      <Header />
      <main className="vacancy-detail-page">
        {/* Hero Section */}
        <section className="vacancy-detail-hero">
          <div className="vacancy-hero-image">
            <img src="/mechanic-hero.png" alt={vacancy.title} />
          </div>
          <div className="container">
            <Link href="/vacatures" className="back-link">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12.5 15l-5-5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Terug naar vacatures
            </Link>
            <h1>{vacancy.title}</h1>
            <div className="vacancy-detail-meta">
              <span className="meta-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 17s7.5-5.625 7.5-10A7.5 7.5 0 0 0 2.5 7c0 4.375 7.5 10 7.5 10z" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="10" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                {vacancy.location}
              </span>
              <span className="meta-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="2.5" y="3.75" width="15" height="12.5" rx="1.25" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M7.5 3.75V1.25M12.5 3.75V1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {vacancy.employmentType}
              </span>
              <span className="meta-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 6.25v7.5M7.5 8.75h3.75c.69 0 1.25.56 1.25 1.25s-.56 1.25-1.25 1.25H7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {vacancy.salary}
              </span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="vacancy-detail-content">
          <div className="container">
            <div className="content-grid">
              {/* Left Column - Job Details */}
              <div className="vacancy-main">
                <div className="vacancy-section">
                  <h2>Over de functie</h2>
                  <div className="vacancy-description">
                    {vacancy.description.split('\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="vacancy-section">
                  <h2>Interesse?</h2>
                  <p>
                    Ben je geïnteresseerd in deze vacature? Neem dan contact met ons op of solliciteer direct!
                  </p>
                  <a href={`mailto:${vacancy.contactEmail}`} className="btn btn-primary btn-large">
                    Solliciteer direct
                  </a>
                </div>
              </div>

              {/* Right Column - Sidebar */}
              <aside className="vacancy-sidebar">
                <div className="sidebar-card contact-card">
                  <h3>Vragen over deze vacature?</h3>
                  <div className="contact-info">
                    <div className="contact-avatar">
                      <img src="/contact-avatar.jpeg" alt="Contact persoon" />
                    </div>
                    <div className="contact-details">
                      <p className="contact-name">Recruitment Team</p>
                      <p className="contact-company">{vacancy.company}</p>
                    </div>
                  </div>

                  <div className="contact-methods">
                    <a href={`mailto:${vacancy.contactEmail}`} className="contact-method">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="2.5" y="5" width="15" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M2.5 6.25l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>Email ons</span>
                    </a>
                    <a href={`mailto:${vacancy.contactEmail}`} className="contact-method">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="sidebar-card share-card">
                  <h3>Deel deze vacature</h3>
                  <div className="share-buttons">
                    <button className="share-btn">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      </svg>
                      WhatsApp
                    </button>
                    <button className="share-btn">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <rect x="2.5" y="5" width="15" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                        <path d="M2.5 6.25l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      </svg>
                      Email
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Vacancies */}
        {relatedVacancies.length > 0 && (
          <section className="related-vacancies">
            <div className="container">
              <h2>Gerelateerde vacatures</h2>
              <div className="related-grid">
                {relatedVacancies.map((relVacancy) => (
                  <Link
                    key={relVacancy.id}
                    href={`/vacature/${relVacancy.id}`}
                    className="related-vacancy-card"
                  >
                    <h3>{relVacancy.title}</h3>
                    <p className="related-company">{relVacancy.company}</p>
                    <p className="related-location">{relVacancy.location}</p>
                    <span className="related-badge">{relVacancy.employmentType}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
