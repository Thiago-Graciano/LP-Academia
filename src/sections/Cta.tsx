import { brand, cta } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Cta.module.css'

export function Cta() {
  return (
    <section id="contato" className={s.section} aria-labelledby="cta-title">
      <h2 id="cta-title" className={`display ${s.title}`}>{cta.title}</h2>
      <div className={s.side}>
        <p className={s.text}>{cta.text}</p>
        <a className="btn" data-variant="dark" href={whatsappLink(brand.whatsapp, cta.message)} target="_blank" rel="noreferrer">
          {cta.button}
        </a>
        <address className={s.info}>
          {cta.info.map((line) => <span key={line}>{line}</span>)}
        </address>
      </div>
    </section>
  )
}
