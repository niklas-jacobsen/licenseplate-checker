import type { Metadata } from 'next'
import LegalPage from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Imprint | Licenseplate Checker',
  description: 'Imprint (Impressum) of Licenseplate Checker',
}

export default function ImprintPage() {
  return (
    <LegalPage title="Imprint">
      <p>
        Licenseplate Checker is an{' '}
        <a href="https://objectobject.tech">objectobject</a> project, run by
        Niklas Jacobsen.
      </p>

      <h2>
        Information according to §&nbsp;5 DDG and §&nbsp;18&nbsp;(1)&nbsp;MStV
      </h2>
      <address className="mt-2 not-italic">
        Niklas Jacobsen
        <br />
        Email:{' '}
        <a href="mailto:info@objectobject.tech">info@objectobject.tech</a>
      </address>
    </LegalPage>
  )
}
