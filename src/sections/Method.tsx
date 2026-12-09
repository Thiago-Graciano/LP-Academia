import { useRef } from 'react'
import { SectionHead } from '../components/SectionHead'
import { method } from '../content'
import { gsap, MEDIA, ScrollTrigger, useGSAP } from '../lib/motion'
import s from './Method.module.css'

/** Marca como "alcançadas" as etapas até `index`; o CSS cuida da transição de cada uma. */
function markReached(steps: HTMLElement[], index: number) {
  steps.forEach((step, i) => step.toggleAttribute('data-reached', i <= index))
}

/**
 * Quatro etapas ligadas por uma linha de progresso.
 * Desktop: a seção fixa na tela e a linha cresce com o scroll; cada etapa acende
 * exatamente quando a linha chega na bolinha dela (ritmo igual entre as quatro).
 * Mobile: sem linha, cada etapa acende ao entrar na tela.
 */
export function Method() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const steps = gsap.utils.toArray<HTMLElement>('[data-step]')
    const mm = gsap.matchMedia()
    markReached(steps, 0)

    mm.add(`${MEDIA.motion} and ${MEDIA.desktop}`, () => {
      const lastStep = steps.length - 1
      const tl = gsap.timeline({
        // 'bottom bottom': fixa quando a linha das etapas está inteira na tela, mesmo em notebook baixo.
        scrollTrigger: { trigger: root.current, start: 'bottom bottom', end: '+=110%', pin: true, scrub: 0.8 },
        onUpdate() {
          // A linha ocupa 85% da timeline; os 15% finais seguram a última etapa acesa antes de soltar.
          const line = Math.min(1, tl.progress() / 0.85)
          markReached(steps, Math.floor(line * lastStep + 0.001))
        },
      })
      tl.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.85 })
        .to({}, { duration: 0.15 })
    })

    mm.add(`${MEDIA.motion} and (max-width: 899px)`, () => {
      const triggers = steps.map((step) =>
        ScrollTrigger.create({ trigger: step, start: 'top 82%', once: true, onEnter: () => step.toggleAttribute('data-reached', true) }),
      )
      return () => triggers.forEach((t) => t.kill())
    })
  }, { scope: root })

  return (
    <section ref={root} id="metodo" className={s.method} aria-labelledby="metodo-title">
      <SectionHead id="metodo-title" title={method.title} lead={method.lead} />
      <div className={s.wrap}>
        <div className={s.track} aria-hidden="true"><span data-progress className={s.progress} /></div>
        <ol className={s.steps}>
          {method.steps.map((step, i) => (
            <li key={step.title} data-step className={s.step}>
              <span className={s.dot}>{i + 1}</span>
              <div className={s.body}>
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
