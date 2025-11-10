import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="overview">
      <div className="container hero__content">
        <div className="hero__copy">
          <p className="eyebrow">10+ Years of Excellence</p>
          <h2>Premium Bluemetal Aggregates for Stronger Foundations</h2>
          <p>
            For over a decade, Sri Ganesshmurugan Bluemetal has supplied high-performance
            aggregates that power landmark construction and infrastructure projects across Tamil Nadu.
            We combine world-class machinery, a skilled 300+ member team, and reliable logistics to deliver on time—every time.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#contact">Request a Quote</a>
            <a className="secondary" href="https://maps.app.goo.gl/ym45tkSANnxWntH98" target="_blank" rel="noreferrer">
              View on Google Maps ↗
            </a>
          </div>
        </div>
        <div className="hero__stats">
          <div className="stat-card">
            <span className="stat-value">300+</span>
            <span className="stat-label">Skilled Employees</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">10+</span>
            <span className="stat-label">Years Delivering Quality</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">24x7</span>
            <span className="stat-label">Logistics Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
