import { useRef } from 'react'
import { testimonials } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Testimonials.module.css'

const initials = (name: string) => name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export function Testimonials() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      // Letreiro vazado anda mais devagar que o scroll (parallax horizontal).
      gsap.fromTo('[data-marquee]', { xPercent: 0 }, {
        xPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  }, { scope: root })

  const { main, others, marquee } = testimonials
  return (
    <section ref={root} className={s.section} aria-label="Depoimentos de alunos">
      <p data-marquee className={s.marquee} aria-hidden="true">{marquee.repeat(4)}</p>
      <figure className={s.main}>
        <blockquote className="display">“{main.quote}”</blockquote>
        <figcaption className={s.who}>
          <span className={s.avatar} aria-hidden="true">{initials(main.name)}</span>
          <span><strong>{main.name}</strong><br />{main.detail}</span>
        </figcaption>
      </figure>
      <ul className={s.cards}>
        {others.map((t) => (
          <li key={t.name}>
            <figure className={s.card}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>{t.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
