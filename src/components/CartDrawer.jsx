import { useState } from 'react'
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { formatPrice } from '../data/products'

const FREE_SHIPPING_USD = 180

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  currency,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) {
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')

  if (!isOpen) return null

  const subtotalUSD = items.reduce((sum, item) => sum + item.priceUSD * item.qty, 0)
  const discountUSD = promoCode === 'AURELIA10' ? Math.round(subtotalUSD * 0.1) : 0
  const totalUSD = Math.max(0, subtotalUSD - discountUSD)
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_USD - subtotalUSD)
  const progressPct = Math.min(100, (subtotalUSD / FREE_SHIPPING_USD) * 100)

  const handlePromoSubmit = (e) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    if (clean === 'AURELIA10') {
      onApplyPromo('AURELIA10')
      setPromoError('')
    } else {
      setPromoError('Try code AURELIA10 for 10% off.')
    }
  }

  return (
    <div className="backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">Shopping Bag ({items.reduce((s, i) => s + i.qty, 0)})</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="shipping-meter">
            {remainingForFreeShipping === 0 ? (
              <span>You’ve unlocked <strong>complimentary express shipping</strong>!</span>
            ) : (
              <span>
                Add <strong>{formatPrice(remainingForFreeShipping, currency)}</strong> more for complimentary express shipping.
              </span>
            )}
            <div className="meter-track">
              <div className="meter-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', margin: 'auto 0', padding: '40px 16px' }}>
              <ShoppingBag size={36} style={{ margin: '0 auto 12px', color: 'var(--text-muted)' }} />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, marginBottom: 6 }}>
                Your bag is empty
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
                Explore our linen, tailored suiting, and silk evening collections.
              </p>
              <button className="btn-primary" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 500, lineHeight: 1.2 }}>
                        {item.name}
                      </h4>
                      <button
                        aria-label="Remove item"
                        onClick={() => onRemoveItem(item.id, item.size, item.color)}
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                      Size: {item.size} · {item.color}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                    <div className="qty-control">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQty(item.id, item.size, item.color, item.qty - 1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQty(item.id, item.size, item.color, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>
                      {formatPrice(item.priceUSD * item.qty, currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <form onSubmit={handlePromoSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Promo code (e.g. AURELIA10)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 6,
                  border: '1px solid var(--border-strong)',
                  fontSize: 13,
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '0 14px',
                  borderRadius: 6,
                  border: '1px solid var(--text-primary)',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                Apply
              </button>
            </form>
            {promoError && (
              <div style={{ fontSize: 12, color: '#b93838', marginBottom: 8 }}>{promoError}</div>
            )}
            {promoCode && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--accent-bronze-dark)', marginBottom: 6 }}>
                <span>Promo ({promoCode} · 10% off)</span>
                <span>−{formatPrice(discountUSD, currency)}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Estimated Total</span>
              <span style={{ fontSize: 19, fontWeight: 700 }}>{formatPrice(totalUSD, currency)}</span>
            </div>

            <button
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={onCheckout}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
