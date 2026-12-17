export default function ProductTag({ text }) {
  if (!text) return null
  const offer = /%\s*off\b|\b(offer|sale|deal|saving)\b/i.test(text)
  return <span className={offer ? 'product-tag offer-tag' : 'product-tag'}>{text}</span>
}
