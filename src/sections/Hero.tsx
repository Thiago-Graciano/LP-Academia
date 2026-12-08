import { useRef } from 'react'
import { brand, cta, hero } from '../content'
import { gsap, MEDIA, useGSAP } from '../lib/motion'
import { whatsappLink } from '../lib/whatsapp'
import s from './Hero.module.css'

/**
 * Hero fixado (pin) por 200% da tela. A palavra FORJA é um furo numa camada preta (máscara SVG):
 * ela cresce a partir da haste do F até a foto do atleta ocupar a tela inteira.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const word = useRef<SVGTextElement>(null)
  const ruler = useRef<SVGTextElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(MEDIA.motion, () => {
      // O navegador não mede texto dentro de <mask>, então medimos a cópia invisível (ruler).
      // O zoom parte do centro da haste do F (27% da largura da letra, medido na fonte real).
      const origin = { x: 0, y: 0 }
      const measure = () => {
        const f = ruler.current!.getExtentOfChar(0)
        origin.x = f.x + f.width * 0.27
        origin.y = f.y + f.height * 0.5
      }
      measure()
      const zoom = { scale: 1 }
      const applyZoom = () => {
        const { x, y } = origin
        word.current!.setAttribute('transform', `translate(${x} ${y}) scale(${zoom.scale}) translate(${-x} ${-y})`)
      }

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          onRefresh: () => { measure(); applyZoom() }, // fonte carregada ou tela redimensionada
        },
      })
        .to('[data-intro]', { autoAlpha: 0, y: -48, ease: 'enter', duration: 0.2, stagger: 0.03 }, 0)
        .to('[data-glow]', { autoAlpha: 0, duration: 0.3 }, 0)
        .fromTo('[data-photo]', { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
        .to(zoom, { scale: 16, ease: 'zoom', duration: 0.55, onUpdate: applyZoom }, 0.08)
        // O Chrome para de desenhar glifos gigantes; a camada preta some no fim do zoom.
        .to('[data-overlay]', { autoAlpha: 0, duration: 0.15 }, 0.45)
        .from('[data-outro-bg]', { autoAlpha: 0, duration: 0.25 }, 0.62)
        .from('[data-outro] > *', { autoAlpha: 0, y: 60, ease: 'enter', duration: 0.25, stagger: 0.06 }, 0.68)
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" className={s.hero} aria-labelledby="hero-title">
      <div className={s.stage}>
        <img data-photo className={s.photo} src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
        <svg className={s.mask} aria-hidden="true">
          <defs>
            <mask id="forja-mask">
              <rect width="100%" height="100%" fill="white" />
              <text ref={word} className={s.word} x="50%" y="47%" textAnchor="middle" dominantBaseline="central" fill="black">
                {brand.name}
              </text>
            </mask>
          </defs>
          <rect data-overlay width="100%" height="100%" fill="var(--black)" mask="url(#forja-mask)" />
          <text ref={ruler} className={s.word} x="50%" y="47%" textAnchor="middle" dominantBaseline="central" fill="none">
            {brand.name}
          </text>
        </svg>
        <div data-glow className={s.glow} />

        <p data-intro className={s.tagline}>{hero.tagline}</p>
        <div data-intro className={s.intro}>
          <h1 id="hero-title" className="sr-only">{brand.name}: {hero.tagline}</h1>
          <p className={s.lead}>{hero.lead}</p>
          <div className={s.ctas}>
            <a className="btn" data-variant="primary" href={whatsappLink(brand.whatsapp, cta.message)} target="_blank" rel="noreferrer">
              Agendar aula experimental
            </a>
            <a className="btn" data-variant="ghost" href="#planos">Ver planos</a>
          </div>
        </div>
        <p data-intro className={s.hint}>Role para entrar <span aria-hidden="true">↓</span></p>
      </div>

      <div className={s.outro}>
        <div data-outro-bg className={s.shade} />
        <div data-outro className={s.outroContent}>
          <p className={`display ${s.outroTitle}`}>{hero.outroTitle}</p>
          <hr className={s.rule} />
          <dl className={s.stats}>
            {hero.stats.map((st) => (
              <div key={st.label}>
                <dt className="display">{st.value}</dt>
                <dd>{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
