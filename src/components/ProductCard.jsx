import { Heart } from 'lucide-react'
import { formatPrice } from '../data/products'

export default function ProductCard({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetail,
}) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => onOpenDetail(product)}
          loading="lazy"
        />

        <div className="product-badges">
          {product.badge && (
            <span
              className={`product-badge ${
                product.badge === 'Limited Edit' ? 'accent' : ''
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <button
          className={`wishlist-float ${isWishlisted ? 'active' : ''}`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="quick-add-bar">
          <div className="quick-add-label">Quick Add Size</div>
          <div className="size-row">
            {product.sizes.map((size) => (
              <button
                key={size}
                className="size-chip"
                onClick={() => onQuickAdd(product, size, product.colors[0].name)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-info">
        <div className="product-meta-row">
          <span>{product.categoryLabel}</span>
          <span>{product.sizes.join(' · ')}</span>
        </div>

        <h3 className="product-title" onClick={() => onOpenDetail(product)}>
          {product.name}
        </h3>

        <div className="product-bottom">
          <span className="product-price">{formatPrice(product.priceUSD, currency)}</span>
          <div className="swatch-list" aria-label="Available colors">
            {product.colors.map((color) => (
              <span
                key={color.name}
                className="swatch-dot"
                title={color.name}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
