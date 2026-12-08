import { useRef } from 'react'
import { SectionHead } from '../components/SectionHead'
import { method } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import s from './Method.module.css'

/** Quatro etapas ligadas por uma linha que se desenha com o scroll. */
export function Method() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      gsap.timeline({ scrollTrigger: { trigger: '[data-steps]', start: 'top 75%', end: 'top 30%', scrub: 1 } })
        .fromTo('[data-line]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        .from('[data-dot]', { scale: 0.2, autoAlpha: 0, ease: 'back.out(2)', duration: 0.2, stagger: 0.27 }, 0)
        .from('[data-step-text]', { y: 24, autoAlpha: 0, ease: 'enter', duration: 0.2, stagger: 0.27 }, 0.05)
    })
  }, { scope: root })

  return (
    <section ref={root} id="metodo" className={s.method} aria-labelledby="metodo-title">
      <SectionHead id="metodo-title" title={method.title} lead={method.lead} />
      <div data-steps className={s.wrap}>
        <svg className={s.track} aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 2">
          <line data-line x1="0" y1="1" x2="100" y2="1" pathLength={1} />
        </svg>
        <ol className={s.steps}>
        {method.steps.map((step, i) => (
          <li key={step.title} className={s.step}>
            <span data-dot className={s.dot}>{i + 1}</span>
            <div data-step-text>
              <h3 className={`display ${s.title}`}>{step.title}</h3>
              <p className={s.text}>{step.text}</p>
            </div>
          </li>
        ))}
        </ol>
      </div>
    </section>
  )
}
