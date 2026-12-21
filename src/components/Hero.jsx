import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react'

export default function Hero({ onExploreCollection, onSelectCategory }) {
  return (
    <section id="top">
      <div className="hero">
        <img
          src="./images/hero-campaign.jpg"
          alt="Aurelia Atelier Women's Spring Collection"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">Resort & Tailoring Edit 2026</div>
            <h1 className="hero-title">
              Effortless <em>Elegance</em> for Every Hour
            </h1>
            <p className="hero-subtitle">
              Breathable organic linens, architectural office tailoring, and luminous silk eveningwear — thoughtfully designed for the modern woman.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={onExploreCollection}>
                Shop Collection <ArrowRight size={16} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => onSelectCategory('evening')}
              >
                Explore Evening Edit
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="trust-strip">
        <div className="container trust-grid">
          <div className="trust-item">
            <Sparkles size={17} />
            <span>Natural Linen & Mulberry Silk</span>
          </div>
          <div className="trust-item">
            <Truck size={17} />
            <span>Island-Wide & Global Delivery</span>
          </div>
          <div className="trust-item">
            <RefreshCw size={17} />
            <span>14-Day Complimentary Exchanges</span>
          </div>
          <div className="trust-item">
            <ShieldCheck size={17} />
            <span>Tailored Fit Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
