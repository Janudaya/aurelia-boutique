import { X, Heart, ShoppingBag } from 'lucide-react'
import { formatPrice } from '../data/products'

export default function WishlistDrawer({
  isOpen,
  onClose,
  products,
  currency,
  onRemoveWishlist,
  onMoveToCart,
}) {
  if (!isOpen) return null

  return (
    <div className="backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Wishlist">
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Saved Pieces ({products.length})</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close wishlist">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', padding: '40px 16px' }}>
              <Heart size={36} style={{ margin: '0 auto 12px', color: 'var(--text-muted)' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, marginBottom: 6 }}>
                No saved garments yet
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                Tap the heart icon on any piece to curate your personal wishlist.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div className="cart-item" key={product.id}>
                <img src={product.image} alt={product.name} className="cart-item-img" />
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 500 }}>
                        {product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveWishlist(product.id)}
                        style={{ fontSize: 12, color: 'var(--text-muted)' }}
                      >
                        Remove
                      </button>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>
                      {formatPrice(product.priceUSD, currency)}
                    </div>
                  </div>
                  <button
                    className="btn-secondary"
                    style={{ padding: '8px 14px', fontSize: 11, marginTop: 10, width: 'fit-content' }}
                    onClick={() => onMoveToCart(product)}
                  >
                    <ShoppingBag size={13} /> Add Size M to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  )
}
