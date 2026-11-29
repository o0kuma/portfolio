import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import type { ReactNode } from 'react'
import LumenChrome from './_components/LumenChrome'
import './lumen.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lumen-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: '루멘 입시영어 · 제작 사례',
    template: '%s · 루멘 입시영어 (데모)',
  },
  description: '가상의 대치동 입시 영어학원 홈페이지. kuuuma 포트폴리오 제작 사례입니다.',
  // A fictional academy: keep it out of search results so nobody mistakes it for a real one.
  robots: { index: false, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0A1120',
}

/**
 * The demo is its own site: no kuuuma header/footer, its own dark palette.
 * Everything is scoped under `.lumen` (see lumen.css) so nothing leaks into
 * the rest of the portfolio.
 */
export default function LumenLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`lumen ${serif.variable}`}>
      <LumenChrome>{children}</LumenChrome>
    </div>
  )
}
