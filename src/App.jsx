import { useState, useMemo, useEffect } from 'react'
import { Check } from 'lucide-react'
import { PRODUCTS } from './data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryStrip from './components/CategoryStrip'
import CatalogSection from './components/CatalogSection'
import LookbookSection from './components/LookbookSection'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import WishlistDrawer from './components/WishlistDrawer'
import CheckoutModal from './components/CheckoutModal'
import Footer from './components/Footer'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedSize, setSelectedSize] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [currency, setCurrency] = useState('USD')

  const [cart, setCart] = useState([])
  const [wishlistIds, setWishlistIds] = useState([])
  const [promoCode, setPromoCode] = useState('')

  const [detailProduct, setDetailProduct] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory
      const matchSize = selectedSize === 'all' || p.sizes.includes(selectedSize)
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query)
      return matchCat && matchSize && matchSearch
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceUSD - b.priceUSD)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceUSD - a.priceUSD)
    }
    return list
  }, [activeCategory, selectedSize, sortBy, searchQuery])

  const handleAddToCart = (product, size, color) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === size && item.color === color
      )
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          priceUSD: product.priceUSD,
          image: product.image,
          size,
          color,
          qty: 1,
        },
      ]
    })
    setToast(`Added ${product.name} (${size}) to bag`)
  }

  const handleUpdateQty = (id, size, color, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(id, size, color)
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size && item.color === color
          ? { ...item, qty: nextQty }
          : item
      )
    )
  }

  const handleRemoveItem = (id, size, color) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size && item.color === color))
    )
  }

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId)
      setToast(exists ? 'Removed from saved pieces' : 'Saved to wishlist')
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    })
  }

  const scrollToCatalog = (category = 'all') => {
    setActiveCategory(category)
    const el = document.getElementById('catalog')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id))
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <>
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currency={currency}
        onToggleCurrency={() => setCurrency((c) => (c === 'USD' ? 'LKR' : 'USD'))}
      />

      <main>
        <Hero
          onExploreCollection={() => scrollToCatalog('all')}
          onSelectCategory={(cat) => scrollToCatalog(cat)}
        />

        <CategoryStrip onSelectCategory={setActiveCategory} />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onClearFilters={() => {
            setActiveCategory('all')
            setSelectedSize('all')
            setSearchQuery('')
            setSortBy('featured')
          }}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickAdd={handleAddToCart}
          onOpenDetail={setDetailProduct}
        />

        <LookbookSection
          onShopLook={() => scrollToCatalog('all')}
          onSubscribe={() => setToast('Welcome to Aurelia Atelier Private List')}
        />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <ProductModal
        product={detailProduct}
        currency={currency}
        isWishlisted={detailProduct ? wishlistIds.includes(detailProduct.id) : false}
        onClose={() => setDetailProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        currency={currency}
        promoCode={promoCode}
        onApplyPromo={(code) => {
          setPromoCode(code)
          setToast(`Promo ${code} applied — 10% off`)
        }}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistProducts}
        currency={currency}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleAddToCart(product, 'M', product.colors[0].name)
          setWishlistOpen(false)
          setCartOpen(true)
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        currency={currency}
        promoCode={promoCode}
        onOrderComplete={() => {
          setCart([])
          setPromoCode('')
        }}
      />

      {toast && (
        <div className="toast" role="status">
          <Check size={15} color="#c6a57b" />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
