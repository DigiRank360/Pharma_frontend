import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'

const resources = [
  {
    id: 'medicine-safety',
    icon: 'pill',
    number: '01',
    title: 'Using medicines safely',
    intro: 'A conversation with your pharmacist is a good place to start.',
    paragraphs: [
      'Follow the instructions provided by your healthcare professional and read the medicine label carefully. Ask a pharmacist if anything is unclear, including how to take or store a medicine.',
      'Tell your healthcare professional about medicines and supplements you already use, as well as any allergies. Do not share prescription medicines with someone else.',
    ],
  },
  {
    id: 'prescriptions',
    icon: 'file',
    number: '02',
    title: 'Understanding prescriptions',
    intro: 'Your prescription helps your care team understand what has been recommended for you.',
    paragraphs: [
      'Keep a valid prescription and speak with a qualified pharmacist about any questions you have. They can help explain the instructions and when to seek further advice.',
      'Our online prescription upload is not yet available. Please do not send sensitive medical information through this preview.',
    ],
  },
  {
    id: 'everyday-care',
    icon: 'heart',
    number: '03',
    title: 'Making informed care choices',
    intro: 'Choosing the right healthcare products starts with reliable information.',
    paragraphs: [
      'Check product information and ask a qualified professional when choosing a medicine, supplement or medical device. Individual needs can differ, and product details should be verified before purchase.',
      'The catalogue on this website currently contains illustrative examples only. Product availability, pricing and regulatory information have not yet been connected.',
    ],
  },
]

function ResourcesPage() {
  return <main className="inner-page">
    <section className="service-hero resources-hero"><div className="container">
      <div className="breadcrumbs service-breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Health resources</strong></div>
      <div className="service-hero-layout">
        <div>
          <div className="eyebrow light-eyebrow"><span /> KNOWLEDGE IS CARE</div>
          <h1>A little knowledge goes a long way.</h1>
          <p>Helpful starting points for informed conversations about your health and wellbeing.</p>
          <a className="button button-lime" href="#topics">Explore resources <Icon name="arrow" size={17} /></a>
        </div>
        <div className="service-hero-emblem" aria-hidden="true"><Icon name="heart" size={95} /><span>KNOWLEDGE IS CARE</span></div>
      </div>
    </div></section>
    <div className="container resources-page">
      <div className="resources-intro"><div><div className="eyebrow"><span /> HERE FOR HEALTHIER DAYS</div><h2>Care begins with understanding.</h2><p>Explore practical information to help you prepare for conversations with a pharmacist or healthcare professional.</p></div><div className="resources-disclaimer"><Icon name="shield" size={24} /><span><strong>Your care is personal.</strong> This information is general and does not replace advice from a qualified healthcare professional.</span></div></div>
      <div className="resource-grid" id="topics">{resources.map((item) => <a className="resource-card" href={`#${item.id}`} key={item.id}><span className="resource-icon"><Icon name={item.icon} size={26} /></span><span className="resource-number">{item.number}</span><h3>{item.title}</h3><p>{item.intro}</p><span className="text-link">Read more <Icon name="arrow" size={16} /></span></a>)}</div>
      <div className="resource-articles">{resources.map((item) => <article id={item.id} key={item.id}><div className="resource-article-icon"><Icon name={item.icon} size={25} /></div><div><div className="eyebrow"><span /> HEALTH RESOURCES · {item.number}</div><h2>{item.title}</h2><p className="resource-lead">{item.intro}</p>{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></article>)}</div>
      <div className="catalogue-callout"><span><Icon name="support" size={27} /></span><div><strong>Looking for more information?</strong><p>Explore answers to common questions about our services.</p></div><Link className="text-link" to="/#insights">Visit our FAQ <Icon name="arrow" size={16} /></Link></div>
    </div>
  </main>
}

export default ResourcesPage