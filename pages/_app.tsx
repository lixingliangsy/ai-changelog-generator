import type { AppProps } from 'next/app'
import Head from 'next/head'
import '../styles/globals.css'
import ChatWidget from '../components/ChatWidget'
import { SUPPORT } from '../lib/support.config'

export default function App({ Component, pageProps }: AppProps) {
  return       <><Head>
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Changelog AI" />
        <meta property="og:description" content="AI that converts raw git commits or release notes into clean, grouped changelogs \u2014 ready for your release page, in-app notice, or GitHub release." />
        <meta property="og:url" content="https://ai-changelog-generator.lxsaihub.com/" />
        <meta property="og:image" content="https://ai-changelog-generator.lxsaihub.com/og.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Changelog AI" />
        <meta name="twitter:description" content="AI that converts raw git commits or release notes into clean, grouped changelogs \u2014 ready for your release page, in-app notice, or GitHub release." />
        <meta name="twitter:image" content="https://ai-changelog-generator.lxsaihub.com/og.png" />
                                        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: '{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Changelog AI","url":"https://ai-changelog-generator.lxsaihub.com/","description":"AI that converts raw git commits or release notes into clean, grouped changelogs \\u2014 ready for your release page, in-app notice, or GitHub release.","applicationCategory":"BusinessApplication","operatingSystem":"Web","offers":{"@type":"Offer","priceCurrency":"USD","price":"0","availability":"https://schema.org/OnlineOnly"}}' }} />
      </Head>
      <Component {...pageProps} />
      <ChatWidget productName={SUPPORT.productName} brandColor={SUPPORT.brandColor} sessionKeyPrefix={SUPPORT.productSlug} /></>
}
