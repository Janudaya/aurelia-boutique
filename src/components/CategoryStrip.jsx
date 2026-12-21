import { ArrowUpRight } from 'lucide-react'

const CATEGORIES = [
  {
    id: 'casual',
    tag: 'Everyday Ease',
    title: 'Casual & Resort',
    subtitle: 'Breathable linen dresses & relaxed silhouettes',
    image: './images/casual-linen-dress.jpg',
  },
  {
    id: 'office',
    tag: 'Modern Tailoring',
    title: 'Office & Formal',
    subtitle: 'Sharp ivory suiting & draped silk workwear',
    image: './images/office-ivory-suit.jpg',
  },
  {
    id: 'evening',
    tag: 'After Hours',
    title: 'Party & Evening',
    subtitle: 'Luminous bias-cut satin & cocktail gowns',
    image: './images/evening-emerald-gown.jpg',
  },
]

export default function CategoryStrip({ onSelectCategory }) {
  const handleSelect = (id) => {
    onSelectCategory(id)
    const el = document.getElementById('catalog')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section-pad">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="eyebrow">Curated Wardrobes</div>
            <h2 className="section-title">Shop by Occasion</h2>
          </div>
          <p className="section-desc">
            From sunlit weekend mornings to boardroom presentations and candlelit evenings, discover timeless silhouettes crafted to move with you.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="category-card"
              onClick={() => handleSelect(cat.id)}
            >
              <img src={cat.image} alt={cat.title} />
              <div className="category-card-overlay">
                <span className="category-tag">{cat.tag}</span>
                <h3 className="category-name">{cat.title}</h3>
                <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 14 }}>
                  {cat.subtitle}
                </p>
                <span className="category-cta">
                  Discover Edit <ArrowUpRight size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
