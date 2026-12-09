import { useRef, type CSSProperties } from 'react'
import { SectionHead } from '../components/SectionHead'
import { brand, plans } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Plans.module.css'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const monthly = plans.items[0].price // o plano mensal é a base para calcular a economia

/** Barra com `pairs` pares de anilhas: quanto maior o compromisso, mais carga na barra. */
function Barbell({ pairs }: { pairs: number }) {
  return (
    <svg className={s.barbell} viewBox="0 0 240 64" aria-hidden="true">
      <rect className={s.shaft} x="4" y="29" width="232" height="6" rx="3" />
      <rect className={s.collar} x="62" y="24" width="8" height="16" rx="2" />
      <rect className={s.collar} x="170" y="24" width="8" height="16" rx="2" />
      {Array.from({ length: pairs }, (_, i) => (
        <g key={i} data-pair style={{ '--i': i } as CSSProperties}>
          <rect data-side="left" className={s.plate} x={50 - i * 13} y={6 + i * 4} width="11" height={52 - i * 8} rx="3" />
          <rect data-side="right" className={s.plate} x={179 + i * 13} y={6 + i * 4} width="11" height={52 - i * 8} rx="3" />
        </g>
      ))}
    </svg>
  )
}

/**
 * Planos como carga na barra: o mensal tem um par de anilhas, o trimestral dois e o anual três.
 * Ao entrar na tela as anilhas encaixam e o preço "sobe" até o valor; no hover o card inclina
 * acompanhando o mouse e a barra é levantada. O trimestral (recomendado) fica em destaque.
 */
export function Plans() {
  const root = useRef<HTMLElement>(null)

  useGSAP((_, contextSafe) => {
    const mm = gsap.matchMedia()
    mm.add(MEDIA.motion, () => {
      gsap.utils.toArray<HTMLElement>('[data-plan]').forEach((card, i) => {
        const price = card.querySelector<HTMLElement>('[data-price]')!
        const counter = { value: 0 }
        gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%', once: true }, delay: i * 0.12 })
          .from(card, { y: 60, autoAlpha: 0, duration: 0.8, ease: 'enter' })
          .from(card.querySelectorAll('[data-side="left"]'), { x: -40, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, 0.25)
          .from(card.querySelectorAll('[data-side="right"]'), { x: 40, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, 0.25)
          .to(counter, {
            value: Number(price.dataset.price),
            duration: 1,
            ease: 'power2.out',
            snap: { value: 1 },
            onUpdate: () => { price.textContent = brl.format(counter.value) },
          }, 0.2)
      })
    })

    // Inclinação 3D seguindo o mouse (só em quem tem mouse e aceita animação).
    mm.add(`${MEDIA.motion} and (hover: hover)`, () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-plan]')
      const cleanups = cards.map((card) => {
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' })
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' })
        const move = contextSafe!((e: PointerEvent) => {
          const box = card.getBoundingClientRect()
          ry(((e.clientX - box.left) / box.width - 0.5) * 10)
          rx(-((e.clientY - box.top) / box.height - 0.5) * 8)
        })
        const leave = contextSafe!(() => { rx(0); ry(0) })
        card.addEventListener('pointermove', move)
        card.addEventListener('pointerleave', leave)
        return () => {
          card.removeEventListener('pointermove', move)
          card.removeEventListener('pointerleave', leave)
        }
      })
      return () => cleanups.forEach((c) => c())
    })
  }, { scope: root })

  return (
    <section ref={root} id="planos" className={s.section} aria-labelledby="planos-title">
      <SectionHead id="planos-title" title={plans.title} lead={plans.lead} />
      <div className={s.grid}>
        {plans.items.map((p) => {
          const saving = (monthly - p.price) * p.months
          return (
            <article key={p.name} data-plan className={s.card} data-featured={p.featured ?? false}>
              {p.featured && <span className={s.tape} aria-hidden="true"><span>Mais escolhido</span><span>Mais escolhido</span><span>Mais escolhido</span></span>}
              <Barbell pairs={p.plates} />
              <header className={s.top}>
                <h3 className={`display ${s.name}`}>{p.name}</h3>
                <span className={s.load}>{p.load}</span>
              </header>
              <p className={s.price}>
                <span className="display" data-price={p.price}>{brl.format(p.price)}</span> por mês
              </p>
              <p className={s.saving} data-empty={saving === 0}>
                {saving > 0 ? `Você economiza ${brl.format(saving)} ${p.months === 12 ? 'por ano' : 'no trimestre'}` : 'Sem fidelidade'}
              </p>
              <p className={s.text}>{p.text}</p>
              <ul className={s.features}>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a
                className="btn"
                data-variant={p.featured ? 'dark' : 'primary'}
                href={whatsappLink(brand.whatsapp, `Oi! Quero começar no plano ${p.name} da FORJA.`)}
                target="_blank"
                rel="noreferrer"
              >
                Começar no {p.name}
              </a>
            </article>
          )
        })}
      </div>
      <ul className={s.assurances}>
        {plans.assurances.map((a) => <li key={a}>{a}</li>)}
      </ul>
    </section>
  )
}
