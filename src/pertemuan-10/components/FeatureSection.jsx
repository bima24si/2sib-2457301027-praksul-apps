import Badge from './Badge'

function FeatureSection({ title, features }) {
  return (
    <section className="demo-section">
      <div className="section-heading">
        <Badge type="success">Konsep</Badge>
        <h2>{title}</h2>
      </div>
      <div className="feature-list">
        {features.map((feature) => (
          <p key={feature}>{feature}</p>
        ))}
      </div>
    </section>
  )
}

export default FeatureSection
