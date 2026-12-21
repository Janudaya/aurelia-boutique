import ProductCard from './ProductCard'

const FILTER_TABS = [
  { id: 'all', label: 'All Pieces' },
  { id: 'casual', label: 'Casual & Everyday' },
  { id: 'office', label: 'Office & Formal' },
  { id: 'evening', label: 'Party & Evening' },
]

export default function CatalogSection({
  products,
  activeCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  sortBy,
  onSortChange,
  searchQuery,
  onClearFilters,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetail,
}) {
  return (
    <section id="catalog" className="section-pad catalog-section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: 24 }}>
          <div>
            <div className="eyebrow">The Collection</div>
            <h2 className="section-title">Signature Silhouettes</h2>
          </div>
          <p className="section-desc">
            Hover any garment for instant size selection, or open details to explore fabric notes and fit guidance.
          </p>
        </div>

        <div className="filter-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter by category">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeCategory === tab.id}
                className={`filter-pill ${activeCategory === tab.id ? 'active' : ''}`}
                onClick={() => onSelectCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="filter-right">
            <select
              className="select-control"
              aria-label="Filter by size"
              value={selectedSize}
              onChange={(e) => onSelectSize(e.target.value)}
            >
              <option value="all">Size: All</option>
              <option value="XS">Size: XS</option>
              <option value="S">Size: S</option>
              <option value="M">Size: M</option>
              <option value="L">Size: L</option>
              <option value="XL">Size: XL</option>
            </select>

            <select
              className="select-control"
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {searchQuery && (
          <div style={{ marginBottom: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Showing results for <strong>“{searchQuery}”</strong> ({products.length} found)
          </div>
        )}

        {products.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '64px 20px',
              background: 'var(--bg-ivory)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, marginBottom: 8 }}>
              No matching garments found
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              Try adjusting your category, size filter, or search terms.
            </p>
            <button className="btn-primary" onClick={onClearFilters}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickAdd={onQuickAdd}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
