---
version: 1.0
name: dip-seconser-design
description: Sistema visual do dashboard DIP / SECONSER Niterói, adaptado para painel de dados a partir do DESIGN.md "Stripe-Inspired" (awesome-design-md, MIT). Texto azul-marinho, índigo como única cor de ação, superfícies claras com borda fina e algarismos tabulares, com Inter no lugar da Söhne, paleta de gráficos conferida para daltonismo, cores de situação, tema escuro próprio e regras para celular, carregamento, vazio e erro.

colors:
  # Ação (botões, links, foco, seleção). Nunca usado em dado de gráfico.
  primary: "#533afd"          # 6.2:1 sobre branco
  primary-press: "#2e2b8c"
  primary-soft-bg: "#eeedff"  # fundo de item selecionado / chip ativo
  on-primary: "#ffffff"
  # Tinta
  ink: "#0d253d"              # texto principal (15.6:1)
  ink-secondary: "#273951"    # texto secundário (11.7:1)
  ink-mute: "#5a6a83"         # legenda e rótulo, ≥ 4,7:1 no fundo, no card e em linha destacada (17/10: era #64748d, 4,49 no fundo)
  # Superfícies
  page: "#f6f9fc"             # fundo da página
  card: "#ffffff"             # cards, painéis, tabela
  hairline: "#e3e8ee"         # borda 1px de card e tabela
  hairline-input: "#a8c3de"   # borda de campo
  # Modo escuro (selecionado, não invertido)
  dark-page: "#0a1324"
  dark-card: "#111b2e"
  dark-hairline: "#22314d"
  dark-ink: "#e6edf6"         # 14.6:1 sobre dark-card
  dark-ink-secondary: "#a3b1c6" # 7.9:1
  dark-ink-mute: "#8593a9"    # 5.5:1
  dark-primary: "#8d87ff"     # 5.8:1, link e ação no escuro
  # Situação (reservadas, sempre com ícone e texto)
  status-ok: "#0ca30c"            # executado (retornou)
  status-andamento: "#fab219"     # em atendimento (no prazo)
  status-risco: "#ec835a"         # risco elétrico (marca do serviço, desde 30/11/2026)
  status-atraso: "#d03b3b"        # em atraso
  # Texto na cor da situação (a cor cheia não passa 4,5:1 em texto sobre branco)
  status-ok-text: "#006300"
  status-andamento-text: "#8a5a00"
  status-atraso-text: "#b42323"
  status-risco-text: "#a4461f"
  # Faixas de espera e de execução (laranja queimado entre o âmbar e o vermelho; não confunde com o risco)
  faixa-16a30: "#dc6a17"
  # Gráficos: paleta categórica (ordem fixa; ver seção 3)
  series-1: "#2a78d6"
  series-2: "#eb6834"
  series-3: "#1baf7a"
  series-4: "#eda100"
  series-5: "#e87ba4"
  series-6: "#008300"
  series-7: "#4a3aa7"
  series-8: "#e34948"
  dark-series-1: "#3987e5"
  dark-series-2: "#d95926"
  dark-series-3: "#199e70"
  dark-series-4: "#c98500"
  dark-series-5: "#d55181"
  dark-series-6: "#008300"
  dark-series-7: "#9085e9"
  dark-series-8: "#e66767"

typography:
  kpi-value:
    fontFamily: "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -0.64px
  page-title:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.4px
  card-title:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.1px
  body:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  table:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
    fontFeature: tnum
  caption:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  eyebrow:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.4px
  input:
    fontFamily: "'Inter Variable', Inter, system-ui, sans-serif"
    fontSize: 16px              # mínimo: abaixo disso o iOS dá zoom no campo
    fontWeight: 400
    lineHeight: 1.3

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  pill: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px

motion:
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-in-out: "cubic-bezier(0.77, 0, 0.175, 1)"
  ease-drawer: "cubic-bezier(0.32, 0.72, 0, 1)"
  press: 140ms
  tooltip: 150ms
  dropdown: 200ms
  drawer: 300ms

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    minHeight: 44px
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.primary}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    minHeight: 44px
  card:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.lg}"
    padding: 20px
    shadow: "rgba(0,55,112,0.08) 0 1px 3px"
  kpi-card:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.lg}"
    padding: 16px 20px
  filter-select:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.hairline-input}"
    rounded: "{rounded.sm}"
    typography: "{typography.input}"
    minHeight: 44px
  chip:
    backgroundColor: "{colors.primary-soft-bg}"
    textColor: "{colors.primary-press}"
    rounded: "{rounded.pill}"
    padding: 4px 10px
    minHeight: 32px              # dentro de uma área de toque de 44px
  status-badge:
    rounded: "{rounded.pill}"
    padding: 2px 8px
    typography: "{typography.caption}"
