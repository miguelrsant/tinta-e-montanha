<div align="center">

<a href="https://tinta-e-montanha.vercel.app"><img src="docs/capa.jpg" alt="Capa de Tinta & Montanha: o título As raízes que atravessaram o mar ao lado de uma pintura a tinta com montanhas, um pinheiro, o sol vermelho e o navio" width="100%"></a>

# Tinta & Montanha

**A história real dos primeiros imigrantes japoneses no Brasil, pintada em tinta e contada em música.**

<a href="https://tinta-e-montanha.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6%20Ver%20projeto-2D6356?style=for-the-badge" alt="Ver projeto" height="36"></a>

<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/Canvas_2D-141210?style=flat-square&logo=html5&logoColor=white" alt="Canvas 2D">
<img src="https://img.shields.io/badge/Web_Audio-A8651E?style=flat-square" alt="Web Audio">
<img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/licen%C3%A7a-MIT-3DA639?style=flat-square" alt="Licença MIT">

</div>

<br>

**As raízes que atravessaram o mar**: a história real do Kasato Maru (笠戸丸), o navio que trouxe os primeiros imigrantes japoneses ao Brasil em 1908, pintada no estilo da pintura chinesa a tinta (*shan shui*). Tudo é gerado com código: o site não usa nenhuma imagem nem arquivo de áudio (os prints em `docs/` são só para este README).

> Raiz não é onde a gente nasce. É o que a gente leva e o que a gente planta.

## A história

Oito capítulos, cada um com a sua pintura animada e o seu arranjo musical: a partida de Kobe entre cerejeiras, os 52 dias de mar, a chegada a Santos e a subida da Serra do Mar de trem, o cafezal, a saudade sob as araucárias, o chá e os ipês do Vale do Ribeira, as lanternas da Liberdade e a lição final.

<p align="center">
  <img src="docs/santos.jpg" alt="Capítulo III, A chegada: o trem sobe a Serra do Mar entre montanhas e palmeiras pintadas a tinta" width="100%">
</p>

## Como funciona

| Parte | Arquivo | O que faz |
| --- | --- | --- |
| Pincéis | `src/engine/ink.js` | Montanhas com aguada e rugas de rocha (*cun*), pinheiros, cerejeiras, ipês, araucárias, palmeiras, cafezais, o navio, a casa de fazenda, prédios de São Paulo. Folhagem em verde-escuro. Tudo em Canvas 2D com aleatoriedade determinística (cada cena tem uma semente). |
| Efeitos | `src/engine/fx.js` | Névoa que corre entre as camadas, mar em ondas, trem a vapor, lanternas, garças, pétalas, vaga-lumes, cachoeiras, selo vermelho e textura de papel de arroz. |
| Cenas | `src/engine/scenes.js` | As oito pinturas, montadas em camadas com profundidade para o parallax. |
| Palco | `src/engine/stage.js` | Pintura em tela cheia, câmera com aproximação lenta e parallax do mouse, árvores ao vento, camadas que sobem da névoa, reflexo na água e a transição entre pinturas: uma máscara de ruído que faz a nova cena se espalhar como tinta no papel. |
| Música | `src/engine/music.js` | Trilha original em Web Audio: Ré pentatônico, 81 BPM, guzheng sintetizado por Karplus-Strong (com glissandos e notas puxadas), flauta *dizi* com deslizes, vibrato e sopro, pad de cordas, tambor *tanggu* e gongo. O arranjo muda a cada capítulo. |
| História | `src/story.js` | Os textos. A palavra entre `*asteriscos*` vira o destaque em itálico âmbar. |
| SEO e agentes | `seo/`, `middleware.js`, `vercel.json` | Metadados, JSON-LD, páginas Sobre, Contato e Privacidade, 404 e o site em Markdown para agentes de IA (veja `seo/README.md`). |
| Interface | `src/App.jsx`, `src/index.css` | React. Rolagem por capítulos, teclado (↑ ↓ espaço), "modo filme" que avança a cada 4 compassos da música. |

## Design system

Extraído do vídeo de referência:

| Token | Valor | Uso |
| --- | --- | --- |
| Papel | `#EFEBE3` | Fundo, com manchas suaves e grão |
| Tinta | `#141210` | Títulos e traços |
| Âmbar | `#A8651E` | Palavra de destaque, em itálico |
| Verde-petróleo | `#2D6356` / `#1F7A6A` | Quadradinhos, régua do rótulo, progresso |
| Vermelho selo | `#9B2B2B` | Pavilhões, selo, sol |

- **Tipografia:** Instrument Serif (títulos condensados, itálico para o destaque), JetBrains Mono (rótulos espaçados em caixa alta), Ma Shan Zheng (caracteres chineses).
- **Componentes:** etiqueta com borda fina e quadradinhos nos cantos opostos, rótulo com régua e letras espaçadas, legenda com quadradinho verde, pintura com bordas esfumadas.
- **Movimento:** textos entram como tinta assentando (desfoque → nítido), pinturas trocam com uma mancha de tinta que se espalha, câmera em parallax lento.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # abre o build localmente
```

Use `npm run lint` para verificar o código e `npm run test:agents` para rodar os testes das páginas em Markdown.

O som só começa depois de um clique (regra dos navegadores). Use **assistir com música** para o modo filme ou **ler no meu ritmo** para rolar sozinho.

## Publicação

O site está no ar em **[tinta-e-montanha.vercel.app](https://tinta-e-montanha.vercel.app)**. A Vercel publica de novo a cada push na `main`.

## Créditos

- Fatos históricos da imigração japonesa: partida de Kobe em 28/04/1908, chegada a Santos em 18/06/1908 com 781 imigrantes.
- Pinturas, música e código originais, gerados de forma procedural.

## Licença

[MIT](LICENSE)

---

<div align="center">

Feito por **Miguel Angelo** · [miguelrsant.com.br](https://miguelrsant.com.br) · [LinkedIn](https://www.linkedin.com/in/miguelrsant) · [GitHub](https://github.com/miguelrsant)

</div>
