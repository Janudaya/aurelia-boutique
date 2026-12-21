export const PRODUCTS = [
  {
    id: 'serena-linen-wrap',
    name: 'Serena Linen Wrap Midi Dress',
    category: 'casual',
    categoryLabel: 'Casual & Resort',
    priceUSD: 145,
    badge: 'Bestseller',
    image: './images/casual-linen-dress.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Oatmeal', hex: '#D8CCBE' },
      { name: 'Ivory', hex: '#F3EFE6' },
      { name: 'Terracotta', hex: '#B47B63' },
    ],
    fabric: '100% European Flax Linen',
    care: 'Gentle cold machine wash, line dry in shade.',
    description:
      'Cut from breathable European flax linen with softly sculpted puff sleeves, an adjustable waist tie, and an effortless A-line drape designed for sunlit days.',
  },
  {
    id: 'camille-ivory-suit',
    name: 'Camille Double-Breasted Suit',
    category: 'office',
    categoryLabel: 'Office & Formal',
    priceUSD: 265,
    badge: 'New Arrival',
    image: './images/office-ivory-suit.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Warm Cream', hex: '#EFE9DE' },
      { name: 'Espresso', hex: '#3D312A' },
    ],
    fabric: 'Virgin Wool & Silk Twill Blend',
    care: 'Specialist dry clean only.',
    description:
      'Architectural tailoring meets fluid movement. Features horn-effect buttons, structured shoulders, and high-waisted straight-leg trousers with pressed creases.',
  },
  {
    id: 'noelle-emerald-gown',
    name: 'Noelle Bias-Cut Satin Gown',
    category: 'evening',
    categoryLabel: 'Party & Evening',
    priceUSD: 320,
    badge: 'Limited Edit',
    image: './images/evening-emerald-gown.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Deep Emerald', hex: '#1B4332' },
      { name: 'Midnight', hex: '#1C1917' },
      { name: 'Champagne', hex: '#D4B895' },
    ],
    fabric: '100% 22-Momme Mulberry Silk Satin',
    care: 'Dry clean or delicate hand wash with silk detergent.',
    description:
      'Fluid bias-cut evening gown with a softly draped cowl neckline and luminous finish that skims the silhouette with understated drama.',
  },
  {
    id: 'riviera-cotton-set',
    name: 'Riviera Poplin Shirt & Trouser Set',
    category: 'casual',
    categoryLabel: 'Casual & Resort',
    priceUSD: 175,
    badge: 'Atelier Essential',
    image: './images/casual-linen-set.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Crisp White / Sand', hex: '#EAE3D5' },
      { name: 'Warm Ivory', hex: '#F6F2EA' },
    ],
    fabric: 'Organic Cotton Poplin & Washed Linen',
    care: 'Cold wash gentle cycle, warm steam iron.',
    description:
      'A refined two-piece pairing featuring a relaxed organic cotton button-down tucked into high-waisted wide-leg sand linen trousers.',
  },
  {
    id: 'celeste-silk-blouse',
    name: 'Celeste Silk Tie-Neck Ensemble',
    category: 'office',
    categoryLabel: 'Office & Formal',
    priceUSD: 210,
    badge: 'Editor’s Pick',
    image: './images/office-silk-blouse.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne / Espresso', hex: '#C7A987' },
      { name: 'Pearl Ivory', hex: '#F2ECE1' },
    ],
    fabric: '100% Silk Charmeuse & Gabardine',
    care: 'Dry clean recommended.',
    description:
      'Lustrous champagne silk charmeuse blouse with an elongated pussy-bow tie collar, styled seamlessly with tailored espresso pleated trousers.',
  },
  {
    id: 'sienna-knit-cardigan',
    name: 'Sienna Ribbed Cashmere Cardigan',
    category: 'casual',
    categoryLabel: 'Casual & Resort',
    priceUSD: 158,
    badge: 'Soft Knit',
    image: './images/casual-knit-cardigan.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Terracotta Rose', hex: '#B97867' },
      { name: 'Warm Oat', hex: '#D8CEC0' },
      { name: 'Charcoal', hex: '#383431' },
    ],
    fabric: '70% Merino Wool, 30% Cashmere',
    care: 'Hand wash cold, dry flat.',
    description:
      'Fine-ribbed cropped cardigan spun from a featherlight merino and cashmere blend, crafted for effortless transitional layering.',
  },
]

export const formatPrice = (usdAmount, currency) => {
  if (currency === 'LKR') {
    const lkr = Math.round(usdAmount * 300)
    return `Rs. ${lkr.toLocaleString('en-US')}`
  }
  return `$${usdAmount.toLocaleString('en-US')}`
}
