import type { ReactNode } from 'react'
import SimpleNavBar from '@/components/nav-bar-simple'
import SiteFooter from '@/components/site-footer'

export default function LegalPage({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <SimpleNavBar />
      <main className="container mx-auto flex-1 px-4 py-16">
        <div className="max-w-2xl leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:mt-2 [&_p]:mt-3 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            {title}
          </h1>
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
