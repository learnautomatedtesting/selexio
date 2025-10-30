interface Filters {
  search: string
  province: string
  employmentType: string
  category: string
}

interface VacancyFiltersProps {
  filters: Filters
  setFilters: (filters: Filters) => void
}

export default function VacancyFilters({ filters, setFilters }: VacancyFiltersProps) {
  const provinces = [
    'Drenthe',
    'Flevoland',
    'Friesland',
    'Gelderland',
    'Groningen',
    'Limburg',
    'Noord-Brabant',
    'Noord-Holland',
    'Overijssel',
    'Utrecht',
    'Zeeland',
    'Zuid-Holland',
  ]

  const employmentTypes = ['Fulltime', 'Parttime']

  const categories = [
    'Werkplaats',
    'Aftersales',
    'Verkoop',
    'Schadeherstel',
    'Monteur',
    'Overig',
  ]

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    setFilters({ search: '', province: '', employmentType: '', category: '' })
  }

  return (
    <div className="vacancy-filters">
      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="search">Zoeken</label>
          <input
            type="text"
            id="search"
            placeholder="Zoek op functie, bedrijf..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="province">Provincie</label>
          <select
            id="province"
            value={filters.province}
            onChange={(e) => handleFilterChange('province', e.target.value)}
          >
            <option value="">Alle provincies</option>
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="employmentType">Dienstverband</label>
          <select
            id="employmentType"
            value={filters.employmentType}
            onChange={(e) => handleFilterChange('employmentType', e.target.value)}
          >
            <option value="">Alle typen</option>
            {employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category">Categorie</label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">Alle categorieën</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(filters.search || filters.province || filters.employmentType || filters.category) && (
        <button className="btn btn-secondary" onClick={clearFilters}>
          Reset filters
        </button>
      )}
    </div>
  )
}