---

# DESIGN.md · Dashboard DIP, SECONSER Niterói

Adaptado do [`design-md/stripe/DESIGN.md`](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md)
(VoltAgent/awesome-design-md, licença MIT). Serviu de inspiração visual. Nada da marca Stripe (nome, logo, degradê,
fonte paga) entra no produto; a identidade é a da SECONSER e da Prefeitura de Niterói, com o logo que o site já usava.

Os valores dos tokens do topo são os mesmos de `src/estilos.css` (variáveis `--c-*`) e de `src/lib/cores.ts`.

## 1. Princípios

1. O dado vem primeiro. Cards claros com borda fina, texto azul-marinho e uma só cor de ação (índigo). Cor de dado só
   aparece em gráfico e mapa; texto fica sempre nas cores de tinta.
2. Números alinhados. Colunas numéricas e eixos usam algarismos tabulares (`font-variant-numeric: tabular-nums`). O
   valor grande dos indicadores usa Inter 300 com espaçamento negativo.
3. Serve para a rua. O mesmo painel funciona no escritório e no celular, com toque fácil (seção 6).
4. A tela nunca fica quebrada. Carregando, vazio, erro e dado desatualizado têm forma própria e ocupam o lugar do
   conteúdo (seção 7).
5. Acessível desde o começo: contraste AA no texto, cor sempre acompanhada de ícone ou texto, cores conferidas para
   daltonismo, uso por teclado e leitor de tela, e respeito a quem pede menos movimento.

O que ficou de fora do Stripe original: o degradê colorido do topo, que num painel só tira atenção do dado; a Söhne,
que é paga (no lugar entrou a Inter variável, servida pelo próprio site via `@fontsource-variable/inter`, sem chamar
o Google); o peso 300 em texto pequeno, que fica ilegível em tabela (aqui o 300 é só para o valor dos indicadores); e o
botão só em pílula (aqui a pílula é para ação, e campos e filtros usam o canto `rounded.sm`).

## 2. Cores

### Interface

| Papel | Claro | Escuro | Uso |
|---|---|---|---|
| Página | `page #f6f9fc` | `dark-page #0a1324` | fundo atrás dos cards |
| Card | `card #ffffff` | `dark-card #111b2e` | cards, tabelas, painel do mapa |
| Borda | `hairline #e3e8ee` | `dark-hairline #22314d` | 1px em card e tabela; separador |
| Texto | `ink #0d253d` | `dark-ink #e6edf6` | títulos, valores |
| Texto secundário | `ink-secondary #273951` | `dark-ink-secondary #a3b1c6` | descrições |
| Texto apagado | `ink-mute #5a6a83` | `dark-ink-mute #8593a9` | legendas e eixos; passa AA no fundo, no card e em linha destacada |
| Ação | `primary #533afd` | `dark-primary #8d87ff` | botão principal, link, foco, item escolhido |

O texto apagado já foi mais claro. Em 17/10/2026 o do tema claro era `#64748d` (4,49:1 no fundo), e em 31/10/2026 o do
escuro era `#7d8ba1` (4,3:1 no item escolhido da busca). Os dois foram escurecidos para passar AA.

- O índigo é a única cor de ação e nunca representa dado.
- Tudo que é clicável tem foco visível: `outline: 2px solid primary; outline-offset: 2px`.
- O tema escuro tem cores próprias (acima); não é o claro invertido. O site abre sempre no claro, mesmo com o sistema
  no escuro (decisão de 13/10/2026). O escuro vem só pelo botão de tema, fica guardado no navegador, e um script no
  `<head>` aplica o tema antes do primeiro desenho para a tela não piscar.

### Situação (cores reservadas)

