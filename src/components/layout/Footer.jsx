import Brand from '../common/Brand'
import Icon from '../common/Icon'
import { Link } from 'react-router-dom'

function Footer({ onBrowse }) {
  return <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-about"><Brand inverse /><p>Working towards a healthier Africa and a brighter tomorrow, one community at a time.</p><div className="footer-tagline">CARE. QUALITY. COMMUNITY.</div></div><div><h4>Explore</h4><Link to="/categories" onClick={onBrowse}>Shop categories</Link><Link to="/catalogue" onClick={onBrowse}>Our products</Link><Link to="/resources">Health resources</Link><Link to="/prescriptions">Prescription support</Link></div><div><h4>For business</h4><Link to="/services/wholesale">Wholesale & B2B</Link><Link to="/services/regulatory">Regulatory consultancy</Link><Link to="/#insights">Frequently asked questions</Link></div><div className="footer-contact"><h4>Here for healthier days</h4><p>Supporting healthcare needs across Nigeria.</p><Link className="footer-contact-link" to="/#insights">Find answers <Icon name="arrow" size={16} /></Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Royal African Pharma Limited. All rights reserved.</span><span>Healthcare information is not a substitute for professional medical advice.</span></div></div></footer>
}

export default Footer
