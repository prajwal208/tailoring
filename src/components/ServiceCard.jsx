import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-card-image">
        <img src={service.image} alt={`${service.name} for women and girls`} loading="lazy" />
        <div className="service-card-overlay" />
      </div>
      <div className="service-card-body">
        <h3>{service.name}</h3>
        <p className="service-tagline">{service.tagline}</p>
        <p>{service.shortDesc}</p>
        <Link to={service.slug} className="btn btn-outline">
          Learn More
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
