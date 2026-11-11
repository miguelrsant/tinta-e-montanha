// Dados deste site para SEO e agentes de IA (seo/kit.mjs monta o resto). O texto da home sai dos capítulos do site.
import { STORY } from '../src/story.js';

const semMarca = (t) => t.replace(/\*/g, '');
const [capa, ...capitulos] = STORY;

export default {
  url: 'https://tinta-e-montanha.vercel.app',
  name: 'Tinta & Montanha',
  article: '',
  kind: 'a história do Kasato Maru pintada em tinta',
  title: 'Tinta & Montanha · A história do Kasato Maru pintada em tinta',
  description:
    'A história real dos primeiros imigrantes japoneses no Brasil, que chegaram no Kasato Maru em 1908, pintada em tinta e contada em música. Tudo feito com código.',
  headline: semMarca(capa.title),
  genre: 'Narrativa visual interativa',
  keywords: ['Kasato Maru', 'imigração japonesa no Brasil', '1908', 'pintura a tinta', 'shan shui', 'arte generativa', 'Canvas 2D', 'Web Audio'],
  knowsAbout: ['Canvas 2D', 'Web Audio', 'arte generativa'],
  ogImage: '/og.jpg',
  ogAlt: 'O título As raízes que atravessaram o mar ao lado de uma pintura a tinta com montanhas, um pinheiro e o sol vermelho',
  updated: '2026-11-11',
  repo: 'https://github.com/miguelrsant/tinta-e-montanha',
  iconTags: `<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 64'><rect width='32' height='64' rx='3' fill='%239b2b2b'/><text x='16' y='28' font-size='22' text-anchor='middle' fill='%23f5eee2'>塞</text><text x='16' y='54' font-size='22' text-anchor='middle' fill='%23f5eee2'>翁</text></svg>">`,
  theme: {
    bg: '#efebe3',
    text: '#141210',
    muted: '#3d3a35',
    accent: '#a8651e',
    line: '#c9c4ba',
    display: '"Instrument Serif","Times New Roman",serif',
    body: 'Georgia,"Times New Roman",serif',
    mono: '"JetBrains Mono",ui-monospace,Menlo,monospace',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap',
  },
  home: {
    h1: `Tinta & Montanha: ${semMarca(capa.title).toLowerCase()}`,
    lead: [
      capa.body,
      'Em 1908, o navio Kasato Maru (笠戸丸) levou 781 pessoas de Kobe a Santos, em 52 dias de mar. O site conta essa travessia em oito capítulos, cada um com uma pintura animada no estilo da pintura chinesa a tinta (shan shui) e o seu arranjo musical. Dá para assistir com música, ler no próprio ritmo ou em silêncio.',
    ],
    sections: [
      { h: 'A história em oito capítulos' },
      ...capitulos.map((c) => ({ h: c.eyebrow.replace(' · ', ': '), sub: true, p: [semMarca(c.title), c.body, `Na pintura: ${c.caption[0]} (${c.caption[1]}).`] })),
      {
        h: 'Como é feito',
        p: [
          'O site não usa nenhuma imagem nem arquivo de áudio. As montanhas, os pinheiros, as cerejeiras, o navio, a névoa e o mar são desenhados em Canvas 2D, com pincéis escritos em código. A trilha é original e tocada na hora pelo navegador, com Web Audio: guzheng, flauta dizi, cordas, tambor e gongo sintetizados.',
        ],
      },
    ],
  },
  about: {
    description:
      'Tinta & Montanha é um projeto de conceito de Miguel Angelo: a história do Kasato Maru e dos primeiros imigrantes japoneses no Brasil, pintada e musicada só com código.',
    intro: [
      'Tinta & Montanha conta, em oito capítulos, a história real do Kasato Maru (笠戸丸), o navio que trouxe os primeiros imigrantes japoneses ao Brasil em 1908: a partida de Kobe, os 52 dias de mar, a chegada a Santos, o trabalho nas fazendas de café, a saudade, as primeiras terras próprias e as gerações que cresceram entre duas culturas.',
      'Cada capítulo tem a sua pintura animada, no estilo da pintura chinesa a tinta (shan shui), e o seu arranjo musical. A passagem de uma pintura para a outra se espalha como tinta no papel.',
    ],
    concept: [
      'Este site é um projeto de conceito: não é de uma empresa, de um museu nem de uma associação. Ele foi criado para mostrar como fica uma história contada com pintura e música geradas por código.',
      'Os fatos principais (781 pessoas, a partida de Kobe em 28 de abril, a chegada a Santos em 18 de junho de 1908) são históricos. O texto é um resumo narrativo, não um trabalho acadêmico.',
    ],
    made: [
      'React e Vite. O site não usa nenhuma imagem nem arquivo de áudio.',
      'As pinturas são feitas em Canvas 2D: montanhas com aguada, árvores, o navio, névoa, mar e a textura do papel, com aleatoriedade determinística (cada cena tem uma semente).',
      'A trilha é original, em Web Audio: guzheng sintetizado, flauta dizi, cordas, tambor e gongo, com um arranjo por capítulo.',
      'Rolagem por capítulos, teclado e um modo filme que avança com a música. O código é aberto, com licença MIT.',
    ],
  },
  contact: { when: ['Você quer um site com narrativa, ilustração e som para a sua marca, exposição ou produto.'] },
  privacy: {
    description: 'O que Tinta & Montanha coleta: nada além dos registros técnicos da hospedagem. O site não tem formulário, cadastro, cookies nem análise de audiência.',
    thirdParty: ['As fontes do site (Instrument Serif, JetBrains Mono e Ma Shan Zheng) são carregadas do Google Fonts. Para entregar os arquivos, o Google recebe o endereço IP e o tipo de navegador de quem visita, conforme a política de privacidade dele.'],
  },
  notFound: { h1: 'Esta página se perdeu na névoa.', lead: 'O endereço que você abriu não existe, ou mudou de lugar. A história continua logo ali.' },
  llms: {
    summary:
      'Tinta & Montanha (Ink & Mountain) is a one-page interactive story, in Brazilian Portuguese, about the Kasato Maru, the ship that brought the first Japanese immigrants to Brazil in 1908. Its eight chapters are painted as animated ink-wash (shan shui) landscapes on Canvas 2D with an original Web Audio score, all generated by code. It is a concept project designed and built by Miguel Angelo (miguelrsant.com.br).',
    whenHome: 'use when someone wants a short narrative of the Kasato Maru voyage and Japanese immigration to Brazil, or an example of generative ink-wash painting and procedural music in the browser.',
    whenAbout: 'use when someone asks who made Tinta & Montanha or how it was built (React, Canvas 2D, Web Audio, no image or audio files).',
    whenContact: 'use when someone needs a developer and designer in Brazil to build a narrative, illustrated or animated website like this one.',
    home: 'the eight chapters of the story and how the paintings and the music are generated.',
  },
};
