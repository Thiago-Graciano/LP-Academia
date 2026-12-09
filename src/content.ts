// Todo o texto, preço e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import atleta from './assets/images/atleta.webp'
import estudio from './assets/images/estudio.webp'

export const brand = {
  name: 'FORJA',
  whatsapp: '5500000000000', // trocar pelo número real do cliente (só dígitos, com DDI e DDD)
}

export const nav = [
  { label: 'Método', href: '#metodo' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Planos', href: '#planos' },
  { label: 'Unidade', href: '#contato' },
]

export const hero = {
  tagline: 'Estúdio de força e condicionamento',
  lead: 'Treino de força com treinador do seu lado do primeiro ao último exercício. Turmas de até 8 pessoas e plano revisado a cada 8 semanas.',
  image: atleta,
  imageAlt: 'Atleta levantando uma barra carregada em um galpão de concreto',
  outroTitle: 'Força se constrói\ncom método.',
  stats: [
    { value: '8', label: 'alunos por turma, no máximo' },
    { value: '6h às 23h', label: 'de segunda a sábado' },
    { value: '1.200', label: 'alunos treinando hoje' },
  ],
}

export const tapes = { first: 'FORÇA COM MÉTODO', second: 'SEM ATALHO' }

export const method = {
  title: 'Um plano que muda\njunto com você.',
  lead: 'Ninguém entra na FORJA para seguir planilha genérica. Cada aluno passa por quatro etapas que se repetem a cada ciclo.',
  steps: [
    { title: 'Avaliação', text: 'Composição corporal, mobilidade e histórico de lesões em 40 minutos.' },
    { title: 'Plano sob medida', text: 'Seu treinador monta a periodização com metas para as próximas 8 semanas.' },
    { title: 'Treino acompanhado', text: 'Turmas de até 8 pessoas, com correção de movimento em cada série.' },
    { title: 'Reavaliação', text: 'No fim do ciclo medimos de novo e ajustamos cargas e objetivos.' },
  ],
}

export const modalities = {
  title: 'Escolha por onde\ncomeçar.',
  lead: 'Quatro modalidades no mesmo plano. Você pode combinar como quiser ao longo da semana.',
  items: [
    { name: 'Funcional', text: 'Circuitos com kettlebell, remo e trenó para ganhar fôlego e força ao mesmo tempo.', tags: ['45 min', 'Todos os níveis', 'Até 8 pessoas'], image: estudio, position: '30% 50%' },
    { name: 'Força', text: 'Agachamento, terra e supino com progressão de carga planejada e técnica revisada.', tags: ['60 min', 'Iniciante ao avançado', 'Até 6 pessoas'], image: atleta, position: '45% 40%' },
    { name: 'Mobilidade', text: 'Sessões curtas para soltar quadril, ombros e coluna e treinar sem dor.', tags: ['30 min', 'Todos os níveis', 'Até 10 pessoas'], image: estudio, position: '85% 50%' },
    { name: 'Corrida', text: 'Treino de corrida com técnica de passada e planilha para provas de 5 e 10 km.', tags: ['50 min', 'Iniciante ao avançado', 'Até 12 pessoas'], image: estudio, position: '95% 60%' },
  ],
}

export const plans = {
  title: 'Planos sem\nletra miúda.',
  lead: 'Quanto mais tempo de plano, mais carga na barra e menos peso no bolso.',
  // `plates`: pares de anilhas no desenho da barra. `months`: duração, para calcular a economia.
  items: [
    { name: 'Mensal', price: 219, months: 1, plates: 1, load: 'Carga leve', text: 'Para conhecer o método sem compromisso longo.', features: ['Treinos ilimitados em turma', 'Avaliação física inicial', 'Seus treinos no aplicativo'] },
    { name: 'Trimestral', price: 189, months: 3, plates: 2, load: 'Carga certa', text: 'O ciclo completo de 8 semanas, com reavaliação.', features: ['Tudo do plano Mensal', 'Reavaliação a cada 8 semanas', 'Uma sessão individual por mês'], featured: true },
    { name: 'Anual', price: 159, months: 12, plates: 3, load: 'Carga máxima', text: 'Para quem quer resultado e constância no ano todo.', features: ['Tudo do plano Trimestral', 'Plano alimentar com nutricionista parceira', 'Congelamento de até 30 dias'] },
  ],
  assurances: ['Sem taxa de matrícula', 'Primeira aula por nossa conta', 'Cancele avisando com 30 dias'],
}

export const testimonials = {
  marquee: 'SEM DESCULPAS ■ SEM ATALHOS ■ ',
  main: {
    quote: 'Em seis meses a dor nas costas sumiu e minha carga no terra dobrou. Faz diferença ter alguém corrigindo cada repetição.',
    name: 'Camila Rocha',
    detail: 'Aluna há 2 anos, turma das 7h',
  },
  others: [
    { quote: 'Nunca tinha pisado numa academia. Na FORJA aprendi a treinar antes de pensar em carga.', name: 'Rafael M., 34 anos' },
    { quote: 'A reavaliação a cada 8 semanas me mantém motivada. Eu vejo o número mudar.', name: 'Luana P., 29 anos' },
    { quote: 'Turma pequena muda tudo. O treinador sabe meu nome, minhas lesões e meus limites.', name: 'Jorge A., 52 anos' },
  ],
}

export const cta = {
  title: 'Primeira aula\npor nossa conta.',
  text: 'Agende pelo WhatsApp, venha com roupa de treino e a gente cuida do resto. A avaliação inicial já está incluída.',
  button: 'Agendar pelo WhatsApp',
  message: 'Oi! Quero agendar minha aula experimental na FORJA.',
  info: ['Rua das Palmeiras, 1200, Centro', 'Segunda a sexta, das 6h às 23h', 'Sábado, das 8h às 14h'],
}

export const footer = {
  columns: [
    { title: 'Estúdio', items: ['Método', 'Modalidades', 'Planos'] },
    { title: 'Contato', items: ['WhatsApp', 'Instagram', 'E-mail'] },
    { title: 'Horários', items: ['Seg a sex, 6h às 23h', 'Sábado, 8h às 14h'] },
  ],
  legal: '© 2026 FORJA Estúdio de Força. Projeto conceitual de portfólio.',
}
