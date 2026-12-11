//src/data/catalogue.js
export const categories = [
  { name: 'Medicines', detail: 'Generic & ethical', icon: 'pill', color: 'mint' },
  { name: 'Medical Equipment', detail: 'Dental & medical', icon: 'equipment', color: 'blue' },
  { name: 'Personal Hygiene', detail: 'Everyday essentials', icon: 'hygiene', color: 'peach' },
  { name: 'Skincare', detail: 'Cosmetics & care', icon: 'skincare', color: 'rose' },
  { name: 'Herbal Supplements', detail: 'Ayurvedic & herbal', icon: 'leaf', color: 'sage' },
]

export const products = [
  {
    id: 1,
    name: 'Daily Wellness Vitamins',
    brand: 'WELLNESS ESSENTIALS',
    size: '60 capsules',
    category: 'Herbal Supplements',
    kind: 'bottle',
    action: 'cart',
    label: 'EVERYDAY WELLNESS',
    image: 'https://i.pinimg.com/1200x/9a/37/9d/9a379d65dd101283e85c0c5d82cec37f.jpg',
    discount: 35,
    rating: 4.5,
    price: 780,
    originalPrice: 1200,
  },
  {
    id: 2,
    name: 'Digital Blood Pressure Monitor',
    brand: 'MEDICAL ESSENTIALS',
    size: '1 monitor',
    category: 'Medical Equipment',
    kind: 'monitor',
    action: 'quote',
    label: 'MEDICAL EQUIPMENT',
    image: 'https://i.pinimg.com/736x/79/94/34/79943420dd08a8a94c012f00991bd55e.jpg',
    discount: 40,
    rating: 4.6,
    price: 1799,
    originalPrice: 2999,
  },
  {
    id: 3,
    name: 'Gentle Antiseptic Solution',
    brand: 'PERSONAL CARE',
    size: '250 ml bottle',
    category: 'Personal Hygiene',
    kind: 'solution',
    action: 'cart',
    label: 'PERSONAL CARE',
    image: 'https://i.pinimg.com/736x/bb/29/ba/bb29ba313677ad0a22cfb50a61121912.jpg',
    discount: 25,
    rating: 4.4,
    price: 225,
    originalPrice: 299,
  },
  {
    id: 4,
    name: 'Prescription Medicine',
    brand: 'PHARMACY CARE',
    size: 'Availability on request',
    category: 'Medicines',
    kind: 'medicine',
    action: 'prescription',
    label: 'PHARMACY CARE',
    image: 'https://cdn11.bigcommerce.com/s-rhxcib2stm/images/stencil/2560w/products/21984/21830/Pharma%2520Generic%2520Placeholder%2520-%2520Tablet__05678.1789350713.jpg?c=1',
    discount: 15,
    rating: 4.7,
    price: 425,
    originalPrice: 499,
  },
]

// NOTE: filters hamesha products ke NEECHE rakho (brand products se bante hain)
export const filters = {
  price: [
    { id: 'under-500', label: 'Under ₹500', min: 0, max: 499 },
    { id: '500-1000', label: '₹500 – ₹1,000', min: 500, max: 1000 },
    { id: '1000-2000', label: '₹1,000 – ₹2,000', min: 1000, max: 2000 },
    { id: 'above-2000', label: '₹2,000 & above', min: 2000, max: Infinity },
  ],
  discount: [
    { id: 'd10', label: '10% & above', min: 10 },
    { id: 'd20', label: '20% & above', min: 20 },
    { id: 'd30', label: '30% & above', min: 30 },
    { id: 'd40', label: '40% & above', min: 40 },
  ],
  rating: [
    { id: 'r45', label: '4.5 & above', min: 4.5 },
    { id: 'r40', label: '4.0 & above', min: 4 },
    { id: 'r35', label: '3.5 & above', min: 3.5 },
  ],
  action: [
    { id: 'cart', label: 'Buy online' },
    { id: 'quote', label: 'Wholesale / B2B' },
    { id: 'prescription', label: 'Prescription required' },
  ],
  brand: [...new Set(products.map((product) => product.brand))]
    .sort()
    .map((brand) => ({ id: brand, label: brand })),
}

export const sortOptions = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Highest discount' },
  { id: 'rating', label: 'Top rated' },
]