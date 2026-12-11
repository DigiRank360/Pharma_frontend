import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'

const steps = [
  ['01', 'Prepare your prescription', 'Keep a valid prescription and speak with a qualified healthcare professional if you have questions.'],
  ['02', 'Pharmacist review', 'A pharmacist needs to verify prescription medicines before an order can be fulfilled.'],
  ['03', 'Discuss the next steps', 'A pharmacist can explain the appropriate next steps and answer questions about your prescription.'],
]

function PrescriptionPage() {
  return <main className="inner-page">
    <div className="page-banner"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Prescription guidance</strong></div><div className="eyebrow"><span /> PHARMACY SUPPORT</div><h1>Care with a little more guidance.</h1><p>Learn about the steps involved in requesting prescription medicines.</p></div></div>
    <div className="container service-content prescription-page"><div className="service-intro"><div><div className="eyebrow"><span /> YOUR HEALTH COMES FIRST</div><h2>Every prescription deserves careful attention.</h2><p>Prescription medicines require a valid prescription and pharmacist review. This page explains the intended process.</p></div><div className="service-intro-note"><Icon name="shield" size={25} /><span><strong>Your privacy matters.</strong> Secure online prescription upload is not available in this preview.</span></div></div>
      <div className="service-steps">{steps.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="prescription-help"><div className="prescription-help-icon"><Icon name="file" size={28} /></div><div><h2>Online upload is not connected yet.</h2><p>Please do not send or enter prescription details through this website preview. Consult a qualified pharmacist for advice on your medicines.</p><Link className="text-link" to="/resources#prescriptions">Read prescription information <Icon name="arrow" size={17} /></Link></div></div>
    </div>
  </main>
}

export default PrescriptionPage
