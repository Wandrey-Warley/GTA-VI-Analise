# Grand Theft Auto VI — Análise (site)

Site interativo de análise de **Grand Theft Auto VI**, feito para o portfólio de
Wandrey Warley. Todo em português, com visual neon estilo Vice City.

> **Status:** projeto local. O repositório GitHub ainda NÃO foi criado — será criado
> com o Wandrey às 19:00 de 09/12/2026. Não commitar antes disso.

## O que o site tem

- **Hero** com a arte oficial (pôster) e selo de lançamento
- **Ficha técnica** (desenvolvedora, plataformas, preço, classificação)
- **Sinopse** com a sinopse oficial traduzida
- **Protagonistas** — Lucia Caminos e Jason Duval + elenco de apoio (os 6 com perfil oficial; 8 personagens no total)
- **Leonida** — as 6 regiões confirmadas, com o pôster oficial do mapa
- **Gameplay** — sistemas mostrados no *An Extended Look* + trilha sonora (*The Album*)
- **Vídeos oficiais** — Trailer 1, Trailer 2, *An Extended Look* e Launch Trailer
- **Linha do tempo** — do anúncio (fev/2022) ao lançamento (19/nov/2026)
- **Galeria interativa** — 191 imagens oficiais com filtros (Personagens / Lugares / Arte) e lightbox com navegação por teclado
- **Edições** — Padrão (US$ 79,99), Ultimate (US$ 99,99) e Vintage Vice City Pack
- **Análise e veredito** — nota 9,7/10, critérios, pontos fortes e pontos de atenção
- **Fontes no rodapé** — tudo verificado no site oficial, nos comunicados da Take-Two, no Metacritic e na cobertura especializada

## Imagens oficiais — de onde vieram

Todas as imagens são oficiais da Rockstar Games, baixadas em 09/12/2026 de
`rockstargames.com/VI` e da página de downloads oficial
(`rockstargames.com/VI/downloads`):

| Pasta | Conteúdo | Arquivos |
|---|---|---|
| `img/screenshots/` | 138 screenshots oficiais (zip `GTAVI_Screenshots.zip`) | 138 |
| `img/arte/` | 146 artes e papéis de parede (zip `GTAVI_Artwork_Wallpapers.zip`) | 146 |
| `img/ultimate/` | 51 imagens dos benefícios da Ultimate Edition | 51 |
| `img/vintage/` | 12 imagens do Vintage Vice City Pack | 12 |
| `img/posteres/` | Pôster da capa e do mapa de Leonida para impressão (35 MB e 46 MB) | 2 |
| `img/site/` | 157 imagens do site oficial (pôster, logos, thumbs de trailers, seções) | 157 |
| `_downloads/videos/` | 9 clipes oficiais em mp4 (8 de personagens + animação da capa) | 9 |
| **Total** | | **506 imagens + 9 vídeos** |

Os zips originais estão guardados em `_downloads/` (712 MB no total).

Detalhes:
- As screenshots e artes dos zips são os arquivos em resolução máxima (até 3840×2160).
- Os pôsteres para impressão (`img/posteres/`, 35–46 MB) **não** entram na galeria — são pesados demais para a web. A galeria usa as versões normais.
- A galeria (`js/galeria.js`, gerado automaticamente) tem 191 itens: 77 de personagens, 61 de lugares e 53 de arte.
- Não foi baixado nada de site de fã ou de terceiros. Os únicos arquivos que ficaram de fora: os 32 vídeos `.mp4` embutidos na página principal (o conteúdo deles está no zip `GTAVI_Videos.zip`), as variantes de idioma dos encartes (mantida só a versão em inglês) e as fatias (`shards`) da arte de abertura, que são pedaços de uma só imagem — a arte completa está em `img/site/intro.png`.

## Como testar localmente

```bash
cd ~/workspace/projects/gta-vi-analise
python3 -m http.server 8000
# abrir http://localhost:8000 no navegador
```

Ou simplesmente abrir `index.html` direto no navegador (as imagens usam caminhos
relativos, então funciona sem servidor — só o `fetch` não é usado, não há dependência
de servidor).

## Estrutura

```
gta-vi-analise/
├── index.html          # página única, todas as seções
├── css/style.css       # visual neon Vice City, responsivo
├── js/app.js           # menu mobile, galeria, filtros, lightbox
├── js/galeria.js       # lista gerada com as 191 imagens da galeria
├── img/                # imagens oficiais (ver tabela acima)
├── _downloads/         # zips originais + vídeos extraídos
└── README.md           # este arquivo
```

## O que ainda pode melhorar

- **Otimizar as imagens da galeria:** hoje a galeria usa os JPGs em 4K direto. Gerar
  versões menores (ex.: 1280 px) como miniaturas deixaria o carregamento bem mais leve.
- **Vídeos embutidos:** hoje os cards de vídeo levam para o site oficial / YouTube.
  Dá para embutir os 9 mp4 de `_downloads/videos/` com `<video>` (são 116 MB — pesar
  bem antes de subir para o GitHub Pages).
- **Preço em reais:** os preços estão em dólar (anúncio oficial). Vale atualizar com
  o preço em reais nas lojas brasileiras quando o Wandrey confirmar.
- **Classificação no Brasil:** marcada como “a confirmar” — atualizar quando houver
  a classificação oficial (ClassInd).
- **Análise em andamento:** as notas são editoriais e a página diz que podem ser
  revisadas conforme o jogo avança no PS5.
- **Tamanho do repositório:** o projeto tem ~1,5 GB com todas as imagens e zips.
  Antes de subir para o GitHub, decidir o que vai para o repo (sugerido: só as
  imagens usadas no site, sem os zips e sem os pôsteres de impressão).

## Fontes

- Site oficial: https://www.rockstargames.com/VI
- Downloads oficiais: https://www.rockstargames.com/VI/downloads
- Take-Two: pré-venda (24 jun 2026) e lançamento (19 nov 2026)
- Metacritic / OpenCritic — notas consultadas em 4 de dezembro de 2026
