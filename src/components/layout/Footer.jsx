import Brand from "../common/Brand";
import Icon from "../common/Icon";
import { Link } from "react-router-dom";

// Apne asli social links yahan daal do
const FACEBOOK_URL = "https://www.facebook.com/yourpage";
const INSTAGRAM_URL = "https://www.instagram.com/yourpage";
const LINKEDIN_URL = "https://www.linkedin.com/company/yourpage";
const YOUTUBE_URL = "https://www.youtube.com/@yourpage";

const socialLinks = [
  {
    name: "Facebook",
    url: FACEBOOK_URL,
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    name: "Instagram",
    url: INSTAGRAM_URL,
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    url: LINKEDIN_URL,
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: "YouTube",
    url: YOUTUBE_URL,
    icon: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
];

const badges = [
  {
    icon: "shield",
    title: "Quality & care",
    text: "Thoughtful care, every step",
    to: "/resources",
  },
  {
    icon: "file",
    title: "Prescription support",
    text: "Guidance for your prescriptions",
    to: "/prescriptions",
  },
  {
    icon: "building",
    title: "Wholesale & B2B",
    text: "Supply for businesses",
    to: "/services/wholesale",
  },
  {
    icon: "support",
    title: "Here to help",
    text: "Answers to common questions",
    to: "/#insights",
  },
];

function Footer({ onBrowse }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <span className="footer-cta-eyebrow">
              YOUR WELLBEING, OUR PRIORITY
            </span>
            <h3>Care that goes further, for healthier days.</h3>
            <p>
              Explore trusted healthcare essentials or get guidance on your
              prescription.
            </p>
          </div>
          <div className="footer-cta-actions">
            <Link
              className="button button-lime"
              to="/catalogue"
              onClick={onBrowse}
            >
              Shop products <Icon name="arrow" size={16} />
            </Link>
            <Link className="button button-outline" to="/prescriptions">
              Prescription support
            </Link>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-about">
            <Brand inverse />
            <p>
              Working towards a healthier Africa and a brighter tomorrow, one
              community at a time.
            </p>
            <div className="footer-tagline">
              <span>CARE</span>
              <span>QUALITY</span>
              <span>COMMUNITY</span>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <Link className="footer-link" to="/categories" onClick={onBrowse}>
              Shop categories
            </Link>
            <Link className="footer-link" to="/catalogue" onClick={onBrowse}>
              Our products
            </Link>
            <Link className="footer-link" to="/resources">
              Health resources
            </Link>
            <Link className="footer-link" to="/prescriptions">
              Prescription support
            </Link>
          </div>
          <div>
            <h4>For business</h4>
            <Link className="footer-link" to="/services/wholesale">
              Wholesale & B2B
            </Link>
            <Link className="footer-link" to="/services/regulatory">
              Regulatory consultancy
            </Link>
            <Link className="footer-link" to="/#insights">
              Frequently asked questions
            </Link>
          </div>
          <div className="footer-social-col">
            <h4>Follow us</h4>
            <div className="footer-social">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-badges">
          {badges.map((item) => (
            <Link key={item.title} className="footer-badge" to={item.to}>
              <span className="footer-badge-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>{item.text}</small>
              </span>
            </Link>
          ))}
        </div>

        <Link to="/contact">Contact us &amp; newsletter</Link><div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Royal African Pharma Limited. All
            rights reserved.
          </span>
          <span>
            Healthcare information is not a substitute for professional medical
            advice.
          </span>
          <button
            type="button"
            className="footer-top"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span
              style={{ display: "inline-flex", transform: "rotate(-90deg)" }}
            >
              <Icon name="arrow" size={17} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
