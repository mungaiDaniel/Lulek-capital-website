import { Link } from 'react-router-dom'
import { company } from '../content'
import LegalLayout from './legal/LegalLayout'

const email = company.emails[0].address

// DRAFT — requires legal review. Deliberately general: no specific legal promises.
export default function Terms() {
  return (
    <LegalLayout
      title="Terms of use"
      path="/terms"
      description="Terms for using the Lulek Capital Management Limited website."
      intro={<p>These terms apply to your use of this website, operated by {company.legal} (“Lulek Capital”, “we”, “us”). By using the site you agree to them. If you do not agree, please do not use the site.</p>}
      sections={[
        { heading: 'General information only', body: <p>The content of this website, including the planning tools, is general information. It is not personal financial, investment, insurance, tax or legal advice, and it does not take your circumstances into account. Please speak to an advisor before acting on anything you read here.</p> },
        { heading: 'No client relationship by browsing', body: <p>Using this website or sending an enquiry does not create an advisory or client relationship. Any services we provide are subject to a separate written agreement and our own checks.</p> },
        { heading: 'Risk warning', body: <p>Investments carry risk. The value of investments can go down as well as up, and you may get back less than you put in. Past performance does not guarantee future results. Advice is tailored to individual circumstances.</p> },
        { heading: 'Planning tools', body: <p>Calculators and quizzes on this site give rough illustrations based on the figures and assumptions you enter. They are not quotes, offers or predictions, and real lenders, insurers and markets may differ. See the <Link to="/tools">Tools</Link> page.</p> },
        { heading: 'Accuracy and availability', body: <p>We take care to keep the site accurate and up to date, but we do not promise that it is complete, error-free or always available. Content may change without notice.</p> },
        { heading: 'Third-party links and partners', body: <p>This website may link to or name other organisations, including our partner institutions. Their names and logos belong to them, and we are not responsible for their websites or services.</p> },
        { heading: 'Intellectual property', body: <p>The content and design of this website belong to {company.legal} or its licensors. You may view and print pages for your own personal use, but please do not copy, republish or sell them without our written permission.</p> },
        { heading: 'Limits on our responsibility', body: <p>To the extent the law allows, we are not responsible for losses arising from your use of, or reliance on, this website. Nothing in these terms limits any responsibility that cannot lawfully be limited. [PLACEHOLDER: wording to be settled by the client’s legal adviser.]</p> },
        { heading: 'Governing law', body: <p>[PLACEHOLDER: governing law and jurisdiction to be confirmed by the client’s legal adviser. Expected to be the laws of Kenya.]</p> },
        { heading: 'Privacy and contact', body: <p>How we handle personal data is explained in our <Link to="/privacy">Privacy policy</Link>. Questions about these terms: <a href={`mailto:${email}`}>{email}</a>.</p> },
      ]}
    />
  )
}
