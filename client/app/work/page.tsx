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
  '메인과 하위 4장 (학원 소개 · 학부별 과정 · 합격·소식 · 상담 신청)',
  '마우스를 올리면 열리는 하위 메뉴, 모바일 전체 화면 메뉴',
  '학부를 고르면 과정 · 주간 시간표 · 반 편성 기준이 함께 바뀌는 탭',
  '상담 예약 폼과 소식 받기 창 (입력 확인까지 동작, 실제 접수는 없음)',
  '모바일 하단 고정 상담 바, PC 오른쪽 빠른 도구',
]

/** Miniature of the demo's first screen, drawn with markup instead of a screenshot. */
function LumenPreview() {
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
        <span className="font-logo text-[clamp(9px,1.4vw,14px)] tracking-[0.18em]">LUMEN</span>
        <span className="rounded-[2px] bg-[#D6B06A] px-[6px] py-[2px] text-[clamp(6px,0.9vw,9px)] font-bold text-[#1A1408]">상담 신청</span>
      </div>
      <div className="absolute left-[5%] top-[24%] w-[70%]">
        <p className="text-[clamp(6px,0.9vw,9px)] font-bold tracking-[0.14em] text-[#D6B06A]">대치동 · 2014년부터</p>
        <p className="mt-[3%] text-[clamp(13px,2.6vw,26px)] font-extrabold leading-[1.18] tracking-[-0.04em]">
          읽는 힘이 점수가 되기까지,
          <br />
          <span className="text-[#F1D79E]">대치동 상위권 영어</span>의 처음과 끝.
        </p>
      </div>
      <div className="absolute inset-x-[5%] bottom-0 grid grid-cols-4 gap-px border-t border-white/10 bg-white/10">
        {['초등부', '중등부', '고등부', '국제부'].map((n) => (
          <span
            key={n}
            className={`px-[6%] py-[8%] text-[clamp(6px,1vw,10px)] font-bold ${n === '고등부' ? 'bg-[#D6B06A] text-[#1A1408]' : 'bg-[#0A1120]'}`}
          >
            {n} 시간표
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
          <Link href="/work/lumen" className="block transition-transform duration-200 hover:-translate-y-[3px] motion-reduce:transform-none" aria-label="루멘 입시영어 사이트 열기">
            <LumenPreview />
          </Link>
          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className={tagClass}>
                <Dot section="work" />
                학원 홈페이지
              </span>
              <span className="text-xs font-bold text-ink-soft">2026 · 반응형 5페이지</span>
            </div>
            <h2 className="mt-4 break-keep text-[30px] font-black leading-[1.2] tracking-[-0.04em] text-ink md:text-[38px]">루멘 입시영어</h2>
            <p className="mt-3 break-keep text-[15px] leading-[1.75] text-ink-soft">
              대치동 입시 영어학원을 가정해 만든 홈페이지입니다. 실제 학원 사이트의 구성을 참고하되, 메인 길이를 절반으로 줄이고 첫 화면을 가리는 팝업 대신
              설명회 알림 한 줄을 두었습니다. 4개 학부 메뉴는 탭 하나로 묶었습니다.
            </p>
            <ul className="mt-5 space-y-2 border-t-2 border-ink pt-4 text-[14px] leading-[1.6] text-ink">
              {INCLUDED.map((t) => (
                <li key={t} className="flex gap-2 break-keep">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-bold text-ink-soft">가상의 학원입니다. 이름, 수치, 후기, 연락처는 모두 예시이며 실제 업체와 관계없습니다.</p>
            <div className="mt-6 flex flex-wrap gap-2 md:mt-auto md:pt-6">
              <Link
                href="/work/lumen"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-ink px-4 py-2 text-sm font-extrabold text-paper shadow-ink-sm transition-transform duration-100 hover:-translate-y-px"
              >
                사이트 열기 <FiArrowRight size={14} aria-hidden />
              </Link>
              <a href="/work/lumen" target="_blank" rel="noopener" className={buttonSecondary}>
                새 창으로 <FiExternalLink size={13} aria-hidden />
              </a>
            </div>
          </div>
        </article>
      </Container>
    </PageShell>
  )
}
