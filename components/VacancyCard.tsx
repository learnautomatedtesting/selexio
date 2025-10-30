import Link from 'next/link'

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

interface VacancyCardProps {
  vacancy: Vacancy
}

export default function VacancyCard({ vacancy }: VacancyCardProps) {
  return (
    <div className="vacancy-card">
      <Link href={`/vacature/${vacancy.id}`} className="vacancy-card-link">
        <div className="vacancy-header">
          <h3>{vacancy.title}</h3>
          <span className="vacancy-badge">{vacancy.employmentType}</span>
        </div>

        <div className="vacancy-meta">
          <div className="vacancy-company">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 14h12M3 14V4h10v10M6 7h1M6 10h1M9 7h1M9 10h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>{vacancy.company}</span>
          </div>
          <div className="vacancy-location">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 14s6-4.5 6-8a6 6 0 1 0-12 0c0 3.5 6 8 6 8z" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="8" cy="6" r="2" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span>{vacancy.location}</span>
          </div>
          <div className="vacancy-category">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="3" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 3V1M10 3V1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>{vacancy.category}</span>
          </div>
        </div>

        <div className="vacancy-salary">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 5v6M6 7h3c.552 0 1 .448 1 1s-.448 1-1 1H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>{vacancy.salary}</span>
        </div>

        <p className="vacancy-description">
          {vacancy.description.substring(0, 150)}...
        </p>
      </Link>

      <div className="vacancy-footer">
        <Link href={`/vacature/${vacancy.id}`} className="btn btn-primary">
          Bekijk vacature
        </Link>
        <button className="btn-favorite">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </button>
      </div>
    </div>
  )
}
