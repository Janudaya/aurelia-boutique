import { useState } from 'react'
import { X, CheckCircle2, Lock, CreditCard, Banknote, ShieldCheck } from 'lucide-react'
import { formatPrice } from '../data/products'

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }
  return digits
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  currency,
  promoCode,
  onOrderComplete,
}) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Colombo',
    delivery: 'express',
    payment: 'online',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    deliveryNote: '',
  })
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  if (!isOpen) return null

  const subtotalUSD = items.reduce((sum, item) => sum + item.priceUSD * item.qty, 0)
  const discountUSD = promoCode === 'AURELIA10' ? Math.round(subtotalUSD * 0.1) : 0
  const shippingUSD = subtotalUSD >= 180 ? 0 : form.delivery === 'express' ? 12 : 6
  const totalUSD = Math.max(0, subtotalUSD - discountUSD + shippingUSD)

  const handleSubmit = (e) => {
    e.preventDefault()
    const generatedId = `AUR-${Math.floor(100000 + Math.random() * 900000)}`
    setConfirmedOrder({
      id: generatedId,
      fullName: form.fullName,
      email: form.email,
      payment: form.payment,
      last4: form.cardNumber.replace(/\s/g, '').slice(-4),
      totalUSD,
    })
    onOrderComplete()
  }

  const handleClose = () => {
    setConfirmedOrder(null)
    onClose()
  }

  return (
    <div className="backdrop center" onClick={handleClose} role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">
            {confirmedOrder ? 'Order Confirmed' : 'Boutique Checkout'}
          </h2>
          <button className="icon-btn" onClick={handleClose} aria-label="Close checkout">
            <X size={20} />
          </button>
        </div>

        {confirmedOrder ? (
          <div style={{ padding: '48px 32px', textAlign: 'center', maxWidth: 540, margin: '0 auto' }}>
            <CheckCircle2 size={54} color="#2d6a4f" style={{ margin: '0 auto 16px' }} />
            <div style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-bronze)', fontWeight: 600 }}>
              Order {confirmedOrder.id}
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, margin: '8px 0 12px' }}>
              Thank You, {confirmedOrder.fullName || 'Valued Guest'}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 20 }}>
              We have received your order and sent a confirmation to <strong>{confirmedOrder.email || 'your email'}</strong>. Your garments are being carefully steamed and wrapped in our signature linen dust bags.
            </p>

            <div
              style={{
                background: 'var(--bg-linen)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 18px',
                marginBottom: 26,
                fontSize: 13,
                display: 'grid',
                gap: 6,
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Payment Method</span>
                <strong>
                  {confirmedOrder.payment === 'online'
                    ? `Online Card Payment${confirmedOrder.last4 ? ` (•••• ${confirmedOrder.last4})` : ''}`
                    : 'Cash on Delivery (COD)'}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {confirmedOrder.payment === 'online' ? 'Amount Paid' : 'Payable on Delivery'}
                </span>
                <strong>{formatPrice(confirmedOrder.totalUSD, currency)}</strong>
              </div>
            </div>

            <button className="btn-primary" onClick={handleClose}>
              Return to Boutique
            </button>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field full">
                <label>Full Name</label>
                <input
                  required
                  placeholder="Nethmi Perera"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="nethmi@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+94 77 123 4567"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="form-field full">
                <label>Street Address</label>
                <input
                  required
                  placeholder="42 Ward Place, Cinnamon Gardens"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>City</label>
                <input
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Delivery Method</label>
                <select
                  value={form.delivery}
                  onChange={(e) => setForm({ ...form, delivery: e.target.value })}
                >
                  <option value="express">Express Courier (1–2 Days)</option>
                  <option value="standard">Standard Delivery (3–5 Days)</option>
                </select>
              </div>

              <div className="form-field full">
                <label>Payment Method</label>
                <div className="payment-options" role="radiogroup" aria-label="Payment method">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.payment === 'online'}
                    className={`payment-card ${form.payment === 'online' ? 'active' : ''}`}
                    onClick={() => setForm({ ...form, payment: 'online' })}
                  >
                    <CreditCard size={18} style={{ color: 'var(--accent-bronze)', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>Online Payment</div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                        Visa, Mastercard, Amex
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.payment === 'cod'}
                    className={`payment-card ${form.payment === 'cod' ? 'active' : ''}`}
                    onClick={() => setForm({ ...form, payment: 'cod' })}
                  >
                    <Banknote size={18} style={{ color: 'var(--accent-bronze)', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>Cash on Delivery</div>
                      <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                        Pay upon parcel arrival
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {form.payment === 'online' ? (
                <div className="form-field full">
                  <div className="payment-panel">
                    <div className="form-field full">
                      <label>Name on Card</label>
                      <input
                        required
                        placeholder="Nethmi Perera"
                        value={form.cardName}
                        onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                      />
                    </div>
                    <div className="form-field full">
                      <label>Card Number</label>
                      <input
                        required
                        inputMode="numeric"
                        placeholder="4532 •••• •••• 8910"
                        minLength={19}
                        maxLength={19}
                        value={form.cardNumber}
                        onChange={(e) =>
                          setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })
                        }
                      />
                    </div>
                    <div className="form-field">
                      <label>Expiry (MM/YY)</label>
                      <input
                        required
                        inputMode="numeric"
                        placeholder="08/28"
                        minLength={5}
                        maxLength={5}
                        value={form.cardExpiry}
                        onChange={(e) =>
                          setForm({ ...form, cardExpiry: formatExpiry(e.target.value) })
                        }
                      />
                    </div>
                    <div className="form-field">
                      <label>CVC</label>
                      <input
                        required
                        inputMode="numeric"
                        type="password"
                        placeholder="•••"
                        minLength={3}
                        maxLength={4}
                        value={form.cardCvc}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4),
                          })
                        }
                      />
                    </div>
                    <div
                      className="form-field full"
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <ShieldCheck size={15} color="#2d6a4f" />
                      <span>256-bit SSL encrypted checkout (demo payment form)</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-field full">
                  <div className="cod-notice">
                    <div>
                      <strong>Cash on Delivery Selected</strong> — Pay{' '}
                      <strong>{formatPrice(totalUSD, currency)}</strong> directly to our courier when your parcel arrives.
                    </div>
                    <div>
                      Our team will call <strong>{form.phone || 'your phone'}</strong> to confirm your delivery window before dispatch.
                    </div>
                    <div className="form-field" style={{ marginTop: 4 }}>
                      <label>Delivery Note (Optional)</label>
                      <input
                        placeholder="E.g. Call upon arrival at the gate"
                        value={form.deliveryNote}
                        onChange={(e) => setForm({ ...form, deliveryNote: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ background: 'var(--bg-white)', padding: 22, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', height: 'fit-content' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 14 }}>
                Order Summary
              </h3>

              <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}
                  >
                    <span>
                      {item.name} ({item.size}) × {item.qty}
                    </span>
                    <strong>{formatPrice(item.priceUSD * item.qty, currency)}</strong>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12, display: 'grid', gap: 8, fontSize: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotalUSD, currency)}</span>
                </div>
                {discountUSD > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-bronze-dark)' }}>
                    <span>Promo ({promoCode})</span>
                    <span>−{formatPrice(discountUSD, currency)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Shipping</span>
                  <span>{shippingUSD === 0 ? 'Complimentary' : formatPrice(shippingUSD, currency)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 700, paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                  <span>Total</span>
                  <span>{formatPrice(totalUSD, currency)}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 18 }}>
                <Lock size={14} />{' '}
                {form.payment === 'online'
                  ? `Pay ${formatPrice(totalUSD, currency)} & Order`
                  : 'Confirm COD Order'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
