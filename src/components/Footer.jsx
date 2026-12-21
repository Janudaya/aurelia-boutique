export default function Footer({ onSelectCategory }) {
  const jumpToCategory = (cat) => {
    onSelectCategory(cat)
    const el = document.getElementById('catalog')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-name" style={{ fontSize: 26 }}>AURELIA</div>
            <div className="brand-sub" style={{ marginBottom: 16 }}>ATELIER</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 300 }}>
              Contemporary women’s clothing crafted from breathable natural textiles and architectural silhouettes for everyday ease, boardroom poise, and evening elegance.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-links">
              <li><button onClick={() => jumpToCategory('all')}>All Pieces</button></li>
              <li><button onClick={() => jumpToCategory('casual')}>Casual & Resort</button></li>
              <li><button onClick={() => jumpToCategory('office')}>Office & Formal</button></li>
              <li><button onClick={() => jumpToCategory('evening')}>Party & Evening</button></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Client Care</h4>
            <ul className="footer-links">
              <li>Sizing & Fit Concierge</li>
              <li>Complimentary Alterations</li>
              <li>Shipping & 14-Day Exchanges</li>
              <li>Garment Care Guide</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Flagship Atelier</h4>
            <ul className="footer-links">
              <li>74 Horton Place, Colombo 07</li>
              <li>Mon – Sat · 10:00 AM – 7:30 PM</li>
              <li>concierge@aurelia-atelier.com</li>
              <li>+94 11 268 4920</li>
            </ul>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, paddingTop: 24, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>© 2026 Aurelia Atelier. All rights reserved.</span>
          <span>Crafted for Women’s Contemporary Fashion</span>
        </div>
      </div>
    </footer>
  )
}
