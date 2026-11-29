import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowRight, FiExternalLink } from 'react-icons/fi'
import PageShell from '@/components/site/PageShell'
import { Container, Dot, PageHeader, buttonSecondary, cardClass, tagClass } from '@/components/site/layout'

export const metadata: Metadata = {
  title: 'Work',
  description: '직접 기획하고 디자인해 만든 홈페이지 제작 사례.',
}

const INCLUDED = [
  '메인과 하위 4장 (학원 소개 · 강의 시간표 · 공지·설명회 · 상담 신청)',
  '현재 사이트의 공개 시간표 563개 반을 학부 → 학기 → 학년 순서로 다시 정리',
  '강사 30명 약력, 학부별 담당 강사, 학부별 공지와 설명회 자동 분류',
  '설명회는 날짜에 따라 「신청 받는 중」과 「마감」이 저절로 바뀜',
  '마우스를 올리면 열리는 하위 메뉴, 모바일 전체 화면 메뉴와 하단 상담 바',
]

/** Miniature of the preview's first screen, drawn with markup instead of a screenshot. */
function HywPreview() {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border-2 border-ink bg-[#0A1120] text-[#EEF1F6]" aria-hidden>
      <svg className="absolute -right-[10%] -top-[10%] h-[130%] w-[85%]" viewBox="0 0 900 900" fill="none">
        <g stroke="#D6B06A" strokeOpacity=".45">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${i * 40} 900 C ${260 + i * 30} ${640 + i * 10}, ${520 + i * 20} ${520 + i * 20}, 900 ${120 + i * 40}`} />
          ))}
        </g>
      </svg>
      <div className="absolute inset-x-0 top-0 flex h-[12%] items-center justify-between border-b border-white/10 px-[5%]">
        <span className="text-[clamp(10px,1.5vw,15px)] font-black tracking-[-0.04em]">
          함영원 <span className="text-[0.7em] font-bold tracking-normal text-[#D6B06A]">입시전문학원</span>
        </span>
        <span className="rounded-[2px] bg-[#D6B06A] px-[6px] py-[2px] text-[clamp(6px,0.9vw,9px)] font-bold text-[#1A1408]">상담 신청</span>
      </div>
      <div className="absolute left-[5%] top-[24%] w-[70%]">
        <p className="text-[clamp(6px,0.9vw,9px)] font-bold tracking-[0.14em] text-[#D6B06A]">대치동 · 2004년 개원</p>
        <p className="mt-[3%] text-[clamp(14px,2.9vw,30px)] font-extrabold leading-[1.18] tracking-[-0.04em]">
          믿을 수 있는
          <br />
          <span className="text-[#F1D79E]">영어 교육</span>의 시작.
        </p>
      </div>
      <div className="absolute inset-x-[5%] bottom-0 grid grid-cols-4 gap-px border-t border-white/10 bg-white/10">
        {['초등부', '중등부', '고등부', '외대부고 입시반'].map((n) => (
          <span
            key={n}
            className={`px-[6%] py-[8%] text-[clamp(6px,1vw,10px)] font-bold ${n === '외대부고 입시반' ? 'bg-[#D6B06A] text-[#1A1408]' : 'bg-[#0A1120]'}`}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function WorkPage() {
  return (
    <PageShell>
      <PageHeader title="제작 사례" description="직접 기획하고 디자인해 만든 홈페이지입니다. 눌러서 실제 사이트처럼 둘러볼 수 있습니다." note="눌러서 열어 보기" width="wide" />
      <Container width="wide" className="pb-24">
        <article className={`${cardClass} grid gap-8 p-5 md:grid-cols-[1.25fr_1fr] md:gap-10 md:p-8`}>
          <Link href="/work/hamyoungwon" className="block transition-transform duration-200 hover:-translate-y-[3px] motion-reduce:transform-none" aria-label="함영원입시전문학원 리뉴얼 시안 열기">
            <HywPreview />
          </Link>
          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className={tagClass}>
                <Dot section="work" />
                학원 홈페이지
              </span>
              <span className="text-xs font-bold text-ink-soft">2026 · 리뉴얼 시안 · 반응형 5페이지</span>
            </div>
            <h2 className="mt-4 break-keep text-[30px] font-black leading-[1.2] tracking-[-0.04em] text-ink md:text-[38px]">함영원입시전문학원</h2>
            <p className="mt-3 break-keep text-[15px] leading-[1.75] text-ink-soft">
              대치동 영어 입시 전문 학원의 홈페이지 리뉴얼 시안입니다. 지금 사이트의 내용은 그대로 두고, 흩어져 있던 강사별 시간표를 학부별 시간표로 모으고,
              설명회와 공지를 학부마다 나눠 보여 주도록 다시 짰습니다.
            </p>
            <ul className="mt-5 space-y-2 border-t-2 border-ink pt-4 text-[14px] leading-[1.6] text-ink">
              {INCLUDED.map((t) => (
                <li key={t} className="flex gap-2 break-keep">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-bold text-ink-soft">
              제작 중인 시안입니다. 내용은 현재 공식 사이트(hamyoungwon.com) 기준이며, 시안 안의 상담 신청서는 실제로 접수되지 않습니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 md:mt-auto md:pt-6">
              <Link
                href="/work/hamyoungwon"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-ink px-4 py-2 text-sm font-extrabold text-paper shadow-ink-sm transition-transform duration-100 hover:-translate-y-px"
              >
                사이트 열기 <FiArrowRight size={14} aria-hidden />
              </Link>
              <a href="/work/hamyoungwon" target="_blank" rel="noopener" className={buttonSecondary}>
                새 창으로 <FiExternalLink size={13} aria-hidden />
              </a>
            </div>
          </div>
        </article>
      </Container>
    </PageShell>
  )
}
