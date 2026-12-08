import { SectionHead } from '../components/SectionHead'
import { brand, plans } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Plans.module.css'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export function Plans() {
  return (
    <section id="planos" className={s.section} aria-labelledby="planos-title">
      <SectionHead id="planos-title" title={plans.title} lead={plans.lead} />
      <div className={s.grid}>
        {plans.items.map((p) => (
          <article key={p.name} className={s.card} data-featured={p.featured ?? false}>
            <header className={s.top}>
              <h3 className={`display ${s.name}`}>{p.name}</h3>
              {p.featured && <span className={s.badge}>Mais escolhido</span>}
            </header>
            <p className={s.price}>
              <span className="display">{brl.format(p.price)}</span> por mês
            </p>
            <p className={s.text}>{p.text}</p>
            <ul className={s.features}>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a
              className="btn"
              data-variant="dark"
              href={whatsappLink(brand.whatsapp, `Oi! Quero começar no plano ${p.name} da FORJA.`)}
              target="_blank"
              rel="noreferrer"
            >
              Começar no {p.name}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