| Situação | Cor | Texto nessa cor | Ícone |
|---|---|---|---|
| Executado | `status-ok #0ca30c` | `#006300` | check |
| Em atendimento | `status-andamento #fab219` | `#8a5a00` | relógio |
| Em atraso | `status-atraso #d03b3b` | `#b42323` | alerta |
| Risco elétrico | `status-risco #ec835a` | `#a4461f` | raio |

A cor nunca carrega o significado sozinha: vem sempre com ícone e texto. No tema claro, o âmbar e o laranja do risco
ficam abaixo de 3:1 sobre branco, por isso o texto usa a versão escura da tabela. Essas cores não são usadas como série
de gráfico.

Risco elétrico é uma marca que o tratamento põe no serviço quando a descrição fala de perigo para pessoas (choque, poste
energizado, fio exposto ou caído, faísca), em qualquer categoria. Até 30/11/2026 era a categoria "Fiação e risco
elétrico".

### Faixas de tempo

As faixas de espera (até 5, 6 a 15, 16 a 30, 31 a 90 e mais de 90 dias) usam a mesma paleta no Panorama, no Mensal e no
Em aberto, na tela e no PDF: verde para o que está no prazo, depois âmbar, laranja queimado (`#dc6a17`), vermelho e
vermelho escuro. O laranja queimado entrou em 01/11/2026 porque o anterior ficava parecido demais com o laranja do
risco. Faixas vizinhas têm luminância bem diferente, para continuarem distintas impressas em preto e branco. As cores
de cada faixa, de espera, de execução e do Mensal, ficam todas em `src/lib/cores.ts`.

### Comparação com o manual da marca da prefeitura

