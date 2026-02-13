import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Providers } from '@/providers'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import { Cinzel, Rajdhani } from 'next/font/google'
import '../styles.css'

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
})

export const metadata = {
  description: '一个跑团软件',
  title: 'Morpho',
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages()
  // console.log(payloadJSONSchemas)

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${cinzel.variable} ${rajdhani.variable} font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <main>{children}</main>
            <SpeedInsights />
            <Analytics />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
