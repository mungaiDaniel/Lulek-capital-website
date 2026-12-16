import { Link } from 'react-router-dom'
import { company } from '../content'
import LegalLayout from './legal/LegalLayout'

const email = company.emails[0].address

// DRAFT — requires legal review. No response times or outcomes are promised; timeframes are placeholders.
export default function Complaints() {
  return (
    <LegalLayout
      title="Complaints"
      path="/complaints"
      description="How to make a complaint to Lulek Capital Management Limited and how it can be escalated to the Insurance Regulatory Authority (Kenya)."
      intro={<p>We want to hear when we have not met your expectations. This page explains how to raise a complaint with {company.legal} and where you can take it if you are not satisfied with our response.</p>}
      sections={[
        { heading: 'How to complain to us', body: (
          <>
            <p>You can complain in any of these ways:</p>
            <ul>
              <li>Email: <a href={`mailto:${email}`}>{email}</a></li>
              <li>Phone: {company.phones.map((p, i) => <span key={p.href}>{i > 0 && ' or '}<a href={p.href}>{p.display}</a></span>)}</li>
              <li>In writing: {company.legal}, {company.address}. {company.poBox}.</li>
            </ul>
            <p>It helps if you include your name and contact details, the people or service involved, what happened, and what outcome you are hoping for.</p>
          </>
        ) },
        { heading: 'What happens next', body: (
          <>
            <p>We will record your complaint, look into it fairly and let you know the outcome. If we need more information we will ask you for it.</p>
            <p>[PLACEHOLDER: acknowledgement and response timeframes, and the name or role of the person who handles complaints, to be confirmed by the client.]</p>
          </>
        ) },
        { heading: 'If you are not satisfied: the Insurance Regulatory Authority', body: (
          <>
            <p>{company.legal} states that it is regulated by the Insurance Regulatory Authority (Kenya). If your complaint relates to insurance services and you are not satisfied with our response, or you have not received one, you may escalate it to the <strong>Insurance Regulatory Authority (IRA)</strong>: <a href="https://www.ira.go.ke" target="_blank" rel="noreferrer">www.ira.go.ke</a>.</p>
            <p>[PLACEHOLDER: IRA complaint contact details and our IRA licence number, to be confirmed with the client.]</p>
            <p>The IRA decides what complaints it can take on and how. Please check its website for its current process.</p>
          </>
        ) },
        { heading: 'Complaints about personal data', body: <p>If your complaint is about how we handle your personal data, you may also complain to the Office of the Data Protection Commissioner (ODPC): <a href="https://www.odpc.go.ke" target="_blank" rel="noreferrer">www.odpc.go.ke</a>. See our <Link to="/privacy">Privacy policy</Link>.</p> },
        { heading: 'Your other options', body: <p>Making a complaint does not affect any other rights you may have, including any right to take legal advice.</p> },
      ]}
    />
  )
}
