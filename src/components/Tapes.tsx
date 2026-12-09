import { useRef } from 'react'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Tapes.module.css'

type Props = { first: string; second: string }

/**
 * Repetições de cada frase. Com 16, a fita tem ~3x a largura de uma tela Full HD,
 * então sobra fita dos dois lados mesmo depois de andar SHIFT% no scroll.
 */
const REPEAT = 16
/** Quanto cada fita anda (em % da própria largura) do início ao fim do scroll. */
const SHIFT = 8

/** Duas fitas de segurança cruzadas em X que andam em sentidos opostos conforme o scroll. */
export function Tapes({ first, second }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      const scrollTrigger = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('[data-tape="a"]', { xPercent: SHIFT }, { xPercent: -SHIFT, ease: 'none', scrollTrigger })
      gsap.fromTo('[data-tape="b"]', { xPercent: -SHIFT }, { xPercent: SHIFT, ease: 'none', scrollTrigger })
    })
  }, { scope: root })

  const row = (text: string) =>
    Array.from({ length: REPEAT }, (_, i) => (
      <span key={i} className={s.item}>{text}<i className={s.diamond} /></span>
    ))

  return (
    <div ref={root} className={s.tapes} aria-hidden="true">
      {/* A fita (fundo, giro, posição) fica parada; só o texto dentro dela anda. */}
      <div className={`${s.tape} ${s.dark}`}><div className={s.track} data-tape="b">{row(second)}</div></div>
      <div className={`${s.tape} ${s.yellow}`}><div className={s.track} data-tape="a">{row(first)}</div></div>
    </div>
  )
}
