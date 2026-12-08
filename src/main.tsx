import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/manrope'
import './styles/global.css'
import { prefersMotion } from './lib/motion'
import App from './App'

// Sem animação (prefers-reduced-motion), as camadas do hero viram blocos normais. Ver global.css.
document.documentElement.classList.toggle('motion', prefersMotion())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
