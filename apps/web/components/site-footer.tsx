import Image from 'next/image'
import Link from 'next/link'

const footerLinks = [
  { href: 'https://docs.lp-checker.com', label: 'Docs' },
  { href: 'https://api.lp-checker.com/docs', label: 'API' },
  {
    href: 'https://github.com/niklas-jacobsen/licenseplate-checker',
    label: 'GitHub',
  },
  { href: 'mailto:info@objectobject.tech', label: 'Contact' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-6 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Image
            src="/logotype.svg"
            alt="Licenseplate Checker"
            width={70}
            height={30}
          />
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/imprint" className="hover:text-foreground">
              Imprint
            </Link>
          </nav>
        </div>
        <p className="mt-4">
          Made by{' '}
          <a
            href="https://objectobject.tech"
            className="underline underline-offset-4 hover:text-foreground"
          >
            objectobject
          </a>
        </p>
      </div>
    </footer>
  )
}
