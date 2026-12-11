//src/components/common/Brand.jsx
import { Link } from 'react-router-dom'

function Brand({ inverse = false }) {
  return <Link className={`brand ${inverse ? 'brand-inverse' : ''}`} to="/" aria-label="Royal African Pharma home">
    <span className="brand-mark"><span className="brand-cross">+</span><span className="brand-leaf">✦</span></span>
    <span className="brand-copy"><strong>ROYAL AFRICAN</strong><b>PHARMA LIMITED</b><small>HEALTHIER AFRICA, BRIGHTER TOMORROW</small></span>
  </Link>
}

export default Brand
