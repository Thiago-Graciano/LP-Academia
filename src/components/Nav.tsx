import { brand, cta, nav } from '../content'
import { whatsappLink } from '../lib/whatsapp'
import s from './Nav.module.css'

export function Nav() {
  return (
    <header className={s.nav}>
      <a href="#top" className={s.logo}>{brand.name}</a>
      <nav aria-label="Seções">
        <ul className={s.links}>
          {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
      <a className={`btn ${s.cta}`} data-variant="primary" href={whatsappLink(brand.whatsapp, cta.message)} target="_blank" rel="noreferrer">
        Aula experimental
      </a>
    </header>
  )
}
