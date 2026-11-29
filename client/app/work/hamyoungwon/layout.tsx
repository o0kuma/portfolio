import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond } from 'next/font/google'
import type { ReactNode } from 'react'
import Chrome from './_components/Chrome'
import './hyw.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-hyw-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: '함영원입시전문학원 리뉴얼 시안',
    template: '%s · 함영원입시전문학원 (리뉴얼 시안)',
  },
  description: '함영원입시전문학원 홈페이지 리뉴얼 시안. kuuuma 제작 사례입니다.',
  // A preview of a real academy's site: keep it out of search so it never
  // competes with or gets mistaken for the official hamyoungwon.com.
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#0A1120',
}

/**
 * The preview is its own site: no kuuuma header/footer, its own dark palette.
 * Everything is scoped under `.hyw` (see hyw.css).
 */
export default function HamyoungwonLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`hyw ${serif.variable}`}>
      <Chrome>{children}</Chrome>
    </div>
  )
}