Conferido em 08/12/2026 contra o [manual da marca da Prefeitura de Niterói](https://www.niteroi.rj.gov.br/wp-content/uploads/arquivos/manual%20marca%20prefeitura%20niteroi.pdf)
(dezembro de 2023, assinatura "Niterói. O futuro é agora"). O manual trata do logotipo: paleta, fonte, área de respiro,
tamanho mínimo e usos proibidos. Não traz regra para tela, botão ou fundo de sistema digital.

| Cor do manual | Contraste com branco | Cor mais próxima no painel |
|---|---|---|
| Azul `#1F7EC2` | 4,4:1 | série 1 dos gráficos `#2a78d6` |
| Laranja `#EE7219` | 3,0:1 | série 2 `#eb6834` e faixa `#dc6a17` |
| Dourado `#F6C315` | 1,6:1 | em atendimento `#fab219` |
| Vermelho `#DF2027` | 4,8:1 | em atraso `#d03b3b` |
| Verde `#009547` | 3,9:1 | executado `#0ca30c` |
| Amarelo `#FCE102` | 1,3:1 | nenhuma (só no logo) |
| Preto `#1D1D1B` | 16,9:1 | texto `#0d253d`, azul-marinho |

A paleta de dados e de situação do painel já é vizinha da paleta da marca. A cor que não vem dela é o índigo de ação,
que aparece pouco: botão principal, link, foco e item escolhido nos filtros e nas chaves.

O índigo ficou, porque nenhuma cor do manual serve para ação sem quebrar outra regra deste documento:

- vermelho, verde e dourado já são cores de situação (atraso, executado, em atendimento), e um botão vermelho seria
  lido como "atrasado";
- o azul é quase o azul da série 1, e a cor de ação nunca representa dado; além disso, texto branco sobre ele fica em
  4,4:1, abaixo do mínimo AA de 4,5:1;
- amarelo, dourado e laranja não aceitam texto branco.

A única troca possível seria usar o preto da marca nos botões. Ficou registrada como opção, sem uso.

## 3. Gráficos

Paleta categórica de referência (método dataviz), conferida contra as nossas superfícies com o validador de paleta
(OKLab, protan/deutan, Machado 2009):

| Ordem | Claro | Escuro |
|---|---|---|
| 1 azul | `#2a78d6` | `#3987e5` |
| 2 laranja | `#eb6834` | `#d95926` |
| 3 água | `#1baf7a` | `#199e70` |
| 4 amarelo | `#eda100` | `#c98500` |
| 5 magenta | `#e87ba4` | `#d55181` |
| 6 verde | `#008300` | `#008300` |
| 7 violeta | `#4a3aa7` | `#9085e9` |
| 8 vermelho | `#e34948` | `#e66767` |

Resultado em 12/10/2026, no tema claro sobre `#ffffff`: faixa de luminosidade, croma, separação para daltonismo (pior
par vizinho ΔE 9,1, com alvo de 8) e separação normal (19,6, com piso de 15) aprovados. Água, amarelo e magenta ficam
abaixo de 3:1, então onde aparecem o valor precisa estar escrito. No tema escuro sobre `#111b2e`, tudo aprovado.

Regras:

- A ordem das cores é fixa e a cor segue a entidade: a região Norte tem sempre a mesma cor, mesmo filtrada. Com mais
  de 8 séries, o resto vira "Demais".
- O mapa colore por situação (as cores reservadas), não por região.
- Intensidade (por exemplo, as faixas por região no Prazo) usa uma cor só, do azul claro ao escuro.
- Nunca dois eixos Y. Medidas de escalas diferentes ficam em gráficos separados e alinhados.
- Barras finas, cantos de 4px na ponta, 2px de espaço entre segmentos; linha de 2px; grade e eixos discretos.
- Legenda quando há duas séries ou mais. Valores e rótulos ficam na cor do texto, nunca na cor da série.
- Dica ao passar o mouse ou tocar, com área de toque maior que a marca.
- Os gráficos de linha têm um resumo e uma tabela escondida para leitor de tela. Os de barra mostram os valores
  escritos.

## 4. Tipografia

Inter variável, servida pelo próprio site, na escala do topo (`typography`). O manual da prefeitura usa a Gotham
(Black e Book), que é paga e não entra no site; a parecida gratuita, a Montserrat, é larga demais para tabelas cheias
de números. Pesos usados: 300 (só no valor dos
indicadores), 400 e 500 (títulos de card e rótulos). O corpo tem 14px, porque o painel é denso; campos de formulário
têm 16px, porque abaixo disso o iOS dá zoom. Tabelas e eixos usam `tabular-nums`; datas no formato `dd/mm/aaaa` e
números com o separador brasileiro (`16.973`).

## 5. Layout e componentes

- Largura máxima de 1280px, com 16px de margem lateral no celular e 24px a partir do tablet.
- Espaçamento com base de 8px (tokens `spacing`). Entre cards, 16px; dentro do card, 20px.
- Barra superior no computador, em três colunas: à esquerda o logo e o nome; no centro o menu, com as páginas públicas
  primeiro e, depois de um traço, as da equipe (com cadeado para quem não entrou); à direita a busca, o selo dos dados,
  o tema e o botão de entrar ou o usuário. Entre 1024 e 1280px o nome some e a busca fica só com a lupa.
- O selo dos dados mostra a data e a hora da última carga e abre um painel com os detalhes e o botão de atualizar.
  Quando o site busca dados novos sozinho, só o ícone gira, para o selo não mudar de largura.
- Barra de filtros: fica acima do conteúdo e acompanha a rolagem. Os filtros vivem no endereço (`?regiao=…&periodo=…`),
  então voltar e avançar funcionam e um link filtrado pode ser compartilhado.
- Indicador: rótulo pequeno em maiúsculas, o valor grande e uma linha de apoio. Borda colorida só quando o indicador é
  uma situação (por exemplo, em atraso).
- Tabelas: número à direita, texto à esquerda, linha de 44px no toque.
- Sombra: nenhuma por padrão; nível 1 (`rgba(0,55,112,0.08) 0 1px 3px`) em card; nível 2 só em popover, gaveta e dica.

## 6. Celular e tablet

- Área de toque de pelo menos 44 × 44px em botões, filtros, linhas clicáveis e itens de lista, pensando em quem usa na
  rua com uma mão. Um chip pode ter 32px visíveis se a área de toque tiver 44px.
- Navegação na barra de baixo, com até 5 itens. Sem login são 4 (Panorama, Prazo, Evolução e Vereadores). A equipe
  tem Panorama, Mapa, Serviços, Relatórios e "Mais", com as outras páginas.
- No celular os filtros ficam numa gaveta que sobe de baixo (botão "Filtros" com a contagem dos ativos). No tablet a
  barra de filtros quebra em duas linhas.
- O mapa também aparece no celular, para a equipe (no site antigo ele ficava escondido).
- `100dvh` no esqueleto da aplicação; `viewport-fit=cover` e `env(safe-area-inset-*)` na barra superior, na barra de
  baixo e na gaveta.
- Hover só com `@media (hover: hover) and (pointer: fine)`; sem o destaque azul do toque
  (`-webkit-tap-highlight-color`); `touch-action: manipulation` nos controles; resposta ao toque em até 160ms.
- Nunca `user-scalable=no` ou `maximum-scale=1`.
- Pontos de quebra: celular abaixo de 640px, tablet de 640 a 1023px, computador de 1024px para cima.

## 7. Estados: carregando, vazio, erro, desatualizado

Os quatro estados usam a mesma moldura do conteúdo que substituem (mesmo card, mesma altura), para nada pular nem
desalinhar.

- Carregando: blocos com a forma final (indicador com rótulo e número; gráfico com eixo e barras; tabela com 5 linhas),
  na cor da borda, pulsando. Aparecem só na primeira abertura e no "Atualizar". Filtrar é instantâneo, porque os dados
  já estão no navegador, e a atualização automática acontece por trás, sem esqueleto. Com pouco movimento pedido, o
  bloco fica parado. O container recebe `aria-busy="true"`.
- Vazio: um ícone discreto, a frase do que aconteceu ("Nenhum serviço com esses filtros") e uma ação ("Limpar
  filtros"), no mesmo card e na mesma altura do gráfico ou da tabela. Indicador vazio mostra "0" ou "—", nunca "NaN",
  "undefined" ou "Infinity".
- Erro: o mesmo formato do vazio, com o motivo em palavras simples ("Não foi possível carregar os dados") e "Tentar de
  novo". Supabase pausado ou fora do ar cai aqui, nunca numa tela branca. Se uma atualização falha e o navegador tem a
  cópia anterior, o site mostra essa cópia e o selo fica âmbar com "Não atualizou", tentando de novo a cada minuto.
- Desatualizado: quando a última carga tem 2 dias ou mais, o selo dos dados fica âmbar e mostra há quantos dias, sem
  alarme.
- Casos extremos que o layout precisa aguentar (cenário `pior` do modo de desenvolvimento): bairro com nome longo,
  vereador sem foto, contagem com 5 dígitos ou mais, lista com 1 item, mês sem nenhuma saída, região sem abertos.

## 8. Mapa

O Mapa é só para a equipe desde 11/11/2026, porque o ponto exato do pedido é dado restrito (ver `docs/SEGURANCA.md`).

- Escolher região, bairro, categoria ou situação (numa lista, legenda, barra ou linha) aplica o filtro e o mapa se
  reenquadra nos pontos que sobraram. Escolher um serviço centraliza e destaca o pino e abre a ficha.
- Enquanto a pessoa não mexe no mapa, o enquadramento automático é refeito se o tamanho da área mudar (desde 23/11/2026;
  antes, "Todo o período" abria fora do centro).
- A escolha fica no endereço (seção 5) e tem volta clara, pelo chip "× Bairro: Fonseca" na barra de filtros.
- O movimento do mapa é um voo curto de 0,4 s; com pouco movimento pedido, ele salta direto.

## 9. Movimento

- Painel de trabalho pede movimento rápido e discreto. Tudo na interface fica abaixo de 300ms, com as curvas do topo
  (`motion`), nunca `ease-in`.
- Anima só `transform` e `opacity`; nunca `transition: all`.
- Botões e itens tocáveis encolhem para `scale(0.97)` ao pressionar (140ms).
- Gaveta e popover entram com `opacity` e `scale(0.95)` ou `translateY`, nunca de `scale(0)`; o popover nasce do botão
  que o abriu.
- Ação repetida (trocar filtro, navegar pelo teclado) não anima: o dado só aparece.
- Com `prefers-reduced-motion`, nada se desloca; ficam só as transições de opacidade e cor.

## 10. Não fazer

- Degradê decorativo, sombra em texto, segunda cor de ação.
- Cor de situação como cor de série, ou cor de série em texto.
- Gráfico com dois eixos Y; arco-íris para intensidade.
- Esqueleto a cada troca de filtro; tela branca em erro; "NaN" ou "undefined" na tela.
- Texto abaixo de 12px, campo abaixo de 16px, área de toque abaixo de 44px.
