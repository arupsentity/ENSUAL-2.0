import { SITE } from '../data/site'

/**
 * Template legal copy. Have these reviewed by qualified counsel for the
 * jurisdictions Ensual operates in (including India's Digital Personal Data
 * Protection Act, 2023) before launch.
 */
type Doc = 'privacy' | 'terms' | 'cookies'
const UPDATED = '28 November 2026'

const DOCS: Record<Doc, { title: string; description: string; sections: [string, string[]][] }> = {
  privacy: {
    title: 'Privacy Policy',
    description: 'Learn what personal information Ensual collects, why it is used, how it is protected and how to contact us about your data.',
    sections: [
      ['Who we are', [`Ensual provides performance marketing, commerce growth and technology services. Contact us at ${SITE.email} or ${SITE.phone}.`]],
      [
        'Information we collect',
        [
          'Information you submit through our enquiry form or Media Planner: name, business email, phone number, company, website, industry, budget range, geography and the brief you provide.',
          'Technical information needed to operate the site securely, such as IP address used for rate limiting and spam prevention.',
        ],
      ],
      ['How we use it', ['To respond to your enquiry, prepare proposals and plans you request, and to keep our website secure. We do not sell personal information.']],
      ['Legal basis', ['We process enquiry data with your consent and to take steps at your request before entering into a contract.']],
      ['Sharing', ['We use service providers to deliver email and host this website. They process data only on our instructions.']],
      ['Retention', ['Enquiry data is kept for as long as needed to respond and for a reasonable period afterwards, unless a business relationship begins.']],
      ['Your rights', [`You may request access, correction or deletion of your personal data, or withdraw consent, by writing to ${SITE.email}.`]],
      ['Media Planner', ['Plans are calculated in your browser. Plan details are only sent to Ensual if you choose to submit them for consultation.']],
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    description: 'Read the terms for using the Ensual website, its content, interactive tools and indicative media planning estimates.',
    sections: [
      ['Use of this website', ['By using this website you agree to these terms. Content is provided for general information and may change without notice.']],
      [
        'Media Planner estimates',
        [
          'The Media Planner produces indicative estimates from editable, illustrative assumptions. Estimates are not forecasts, guarantees or professional advice, and actual performance will differ.',
        ],
      ],
      ['Concept projects', ['Case studies on this website describe fictional brands and illustrative scenarios. They do not represent real clients or real results.']],
      ['Third party marks', ['Platform names and marks belong to their respective owners and are used to identify channels. Their use does not imply partnership, certification or endorsement.']],
      ['Intellectual property', ['The Ensual name, logo, symbol and website content are the property of Ensual and may not be reused without permission.']],
      ['Liability', ['To the extent permitted by law, Ensual is not liable for decisions made on the basis of information on this website.']],
      ['Contact', [`Questions about these terms: ${SITE.email}.`]],
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    description: 'Find out how Ensual uses browser storage, third-party content and cookies, and how website technology may change.',
    sections: [
      [
        'Current use',
        [
          'This website does not set advertising or analytics cookies. It uses browser session storage only to remember that the introductory animation has been shown during your visit.',
        ],
      ],
      ['Third party content', ['Images are delivered from a third party image service, which may log standard request information such as IP address.']],
      ['Future changes', ['If analytics or advertising tags are added, this policy will be updated and consent will be requested where required before any non essential cookies are set.']],
      ['Contact', [`Questions: ${SITE.email}.`]],
    ],
  },
}

export const LEGAL_META = DOCS

export default function Legal({ doc }: { doc: Doc }) {
  const d = DOCS[doc]
  return (
    <section className="container-x grid pb-28 pt-36 md:grid-cols-12 md:pt-44">
      <div className="md:col-span-3">
        <p className="eyebrow text-muted">Legal</p>
        <p className="mt-2 font-mono text-xs text-muted">Last updated {UPDATED}</p>
      </div>
      <div className="md:col-span-7">
        <h1 className="text-h2 font-medium">{d.title}</h1>
        <div className="prose-ensual mt-10">
          {d.sections.map(([h, ps]) => (
            <div key={h}>
              <h2>{h}</h2>
              {ps.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
