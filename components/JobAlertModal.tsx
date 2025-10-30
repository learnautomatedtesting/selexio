'use client'

import { useState } from 'react'

interface JobAlertModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function JobAlertModal({ isOpen, onClose }: JobAlertModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    province: '',
    employment: 'fulltime',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Job Alert Form Submitted:', formData)
    alert('Bedankt! Je jobalert is ingesteld.')
    onClose()
    setFormData({
      name: '',
      email: '',
      category: '',
      province: '',
      employment: 'fulltime',
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (!isOpen) return null

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Stel je jobalert in</h2>
        <form className="job-alert-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Naam</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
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
            <label htmlFor="category">Categorie</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Selecteer...</option>
              <option value="aftersales">After-sales</option>
              <option value="onderwijs">Basisonderwijs</option>
              <option value="consultancy">Consultancy</option>
              <option value="metaal">Metaal</option>
              <option value="monteur">Monteur</option>
              <option value="motorvoertuigen">Motorvoertuigen</option>
              <option value="overig">Overig</option>
              <option value="horeca">Restaurant</option>
              <option value="schadeherstel">Schadeherstel</option>
              <option value="verkoop">Verkoop</option>
              <option value="werkplaats">Werkplaats</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="province">Provincie</label>
            <select
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              required
            >
              <option value="">Selecteer...</option>
              <option value="drenthe">Drenthe</option>
              <option value="flevoland">Flevoland</option>
              <option value="friesland">Friesland</option>
              <option value="gelderland">Gelderland</option>
              <option value="groningen">Groningen</option>
              <option value="limburg">Limburg</option>
              <option value="noord-brabant">Noord-Brabant</option>
              <option value="noord-holland">Noord-Holland</option>
              <option value="overijssel">Overijssel</option>
              <option value="utrecht">Utrecht</option>
              <option value="zeeland">Zeeland</option>
              <option value="zuid-holland">Zuid-Holland</option>
            </select>
          </div>
          <div className="form-group">
            <label>Dienstverband</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="employment"
                  value="fulltime"
                  checked={formData.employment === 'fulltime'}
                  onChange={handleChange}
                />
                <span>Fulltime</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="employment"
                  value="parttime"
                  checked={formData.employment === 'parttime'}
                  onChange={handleChange}
                />
                <span>Parttime</span>
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Opslaan</button>
        </form>
      </div>
    </div>
  )
}
