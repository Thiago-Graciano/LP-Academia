# FORJA — academia

Landing page conceitual de portfólio, desenhada no Figma e feita em React + TypeScript + Vite, com animações de scroll em GSAP.

A palavra FORJA é um furo numa camada preta (máscara SVG). Com o scroll, ela cresce a partir da haste do F até a foto do atleta ocupar a tela. Também tem fitas de segurança que andam em sentidos opostos, a linha do método que se desenha e uma barra fixa que ganha anilhas conforme a página é lida.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
npm run lint
npm test
```

## Onde mexer

- **Textos, preços, contato e imagens:** `src/content.ts`. Quase toda alteração começa e termina nesse arquivo.
- **Número do WhatsApp:** `brand.whatsapp` em `src/content.ts` (só dígitos, com DDI e DDD, ex.: `5543999999999`).
- **Cores e fontes:** variáveis no topo de `src/styles/global.css`.
- **Seções:** `src/sections/`, uma por arquivo, cada uma com seu CSS Module ao lado.
- **Animações:** ficam dentro do `useGSAP` de cada seção. As curvas de easing e o registro dos plugins estão em `src/lib/motion.ts`.

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: Workers & Pages → Create → Pages → Connect to Git e escolha este repositório.
2. Build command: `npm run build` · Build output directory: `dist`.
3. A versão do Node vem do arquivo `.node-version`. O arquivo `public/_headers` deixa os arquivos com hash em cache por um ano.

## Acessibilidade

Com `prefers-reduced-motion` ativado, nenhuma animação de scroll roda e as seções animadas viram blocos normais, com o mesmo conteúdo.
