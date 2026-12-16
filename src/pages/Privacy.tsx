import { company } from '../content'
import LegalLayout from './legal/LegalLayout'

const email = company.emails[0].address

// DRAFT — requires legal review. Deliberately general: no specific legal promises, timeframes or retention periods.
export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy policy"
      path="/privacy"
      description="How Lulek Capital Management Limited handles personal information, and your rights under the Kenya Data Protection Act, 2019."
      intro={<p>This policy explains how {company.legal} (“Lulek Capital”, “we”, “us”) handles personal information when you use this website or contact us. We aim to handle personal data in line with the Data Protection Act, 2019 (Kenya) (the “Act”).</p>}
      sections={[
        { heading: 'Who we are', body: (
          <>
            <p>{company.legal} is incorporated in Kenya (Reg. No. {company.registrationNo}). For personal data collected through this website we act as the data controller.</p>
            <p>{company.address}. {company.poBox}.<br />Email: <a href={`mailto:${email}`}>{email}</a></p>
            <p>[PLACEHOLDER: ODPC registration details and data protection contact, if applicable. To be confirmed with the client.]</p>
          </>
        ) },
        { heading: 'What we collect', body: (
          <>
            <p>When you send an enquiry we collect the details you give us:</p>
            <ul>
              <li>your name, phone number and email address;</li>
              <li>whether you live outside Kenya;</li>
              <li>the service you are interested in and any preferred advisor;</li>
              <li>the message you write, and your consent to this policy.</li>
            </ul>
            <p>Like most websites, our servers and hosting providers may also receive basic technical information your browser sends, such as your IP address and device type.</p>
          </>
        ) },
        { heading: 'Why we use it', body: (
          <>
            <ul>
              <li>to respond to your enquiry and arrange a conversation with an advisor;</li>
              <li>to provide services you ask us for;</li>
              <li>to meet legal and regulatory obligations that apply to us;</li>
              <li>to keep this website secure and working properly.</li>
            </ul>
            <p>We rely on your consent where you give it (for example by ticking the consent box on our form), and on other lawful grounds the Act allows where they apply.</p>
          </>
        ) },
        { heading: 'Who we share it with', body: (
          <>
            <p>We do not sell your personal data. We may share it with:</p>
            <ul>
              <li>service providers who help us run this website and handle enquiries (for example hosting and form-handling providers), who may only use it for those purposes;</li>
              <li>partner institutions, where this is needed to provide a service you have asked for;</li>
              <li>regulators, courts and other authorities where the law requires it.</li>
            </ul>
          </>
        ) },
        { heading: 'Transfers outside Kenya', body: <p>Some of our providers, and some of the people we serve, are outside Kenya, so your data may be processed in other countries. Where this happens we aim to put appropriate safeguards in place, as the Act requires.</p> },
        { heading: 'Third-party content on this site', body: <p>Parts of this website load content from other companies: our contact page embeds Google Maps and some photographs are loaded from Unsplash. When these load, those companies can receive technical information such as your IP address. Their own privacy policies apply to that information.</p> },
        { heading: 'How long we keep it', body: <p>We keep personal data only for as long as it is needed for the purposes above, or for as long as the law requires. [PLACEHOLDER: retention periods to be confirmed by the client and their legal adviser.]</p> },
        { heading: 'Your rights', body: (
          <>
            <p>Under the Act you have rights over your personal data. These include the right to be told how it is used, to access it, to object to its processing, and to ask for it to be corrected or deleted, subject to the conditions and exceptions in the Act.</p>
            <p>To exercise a right, or to ask us a question, email <a href={`mailto:${email}`}>{email}</a>. We may need to confirm your identity first.</p>
          </>
        ) },
        { heading: 'Complaints about how we use your data', body: (
          <>
            <p>Please contact us first so we can try to put things right. You also have the right to complain to the <strong>Office of the Data Protection Commissioner (ODPC)</strong> in Kenya: <a href="https://www.odpc.go.ke" target="_blank" rel="noreferrer">www.odpc.go.ke</a>.</p>
          </>
        ) },
        { heading: 'Changes to this policy', body: <p>We may update this policy from time to time. The “last updated” date at the top shows when it last changed.</p> },
      ]}
    />
  )
}
