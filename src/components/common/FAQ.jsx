import { FiChevronDown } from 'react-icons/fi'

export default function FAQ({ questions }) {
  return <section className="cc-faq">
    <h2>Frequently asked questions</h2>
    <div>{questions.map(([question, answer]) =>
      <details key={question}>
        <summary>{question}<FiChevronDown aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>
    )}</div>
  </section>
}
