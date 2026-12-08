import { useState, type CSSProperties } from 'react'
import { ScrollTrigger, useGSAP } from '../lib/motion'
import s from './LoadBar.module.css'

const PAIRS = 4
const BASE_KG = 30
const KG_PER_PAIR = 20

/** Barra fixa na tela que ganha um par de anilhas a cada trecho da página lido. */
export function LoadBar() {
  const [plates, setPlates] = useState(0)
  const [visible, setVisible] = useState(false)

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '#metodo',
      endTrigger: '#contato',
      start: 'top 80%',
      end: 'bottom bottom',
      onToggle: (self) => setVisible(self.isActive),
      // React ignora o setState quando o número não muda, então isso não re-renderiza a cada pixel.
      onUpdate: (self) => setPlates(Math.min(PAIRS, Math.floor(self.progress * (PAIRS + 1)))),
    })
  })

  return (
    <div className={s.widget} data-visible={visible} aria-hidden="true">
      <div className={s.bar}>
        <span className={s.shaft} />
        {Array.from({ length: PAIRS }, (_, i) => (
          <span key={i} className={s.pair} data-on={i < plates} style={{ '--i': i } as CSSProperties}>
            <span className={s.plate} />
            <span className={s.plate} />
          </span>
        ))}
      </div>
      <div>
        <small className={s.label}>Carga do scroll</small>
        <strong className={s.kg}>{BASE_KG + plates * KG_PER_PAIR} kg</strong>
      </div>
    </div>
  )
}
