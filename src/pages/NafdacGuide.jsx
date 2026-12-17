import { useState } from 'react'
import { FiArrowUpRight, FiChevronDown, FiFileText } from 'react-icons/fi'
import './NafdacGuide.css'

const resources = [
  ['NAPAMS application portal', 'https://registration.nafdac.gov.ng/'],
  ['Imported drug guidelines (PDF)', 'https://nafdac.gov.ng/wp-content/uploads/Files/Resources/Guidelines/DR%26R_2025/Guidelines-for-Registration-of-Imported-Drug-Products-in-Nigeria-Human-and-Veterinary-Drugs.pdf'],
  ['NAFDAC tariff and fees', 'https://nafdac.gov.ng/regulatory-resources/nafdac-tariff/'],
  ['Review stages and timelines', 'https://nafdac.gov.ng/our-services/product-registrationevaluation/'],
]

const documents = [
  'Application letter to the Director-General of NAFDAC',
  'Corporate Affairs Commission certificate of incorporation',
  'Notarised declaration',
  'Power of attorney or contract manufacturing agreement',
  'Evidence of trademark registration',
  'Certificate of Pharmaceutical Product (COPP) in WHO format',
  'Manufacturing licence or certificate of free sale',
  'Evidence of current Good Manufacturing Practice (cGMP) at the manufacturing facility',
  'Manufacturer and local agent details',
]

const stages = [
  ['Dossier submission and clearance', <>
    <p>Prepare a Common Technical Document (CTD) dossier for each product. Include administrative information, quality data and the relevant non-clinical and clinical evidence.</p>
    <p>Obtain the dossier screening clearance letter before applying. Prepare the application letter and any certificates or declarations that require notarisation or legalisation. Submit a separate application per product through the NAFDAC Automated Product Administration and Monitoring System (NAPAMS).</p>
  </>],
  ['Administrative documents', <>
    <p>Check which documents apply to your product and manufacturing arrangement before uploading them to NAPAMS.</p>
    <ul>{documents.map(item => <li key={item}>{item}</li>)}</ul>
  </>],
  ['Application and processing fees', 'Check the current NAFDAC tariff and pay the applicable fees through NAPAMS. For imported samples, apply and pay for the required import permit. Keep the payment receipts.'],
  ['Document vetting', 'NAFDAC reviews the administrative and technical documents. Its published timeline lists 10 working days for document verification. Check the timeline for your application and respond to requests for clarification.'],
  ['Sample import permit', 'For imported drugs, wait for NAFDAC to issue the permit after satisfactory document review. Check its conditions before shipping samples to Nigeria for testing.'],
  ['Product sample submission', 'Submit the requested samples with their Certificates of Analysis (CoAs) and evidence of laboratory fee payment. Follow the submission instructions for the product.'],
  ['Laboratory analysis', 'Laboratories test samples against the relevant quality specifications. The results form part of the wider assessment of product quality, safety and efficacy.'],
  ['Manufacturing site inspection', 'NAFDAC assesses compliance with current Good Manufacturing Practice (cGMP). Inspections may take place in Nigeria or overseas, depending on the manufacturing site. Consult the Drug Evaluation and Research Directorate for facility inspection guidance.'],
  ['Evaluation of results', 'Reviewers assess the dossier, laboratory findings and manufacturing site reports together. Check NAPAMS for queries. Respond by the deadline in each notice to avoid delays or closure of the application.'],
  ['Approval meeting', 'The registration committee considers the technical assessment and supporting documents before making a decision. Check the outcome and any conditions attached to the decision.'],
  ['Notice and registration number', 'After approval, NAFDAC issues a registration notice and assigns a unique NAFDAC Registration Number (NRN). Check the registered product details against the notice.'],
  ['Certificate and renewal', 'Obtain the electronic registration certificate and record its expiry date. Certificates are typically valid for five years, though shorter periods may apply. Follow the applicable labelling and post-market surveillance requirements and plan renewal in advance.'],
]

export default function NafdacGuide() {
  const [open, setOpen] = useState([0])
  const allOpen = open.length === stages.length

  return <section className="nafdac-guide" id="registration" aria-labelledby="guide-heading">
    <div>
      <div className="service-kicker">Nigeria · Regulatory guide</div>
      <h2 id="guide-heading">Drug registration in 12 steps</h2>
      <p>The National Agency for Food and Drug Administration and Control (NAFDAC) regulates medicines in Nigeria. Locally manufactured and imported drugs require registration before marketing. The review covers safety, efficacy and quality.</p>
      <div className="guide-controls">
        <span>Registration process</span>
        <button type="button" onClick={() => setOpen(allOpen ? [] : stages.map((_, i) => i))}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      {stages.map(([title, content], i) => {
        const expanded = open.includes(i)
        return <div className="guide-stage" key={title}>
          <h3><button type="button" aria-expanded={expanded} aria-controls={'stage-' + i}
            onClick={() => setOpen(expanded ? open.filter(n => n !== i) : [...open, i])}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {title}
            <FiChevronDown aria-hidden="true" />
          </button></h3>
          <div id={'stage-' + i} hidden={!expanded}>
            {typeof content === 'string' ? <p>{content}</p> : content}
          </div>
        </div>
      })}
    </div>
    <aside aria-label="NAFDAC resources">
      <FiFileText size={26} aria-hidden="true" />
      <h3>Official resources</h3>
      <p>Confirm the latest requirements, fees and deadlines for your product with NAFDAC.</p>
      {resources.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">
        {label} <FiArrowUpRight aria-hidden="true" />
      </a>)}
      <a className="service-cta" href="#enquiry">Preview enquiry</a>
    </aside>
  </section>
}
