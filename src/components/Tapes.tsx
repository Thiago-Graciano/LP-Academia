import { useRef } from 'react'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Tapes.module.css'

type Props = { first: string; second: string }

const REPEAT = 8

/** Duas fitas de segurança cruzadas que andam em sentidos opostos conforme o scroll. */
export function Tapes({ first, second }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      const scrollTrigger = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('[data-tape="a"]', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger })
      gsap.fromTo('[data-tape="b"]', { xPercent: -30 }, { xPercent: 0, ease: 'none', scrollTrigger })
    })
  }, { scope: root })

  const row = (text: string) =>
    Array.from({ length: REPEAT }, (_, i) => (
      <span key={i} className={s.item}>{text}<i className={s.diamond} /></span>
    ))

  return (
    <div ref={root} className={s.tapes} aria-hidden="true">
      <div className={`${s.tape} ${s.dark}`} data-tape="b">{row(second)}</div>
      <div className={`${s.tape} ${s.yellow}`} data-tape="a">{row(first)}</div>
    </div>
  )
}
