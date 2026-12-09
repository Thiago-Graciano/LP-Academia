import { useState } from 'react'
import { SectionHead } from '../components/SectionHead'
import { modalities } from '../content'
import s from './Modalities.module.css'

/** Cards que se expandem: um aberto por vez, por hover, clique ou teclado. */
export function Modalities() {
  const [active, setActive] = useState(0)

  return (
    <section id="modalidades" className={s.section} aria-labelledby="modalidades-title">
      <SectionHead id="modalidades-title" title={modalities.title} lead={modalities.lead} />
      <div className={s.cards}>
        {modalities.items.map((m, i) => (
          <button
            key={m.name}
            type="button"
            className={s.card}
            aria-expanded={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <img className={s.photo} src={m.image} alt="" loading="lazy" style={{ objectPosition: m.position }} />
            <span className={s.shade} />
            <span className={s.name}>{m.name}</span>
            <span className={s.plus} aria-hidden="true">+</span>
            <span className={s.body}>
              <span className={s.tags}>{m.tags.map((t) => <span key={t}>{t}</span>)}</span>
              <span className={s.text}>{m.text}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
