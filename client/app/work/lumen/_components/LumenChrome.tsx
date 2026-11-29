'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { CAMPUSES, LUMEN_BASE, NAV } from '@/lib/lumen/data'
import { Mark } from './parts'

/** Marks the current top-level menu: 학원 소개 / a division / 합격·소식. */
function useActiveLabel(): string | null {
  const pathname = usePathname()
  const params = useSearchParams()
  if (pathname.startsWith(`${LUMEN_BASE}/about`)) return '학원 소개'
  if (pathname.startsWith(`${LUMEN_BASE}/news`)) return '합격·소식'
  if (pathname.startsWith(`${LUMEN_BASE}/courses`)) {
    const d = params.get('d') ?? 'high'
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
    const els = document.querySelectorAll<HTMLElement>('.lumen .rv-in:not(.on)')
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
    const root = document.querySelector('.lumen main')
    const mo = new MutationObserver(() =>
      document.querySelectorAll<HTMLElement>('.lumen .rv-in:not(.on)').forEach((el) => io.observe(el)),
    )
    if (root) mo.observe(root, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])
}

export default function LumenChrome({ children }: { children: ReactNode }) {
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

  const openSubscribe = () => {
    if (menuOpen) setMenu(false)
    setSubDone(false)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <div className="demo">
        <span>
          <b>포트폴리오 데모</b> · 가상의 학원입니다. 이름, 수치, 연락처, 후기는 모두 예시입니다.
        </span>
        <Link href="/work">← kuuuma 제작 사례로</Link>
      </div>

      <header className="hdr">
        <div className="wrap">
          <Link href={LUMEN_BASE} className="mark" aria-label="루멘 입시영어 처음으로">
            <Mark />
            <b>LUMEN</b>
          </Link>
          <Suspense fallback={<nav className="gnb" aria-label="주 메뉴" />}>
            <Gnb />
          </Suspense>
          <div className="hdr-r">
            <button type="button" className="news" onClick={openSubscribe}>
              소식 받기
            </button>
            <Link href={`${LUMEN_BASE}/consult`} className="btn btn-gold btn-sm">
              상담 신청
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              aria-controls="lumen-mnav"
              onClick={() => setMenu(true)}
            >
              <i />
            </button>
          </div>
        </div>
      </header>

      <div className={`mnav${menuOpen ? ' open' : ''}`} id="lumen-mnav" role="dialog" aria-modal="true" aria-label="전체 메뉴" hidden={!menuOpen}>
        <div className="mnav-top">
          <span className="mark">
            <Mark />
            <b>LUMEN</b>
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
          <Link href={`${LUMEN_BASE}/consult`} className="btn btn-gold" onClick={() => setMenu(false)}>
            상담 신청
          </Link>
          <button type="button" className="btn btn-ghost" onClick={openSubscribe}>
            소식 받기
          </button>
        </div>
      </div>

      <main>{children}</main>

      <footer className="ft">
        <div className="wrap">
          <div className="ft-grid">
            <div>
              <span className="mark" style={{ color: 'var(--ink)' }}>
                <Mark />
                <b>LUMEN</b>
              </span>
              <p style={{ marginTop: 14, maxWidth: '24em' }}>읽는 힘이 점수가 되기까지. 대치동 입시 영어 루멘.</p>
            </div>
            {CAMPUSES.map((c) => (
              <div key={c.name}>
                <h4>
                  {c.name} · {c.divisions}
                </h4>
                <p className="tel">{c.phone}</p>
                <p>
                  {c.addr}
                  <br />
                  학원 등록 제0000호 · 사업자 000-00-00000
                </p>
              </div>
            ))}
          </div>
          <div className="ft-bot">
            <nav aria-label="약관">
              <a href="#">개인정보처리방침</a>
              <a href="#">이용약관</a>
              <a href="#">환불 규정</a>
            </nav>
            <span>© 루멘 입시영어 · 가상의 학원, kuuuma 포트폴리오 데모</span>
          </div>
        </div>
      </footer>

      <div className="float" role="group" aria-label="빠른 도구">
        <button type="button" onClick={openSubscribe}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 5h14v10H3zM3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
          소식 받기
        </button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 16V4M5 9l5-5 5 5" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
          맨 위로
        </button>
      </div>

      <nav className="mbar" aria-label="빠른 상담">
        <a href="tel:020000003">전화 상담</a>
        <Link href={`${LUMEN_BASE}/consult#form`}>카카오톡</Link>
        <Link href={`${LUMEN_BASE}/consult#form`} className="go">
          상담 예약
        </Link>
      </nav>

      <dialog
        ref={dialogRef}
        aria-labelledby="lumen-sub-t"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
      >
        <div className="dlg">
          <button type="button" className="x" aria-label="닫기" onClick={() => dialogRef.current?.close()}>
            ✕
          </button>
          <h3 id="lumen-sub-t">루멘 소식 받기</h3>
          <p>설명회 일정과 학교별 시험 자료를 문자로 보내 드립니다.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubDone(true)
            }}
          >
            <input name="tel" inputMode="tel" placeholder="휴대폰 번호" aria-label="휴대폰 번호" autoComplete="off" />
            <div className="boxes">
              {['초등', '중등', '고등', '국제'].map((x, i) => (
                <label key={x}>
                  <input type="checkbox" defaultChecked={i === 2} /> {x}
                </label>
              ))}
            </div>
            <button className="btn btn-gold" type="submit">
              신청하기
            </button>
            <p className="msg" role="status" style={{ fontSize: 13, color: subDone ? 'var(--gold-2)' : 'var(--ink-3)' }}>
              {subDone ? '데모 화면이라 실제로 신청되지는 않습니다. 신청 완료 문구는 이렇게 보입니다.' : '데모 화면이라 실제로 신청되지 않습니다.'}
            </p>
          </form>
        </div>
      </dialog>
    </>
  )
}
