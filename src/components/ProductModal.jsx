import { useState, useEffect } from 'react'
import { X, Heart, Check, Ruler } from 'lucide-react'
import { formatPrice } from '../data/products'

export default function ProductModal({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) {
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState('')
  const [showSizeGuide, setShowSizeGuide] = useState(false)

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0])
      setSelectedColor(product.colors[0].name)
      setShowSizeGuide(false)
    }
  }, [product])

  if (!product) return null

  return (
    <div className="backdrop center" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="icon-btn"
          onClick={onClose}
          aria-label="Close product details"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 5,
            background: 'rgba(255,255,255,0.9)',
          }}
        >
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <img
            src={product.image}
            alt={product.name}
            className="product-modal-img"
          />

          <div className="product-modal-body">
            <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-bronze)', fontWeight: 600 }}>
              {product.categoryLabel}
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 500, lineHeight: 1.1 }}>
              {product.name}
            </h2>

            <div style={{ fontSize: 20, fontWeight: 600 }}>
              {formatPrice(product.priceUSD, currency)}
            </div>

            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {product.description}
            </p>

            {/* Color Selector */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Color: <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>{selectedColor}</span>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '999px',
                      backgroundColor: color.hex,
                      border:
                        selectedColor === color.name
                          ? '2px solid var(--bg-espresso)'
                          : '1px solid rgba(28,25,23,0.2)',
                      outline: selectedColor === color.name ? '2px solid #fff' : 'none',
                      outlineOffset: -4,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Select Size
                </span>
                <button
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--accent-bronze-dark)', textDecoration: 'underline' }}
                >
                  <Ruler size={13} /> Size Guide
                </button>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn-lg ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {showSizeGuide && (
              <div style={{ background: 'var(--bg-linen)', padding: 12, borderRadius: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
                <strong>Atelier Fit Notes:</strong> True to size. XS (UK 6), S (UK 8), M (UK 10), L (UK 12), XL (UK 14).
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14, fontSize: 13, color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
              <div><Check size={14} style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--accent-bronze)' }} /> <strong>Fabric:</strong> {product.fabric}</div>
              <div><Check size={14} style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--accent-bronze)' }} /> <strong>Care:</strong> {product.care}</div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 'auto', paddingTop: 8 }}>
              <button
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor)
                  onClose()
                }}
              >
                Add to Bag
              </button>
              <button
                className="btn-secondary"
                style={{ padding: '14px 18px' }}
                aria-label="Toggle wishlist"
                onClick={() => onToggleWishlist(product.id)}
              >
                <Heart
                  size={18}
                  fill={isWishlisted ? '#b93838' : 'none'}
                  color={isWishlisted ? '#b93838' : 'currentColor'}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
