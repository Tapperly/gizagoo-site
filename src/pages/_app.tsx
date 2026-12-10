import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { Fredoka, Nunito } from 'next/font/google'

// Self-hosted at build time by next/font: no runtime requests to Google.
const display = Fredoka({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' })
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-body', display: 'swap' })

export default function GizagooApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-body: ${body.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  )
}
