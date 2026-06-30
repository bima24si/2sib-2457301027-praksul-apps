function HeroSection({ title, subtitle, description }) {
  return (
    <section className="hero-section" id="top">
      <div>
        <p>{subtitle}</p>
        <h1>{title}</h1>
        <span>{description}</span>
      </div>
    </section>
  )
}

export default HeroSection
