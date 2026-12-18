// src/components/common/Brand.jsx
import { Link } from 'react-router-dom'
import logo from '../../assets/logo/royal pharma logo-02.png'

function Brand({ inverse = false }) {
  return (
    <Link
      className={`brand ${inverse ? 'brand-inverse' : ''}`}
      to="/"
      aria-label="Royal African Pharma home"
    >
      <img
        className="brand-logo"
        src={logo}
        alt="Royal African Pharma - Healthier Africa, Brighter Tomorrow"
        width="168"
        height="64"
      />
    </Link>
  )
}

export default Brand