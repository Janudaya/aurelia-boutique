import { useState, useEffect } from 'react'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'all', label: 'All Collection' },
  { id: 'casual', label: 'Casual' },
  { id: 'office', label: 'Office & Formal' },
  { id: 'evening', label: 'Evening' },
]

export default function Navbar({
  activeCategory,
  onSelectCategory,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  currency,
  onToggleCurrency,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleCategoryClick = (categoryId) => {
    onSelectCategory(categoryId)
    setMobileOpen(false)
    const el = document.getElementById('catalog')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <div className="announcement-bar">
        Complimentary Delivery Over <span>$180</span> · Use Code <span>AURELIA10</span> for 10% Off Your First Order
      </div>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <button
            className="icon-btn mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <a href="#top" className="brand-logo" aria-label="Aurelia Atelier Home">
            <span className="brand-name">AURELIA</span>
            <span className="brand-sub">ATELIER</span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activeCategory === item.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a href="#lookbook" className="nav-link" style={{ textDecoration: 'none' }}>
              Atelier Story
            </a>
          </nav>

          <div className="nav-actions">
            <button
              className="currency-pill"
              onClick={onToggleCurrency}
              title="Switch currency between USD and LKR"
            >
              {currency === 'USD' ? 'USD $' : 'LKR Rs.'}
            </button>

            <button
              className="icon-btn"
              aria-label="Search collection"
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <Search size={19} />
            </button>

            <button
              className="icon-btn"
              aria-label="Open wishlist"
              onClick={onOpenWishlist}
            >
              <Heart size={19} />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </button>

            <button
              className="icon-btn"
              aria-label="Open shopping bag"
              onClick={onOpenCart}
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-bar-panel">
            <div className="container">
              <div className="search-input-wrap">
                <Search size={16} color="#685f57" />
                <input
                  type="text"
                  placeholder="Search linen dresses, tailored blazers, silk gowns..."
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value)
                    const el = document.getElementById('catalog')
                    if (el && e.target.value.length === 1) {
                      el.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    style={{ fontSize: 12, color: '#685f57' }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeCategory === item.id ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleCategoryClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            href="#lookbook"
            className="nav-link"
            style={{ textDecoration: 'none' }}
            onClick={() => setMobileOpen(false)}
          >
            Atelier Story
          </a>
        </div>
      </header>
    </>
  )
}
