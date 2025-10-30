'use client'

interface JobAlertCTAProps {
  onOpenModal: () => void
}

export default function JobAlertCTA({ onOpenModal }: JobAlertCTAProps) {
  return (
    <section className="job-alert-cta">
      <div className="container">
        <div className="job-alert-content">
          <h2>Ontvang nieuwe vacatures direct in je mailbox</h2>
          <p>Mis geen enkele kans en blijf op de hoogte van de nieuwste vacatures</p>
          <button className="btn btn-primary" onClick={onOpenModal}>
            Stel jobalert in
          </button>
        </div>
      </div>
    </section>
  )
}
