import { useState } from 'react'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export default function LookbookSection({ onShopLook, onSubscribe }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    onSubscribe(email)
    setEmail('')
  }

  return (
    <>
      <section id="lookbook" className="section-pad">
        <div className="container">
          <div className="lookbook-split">
            <div className="lookbook-media">
              <img
                src="./images/hero-campaign.jpg"
                alt="Aurelia Atelier Tailoring Craftsmanship"
              />
            </div>

            <div className="lookbook-copy">
              <div className="eyebrow">The Atelier Philosophy</div>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                Designed in Small Batches, Tailored to Endure
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
                Every Aurelia garment begins with natural-fiber textiles — European flax linen, breathable organic cotton poplin, and 22-momme mulberry silk — cut for flattering drape and effortless day-to-evening transitions.
              </p>

              <ul className="lookbook-points">
                <li>
                  <CheckCircle2 size={17} /> Ethically crafted in limited capsule runs
                </li>
                <li>
                  <CheckCircle2 size={17} /> Custom hem adjustments available at checkout notes
                </li>
                <li>
                  <CheckCircle2 size={17} /> Plastic-free linen garment bags on every order
                </li>
              </ul>

              <button className="btn-primary" onClick={onShopLook}>
                Shop Capsule Wardrobe <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 40 }}>
        <div className="container">
          <div className="newsletter-box">
            <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--accent-gold)' }}>
              Private Client List
            </div>
            <h2 className="section-title" style={{ color: '#fff', marginBottom: 10 }}>
              Early Access to Seasonal Capsules
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 480, margin: '0 auto', fontSize: 14 }}>
              Join our private list for preview invitations, trunk show dates, and a complimentary 10% welcome privilege.
            </p>

            {subscribed ? (
              <p style={{ marginTop: 24, color: 'var(--accent-gold)', fontWeight: 600 }}>
                Thank you for joining Aurelia Atelier. Check your inbox for code AURELIA10.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ background: 'var(--accent-gold)', color: '#1c1917' }}
                >
                  Join Now
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
