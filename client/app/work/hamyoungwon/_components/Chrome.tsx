'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ACADEMY, BASE, NAV, OFFICIAL_URL } from '@/lib/hamyoungwon/data'
import { External, Wordmark } from './parts'
import { SUBSCRIBE_EVENT } from './interactive'

/** Marks the current top-level menu: 학원 소개 / a division / 공지 · 설명회. */
function useActiveLabel(): string | null {
  const pathname = usePathname()
  const params = useSearchParams()
  if (pathname.startsWith(`${BASE}/about`)) return '학원 소개'
  if (pathname.startsWith(`${BASE}/news`)) return '공지 · 설명회'
  if (pathname.startsWith(`${BASE}/courses`)) {
    const d = params.get('d') ?? 'mid'
    return NAV.find((n) => n.href.endsWith(`d=${d}`))?.label ?? null
  }
  return null
}

function Gnb() {
  const active = useActiveLabel()
  return (
    <nav className="gnb" aria-label="주 메뉴">
      <ul>
        {NAV.map((item) => (
          <li key={item.label}>
            <Link href={item.href} aria-current={active === item.label ? 'page' : undefined}>
              {item.label}
            </Link>
            <ul className="sub">
              {item.sub.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Fade sections in once as they enter the viewport; re-run on every page. */
function useReveal() {
  const pathname = usePathname()
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.hyw .rv-in:not(.on)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('on'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    // Content swapped in without a route change (e.g. ?d= tabs) gets observed too.
    const root = document.querySelector('.hyw main')
    const mo = new MutationObserver(() =>
      document.querySelectorAll<HTMLElement>('.hyw .rv-in:not(.on)').forEach((el) => io.observe(el)),
    )
    if (root) mo.observe(root, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])
}

export default function Chrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [subDone, setSubDone] = useState(false)

  useReveal()

  const setMenu = useCallback((open: boolean) => {
    setMenuOpen(open)
    document.body.style.overflow = open ? 'hidden' : ''
    requestAnimationFrame(() => (open ? closeRef.current : burgerRef.current)?.focus())
  }, [])

  // Close the mobile menu after a page change.
  useEffect(() => {
    document.body.style.overflow = ''
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenu(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen, setMenu])

  useEffect(() => () => void (document.body.style.overflow = ''), [])

  const openSubscribe = useCallback(() => {
    if (menuOpen) setMenu(false)
    setSubDone(false)
    dialogRef.current?.showModal()
  }, [menuOpen, setMenu])

  // Buttons inside pages (SubscribeButton) open the same dialog.
  useEffect(() => {
    window.addEventListener(SUBSCRIBE_EVENT, openSubscribe)
    return () => window.removeEventListener(SUBSCRIBE_EVENT, openSubscribe)
  }, [openSubscribe])

  return (
    <>
      <div className="demo">
        <span>
          <b>리뉴얼 시안</b> · kuuuma가 제작 중인 화면입니다. 공식 사이트는{' '}
          <a href={OFFICIAL_URL} target="_blank" rel="noopener">
            hamyoungwon.com
          </a>
          입니다.
        </span>
        <Link href="/work">← kuuuma 제작 사례로</Link>
      </div>

      <header className="hdr">
        <div className="wrap">
          <Link href={BASE} className="mark" aria-label="함영원입시전문학원 처음으로">
            <Wordmark />
          </Link>
          <Suspense fallback={<nav className="gnb" aria-label="주 메뉴" />}>
            <Gnb />
          </Suspense>
          <div className="hdr-r">
            <a href={ACADEMY.levelTestUrl} target="_blank" rel="noopener" className="news">
              레벨 테스트 신청
            </a>
            <Link href={`${BASE}/consult`} className="btn btn-gold btn-sm">
              상담 신청
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              aria-controls="hy-mnav"
              onClick={() => setMenu(true)}
            >
              <i />
            </button>
          </div>
        </div>
      </header>

      <div className={`mnav${menuOpen ? ' open' : ''}`} id="hy-mnav" role="dialog" aria-modal="true" aria-label="전체 메뉴" hidden={!menuOpen}>
        <div className="mnav-top">
          <span className="mark">
            <Wordmark />
          </span>
          <button ref={closeRef} type="button" className="burger" aria-label="메뉴 닫기" onClick={() => setMenu(false)} style={{ fontSize: 22 }}>
            ×
          </button>
        </div>
        {NAV.map((item) => (
          <details key={item.label}>
            <summary>{item.label}</summary>
            {item.sub.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMenu(false)}>
                {label}
              </Link>
            ))}
          </details>
        ))}
        <div className="mnav-cta">
          <Link href={`${BASE}/consult`} className="btn btn-gold" onClick={() => setMenu(false)}>
            상담 신청
          </Link>
          <a href={ACADEMY.levelTestUrl} target="_blank" rel="noopener" className="btn btn-ghost">
            레벨 테스트 신청 <External />
          </a>
          <button type="button" className="btn btn-ghost" onClick={openSubscribe}>
            설명회 알림 받기
          </button>
        </div>
      </div>

      <main>{children}</main>

      <footer className="ft">
        <div className="wrap">
          <div className="ft-grid">
            <div>
              <span className="mark" style={{ color: 'var(--ink)' }}>
                <Wordmark />
              </span>
              <p style={{ marginTop: 14, maxWidth: '26em' }}>믿을 수 있는 영어 교육의 시작. {ACADEMY.founded}년 개원.</p>
            </div>
            <div>
              <h4>찾아오시는 길</h4>
              <p className="tel">{ACADEMY.phone}</p>
              <p>
                {ACADEMY.address}
                <br />
                {ACADEMY.addressNote}
              </p>
            </div>
            <div>
              <h4>운영 시간</h4>
              {ACADEMY.hours.map(([d, h]) => (
                <p key={d}>
                  {d} {h}
                </p>
              ))}
              <p style={{ marginTop: 10 }}>
                대표 {ACADEMY.ceo} · 사업자등록번호 {ACADEMY.bizNo}
                <br />
                학원등록번호 {ACADEMY.regNo}
              </p>
            </div>
          </div>
          <div className="ft-bot">
            <nav aria-label="관련 사이트">
              <a href={ACADEMY.mathUrl} target="_blank" rel="noopener">
                함수학학원
              </a>
              <a href={`${OFFICIAL_URL}/page/privacy_policy`} target="_blank" rel="noopener">
                개인정보처리방침
              </a>
              <a href={`${OFFICIAL_URL}/page/terms_of_service`} target="_blank" rel="noopener">
                이용약관
              </a>
            </nav>
            <span>© 함영원입시전문학원 · 리뉴얼 시안 (kuuuma 제작)</span>
          </div>
        </div>
      </footer>

      <div className="float" role="group" aria-label="빠른 도구">
        <button type="button" onClick={openSubscribe}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 5h14v10H3zM3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
          설명회 알림
        </button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 16V4M5 9l5-5 5 5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
          맨 위로
        </button>
      </div>

      <nav className="mbar" aria-label="빠른 상담">
        <a href={ACADEMY.tel}>전화 상담</a>
        <a href={ACADEMY.kakaoUrl} target="_blank" rel="noopener">
          카카오톡
        </a>
        <Link href={`${BASE}/consult#form`} className="go">
          상담 신청
        </Link>
      </nav>

      <dialog
        ref={dialogRef}
        aria-labelledby="hy-sub-t"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
      >
        <div className="dlg">
          <button type="button" className="x" aria-label="닫기" onClick={() => dialogRef.current?.close()}>
            ✕
          </button>
          <h3 id="hy-sub-t">설명회 알림 받기</h3>
          <p>입시설명회 일정이 열리면 문자로 알려 드립니다.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubDone(true)
            }}
          >
            <input name="tel" inputMode="tel" placeholder="휴대폰 번호" aria-label="휴대폰 번호" autoComplete="off" />
            <div className="boxes">
              {['초등부', '중등부', '고등부', '외대부고'].map((x, i) => (
                <label key={x}>
                  <input type="checkbox" defaultChecked={i === 1} /> {x}
                </label>
              ))}
            </div>
            <button className="btn btn-gold" type="submit">
              신청하기
            </button>
            <p className="msg" role="status" style={{ fontSize: 13, color: subDone ? 'var(--gold-2)' : 'var(--ink-3)' }}>
              {subDone ? '리뉴얼 시안 화면이라 실제로 신청되지는 않습니다. 신청 완료 문구는 이렇게 보입니다.' : '리뉴얼 시안 화면이라 실제로 신청되지 않습니다.'}
            </p>
          </form>
        </div>
      </dialog>
    </>
  )
}
