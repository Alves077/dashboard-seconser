# Diário do painel novo (v2)

Registro do desenvolvimento do painel, em ordem de data: o que foi feito, como foi testado e o que mudou depois. Cada
entrada descreve o site como ele estava naquele dia; quando algo mudou mais tarde, a mudança aparece na entrada da data
em que aconteceu. O estado atual do site está no `README.md` e no `DESIGN.md`.

Antes da v2 houve o site antigo, feito neste mesmo repositório de 01 a 22/06/2026, com dois ajustes em 15/07 e 03/08
(74 commits): HTML, CSS e JavaScript puro com Chart.js e Leaflet, lendo uma planilha do Google Sheets por um Apps
Script. Tinha Visão Geral, Mapa, Qualidade, Tendência e o Relatório mensal, e foi a base de tudo o que vem abaixo. O
código dele está na marca `site-antigo`.

## Ponto de partida: o site antigo (12/10/2026)

Antes de começar, li o site antigo inteiro (index + render.js, mapa.html, qualidade.js, tendencia.js, relatorio.js,
utils.js, data.js). Os dados vêm da view `vw_servicos` do Supabase; em desenvolvimento, do `base_csv/vw_servicos.csv`,
com as mesmas colunas.

### O que o antigo calculava e o novo manteve

| Conceito | Regra do antigo | No painel novo |
|---|---|---|
| Linha | 1 linha = 1 saída para a rua (17.303), não 1 serviço (16.973) | igual, mas com nome: "saídas" não são "serviços" |
| Situação | retorno preenchido → OK; senão `saída + 5 dias < hoje` → Em Atraso; senão Em Atendimento | igual (dias corridos) |
| Prazo | saída + 5 dias corridos | igual |
| Dias de execução | retorno − saída (só OK) | igual |
| Faixas | ≤3 · 4–7 · 8–15 · >15 dias (só OK) | igual |
| Reabertura | por ID: `Ocorrências > 1` → reaberto; eventos = Σ(ocorrências − 1) | igual, por `(id, type)` |
| Período | últimos N meses fechados (sem o mês corrente) ou um mês | igual, com o mês corrente marcado como parcial |
| Tempo médio | média dos OK; mediana = `sorted[floor(n/2)]` | média igual; mediana certa (com n par, média dos dois do meio) |
| Fluxo do mês (relatório) | fila no início + registrados − executados = fila no fim | igual, e foi também para a página principal |

### Problemas do antigo que o novo corrige

1. Dois eixos Y em 3 gráficos (Qualidade: tempo × cauda longa; Tendência: entradas/concluídos × saldo; Relatório:
   tempo × fora do prazo). Escalas diferentes no mesmo quadro enganam; viraram dois gráficos alinhados.
2. Mapa com um pino por saída: serviço reaberto aparecia 2 ou 3 vezes no mesmo lugar. Agora é um pino por serviço, na
   situação da saída mais recente.
3. Mapa escondido no celular, justamente onde ele seria usado na rua.
4. Mês corrente descartado por uma regra escondida (< 40% do anterior) em Qualidade e Tendência. Agora aparece, marcado
   como parcial.
5. Filtros diferentes em cada página, perdidos ao trocar de página. Agora o filtro é do site todo e fica na URL.
6. Categoria do Colab (85% numa opção só) trocada pela categoria revisada (11 categorias).
7. Rosca das faixas de execução (ângulo é difícil de comparar) trocada por barra 100% ou histograma.
8. Taxas que misturavam unidades (IDs reabertos ÷ saídas). Agora numerador e denominador são serviços.
9. "Atualizado HH:MM" mostrava a hora do navegador. Agora mostra a data da última carga (`sincronizacoes`).

### Como as páginas foram divididas

Cada página responde a uma pergunta de quem usa, em vez de juntar gráficos do mesmo tipo.

| Página | Pergunta | Conteúdo principal |
|---|---|---|
| Panorama (era Visão Geral) | Como estamos agora? | fila em aberto (abertos, em atraso, risco elétrico); no prazo e tempo médio; movimento da fila no período; regiões, categorias, bairros |
| Mapa | Onde está o problema? | mapa em primeiro plano, abertos por padrão; painel com regiões, bairros, categorias e mais antigos, tudo clicável |
| Prazo (Qualidade + parte da Tendência) | Estamos atendendo bem? | % no prazo, histograma de dias, faixas por região, retrabalho |
| Evolução (era Tendência) | Está melhorando ou piorando? | entradas × execuções no mesmo eixo, fila acumulada, categorias ao longo do tempo |
| Relatórios | O que levo para a reunião ou para a rua? | relatório mensal, em aberto e lista de campo, na tela e em A4 (a aba Executados veio em 24/10) |

Vereadores e Serviços vieram depois. Prazo ficou em 5 dias corridos, e a categoria usada é a revisada.

Além do que o antigo tinha, entraram desde o começo:

- Período flexível no filtro: últimos 7, 30 e 90 dias, este mês, mês anterior, trimestre, ano, todo o período, um mês
  escolhido ou um intervalo livre. Dá para contar pela data de saída (quando foi para a rua) ou pela de retorno (quando
  foi executado), e cada número compara com o período anterior de mesmo tamanho.
- Três relatórios no começo: mensal, em aberto (versão web do `relatorio_abertos.py`, que gerava um PDF de 1 página) e
  lista de campo, com coluna de retorno em branco para preencher à mão. A quarta aba, Executados, veio em 24/10.
- Ficha do serviço, aberta de qualquer lugar e com link próprio (`?servico=508954-post`). Na primeira versão, sem login
  ela mostrava número, categoria, situação, histórico de saídas, bairro e região, origem, LED e mini-mapa; com acesso,
  também descrição tratada, endereço, local e fotos. As fotos ficam na tabela restrita `servico_fotos` (só a URL da
  imagem do Colab, nunca o arquivo), porque podem mostrar casas e pessoas. Os comentários do Colab não entram (têm nomes
  e telefones). A ficha mudou várias vezes depois (17/10, 20/10, 21/10 e 11/11); como ela está hoje:

  | Sem login | Com acesso, além disso |
  |---|---|
  | número, origem, categoria, situação com os dias, selo de risco elétrico e de LED | descrição e fotos, logo no topo |
  | rua sem número, bairro e região, espaço público | endereço completo no lugar da rua, local e aviso de endereço corrigido |
  | "Nesta rua": outros em aberto na mesma rua e bairro | mini-mapa com os vizinhos (amplia em tela cheia) e "Ver no mapa" |
  | quem pediu e histórico de saídas | "Perto daqui": outros em aberto a até 300 m |
  | cartão "Restrito" no fim, com o botão Entrar | |
- Busca: por número, bairro, região e rua; com acesso, também por endereço. Tudo no navegador, sobre os ~17 mil
  serviços já carregados. Bairro e região saíram da busca em 24/10 (para isso há os filtros).

Login e ficha entraram já na base, porque Mapa, busca e Relatórios dependem deles.

## Fase 1: base (12/10/2026)

- Vite 8 + React 19 + TS 6. O site antigo ficou em `legado/` até 13/10 como referência. Bibliotecas do primeiro
  commit (`a69c757`): Tailwind 4, Base UI (diálogo, gaveta, popover, menu, toggle), React Router, TanStack Query,
  supabase-js, Leaflet e react-leaflet, cmdk (busca), Sonner (avisos), PapaParse (CSV local), Recharts, react-virtuoso,
  lucide-react (ícones), clsx/cva e Inter (fontsource); oxlint para o lint. Recharts e react-virtuoso não chegaram a ser
  usados e saíram em 13/10; pdf-lib entrou em 17/10 e vitest em 31/10. A lista atual está no `package.json`.
- Rodar: `npm install`, copiar `.env.example` para `.env.local` (DADOS_LOCAIS = pasta do base_csv) e `npm run dev`. Em
  desenvolvimento lê o CSV local, com a parte restrita liberada e o selo "Dados locais"; `VITE_FONTE=supabase` testa
  contra o Supabase. O build de produção usa sempre o Supabase.
- Pronto nesta fase: tema claro e escuro (tokens do DESIGN.md), barra superior e navegação de baixo no celular,
  filtros na URL (período com atalhos, mês e intervalo, "contar por saída/retorno", região, bairro, categoria,
  situação; gaveta no celular), camada de dados (CSV ou Supabase, com paginação ordenada), login, ficha do serviço,
  busca rápida (`/` e Ctrl+K) e os estados de carregando, vazio, erro e desatualizado.
- Testado no navegador com o retrato de 09/10: 17.303 saídas, 1.080 na fila, ficha e filtros funcionando, celular ok.

## Fase 2: Panorama (12/10/2026)

- Dois blocos com nome na tela. "Agora" é a fila de hoje: respeita lugar, categoria e origem, mas não o período, e o
  próprio cartão diz isso. "No período" segue o período e o "contar por".
- Agora: total da fila, em atraso, risco elétrico (botão que filtra), "há quanto tempo esperam" (barra única em 5
  faixas) e "esperando há mais tempo" (5, abre para 15; cada um abre a ficha).
- No período: 4 indicadores (saídas, no prazo, tempo médio, reaberturas), cada um com comparação ao período anterior
  (mês inteiro → "vs. ago/26") e mini-linha de 13 meses, com o mês corrente tracejado.
- Movimento da fila, que só existia no relatório antigo, agora para qualquer período: fila no início + saíram −
  executadas = fila no fim, dizendo quantas executadas tinham saído antes. Conferido: 726 + 1.191 − 631 = 1.286 (set/26).
- Regiões em tabela, categorias, bairros e "Quem pede" (origem, que é novo). Tocar numa linha filtra; tocar de novo tira.
- Frase de resumo no topo ("Hoje há 1.080 serviços na fila… Em setembro saíram 1.191…").
- Origem virou filtro do site. As opções mostram a contagem ("Norte · 238") e as com zero ficam desligadas. A barra
  do computador cabe numa linha (69 px): período, região, bairro, categoria e "Mais filtros".
- Sobre o dado: mesmo revisada, "Lâmpada apagada" é ~88% das saídas. O ganho da revisão está nas categorias menores
  (risco elétrico, braço, implantação), que antes ficavam escondidas em "Iluminação pública irregular".

Ajustes no mesmo dia, depois de usar a página:

- A faixa "dados desatualizados" saiu e virou um selo âmbar no cabeçalho, que também aparece no celular.
- Troca de filtro com esmaecer de 160 ms (View Transitions); cabeçalho, filtros e navegação ficam parados, e com
  movimento reduzido não há animação.
- Risco elétrico com estado ativo claro ("Mostrando só risco elétrico · ver todas").
- Período mais enxuto: 6 atalhos, grade de meses com contagem, intervalo personalizado recolhido e "contar pela data de".
- Listas de região, bairro, categoria e origem próprias (Base UI Select, com altura máxima, contagem em cinza, bairros
  agrupados por região; escolher o bairro acerta a região). No celular continuam os seletores do sistema.
- Cor fixa por região (`lib/cores.ts`) em todas as listas; categoria dominante (mais que o dobro da segunda) com
  escala própria; Movimento da fila como extrato no celular.
- Fim do dia: o período padrão passou a ser os últimos 30 dias ("Todo o período" vira `?periodo=tudo`). A situação saiu
  dos filtros do site, porque no Panorama só confundia, e voltou como controle próprio no Mapa e nos Relatórios.

## Fase 3: Mapa (12/10/2026)

- Um pino por serviço, desenhado em canvas direto no Leaflet (até ~17 mil sem travar). Cor = situação; aro laranja =
  risco elétrico em aberto; dica ao passar o mouse; tocar abre a ficha.
- Controle "Mostrar" (`?mostrar=`): Abertos (padrão), Em atraso, Executados no período e Todos do período.
- Os filtros de lugar, categoria e origem reenquadram o mapa; o período só conta nos modos de período.
- Painel clicável: total e situação, esperando há mais tempo (abre a ficha e voa até o pino), regiões, bairros e
  categorias.
- Mapa visível no celular (58dvh, painel embaixo). A caixa de Niterói do site antigo descarta coordenada errada.
- Um tropeço do desenvolvimento: com o servidor já aberto, a entrada de um componente novo do Base UI fez o Vite
  reorganizar as dependências e misturar duas cópias do React ("Invalid hook call"). Recarregar a página resolve.

Ajustes do mesmo dia:

- "Perto de mim" (geolocalização) entrou e saiu no mesmo dia.
- Pinos empilhados: serviços na mesma coordenada (cidade: 223 em 84 pontos) viram um pino com o número, na cor da pior
  situação, e a lista no popup abre cada ficha.
- Enquadramento mais perto (zoom fracionado de 0,25, margem de 16 px, até zoom 17). No computador, mapa e painel vão
  até o fim da janela sem rolagem sobrando.
- O CSV local passou a ser lido num Web Worker (`src/dados/leitorCsv.worker.ts`). A demora no desenvolvimento era
  processar 5,5 MB de CSV, não o download (90 ms).
- "Ver no mapa": o deslocamento do pino descontava a ficha inteira (256 px), mas numa tela larga ela cobre só ~95 px do
  mapa. Agora desconta só o pedaço coberto e, vindo de outra página, abre direto no pino. Medido em 1440×900: pino a
  1 px do centro da parte visível.
- Fundo: OpenStreetMap com cores apagadas (`saturate(0.4)`, filtro `.fundo-suave`, invertido no escuro), para os pinos
  ficarem com a cor só para eles. O botão "Mapa detalhado" volta o OSM colorido e fica lembrado no navegador. Testei o
  CARTO Positron/Dark Matter e descartei: todo tile vinha com a marca d'água "API KEY REQUIRED".
- Celular: Niterói inteira só cabe numa tela estreita em zoom fracionado (~11,25), que borra os nomes e embola os pinos.
  O enquadramento usa zoom inteiro no miolo da cidade (sem os 5% mais afastados de cada lado). Em 375 px: zoom 12, 878 de
  941 pinos à vista; "Ver todos" mostra tudo.

## Fase 4: Prazo (12/10/2026)

"Estamos atendendo bem?" Prazo e dias só existem para quem voltou; o atraso de agora é a fila de hoje. A página foi
refeita no mesmo dia, depois da primeira versão.

1. Quatro indicadores (componente `Indicador`, o mesmo do Panorama): no prazo, tempo médio, em atraso agora e precisou
   voltar. Cada um com mini-tendência de 13 meses, que substituiu dois gráficos mensais sem função na página.
2. Quantos dias levou: histograma de 0 a 15 dias, dia a dia, mais 16–30, 31–90 e > 90, com a cauda cortada no topo
   quando passa do dobro da maior barra. Dá para escolher quem entra na conta (executados no período ou só os que
   saíram no período), com o motivo escrito.
3. Em atraso agora, por região (barra, % da fila, quantos com mais de 30 dias de atraso, o mais antigo), e quanto tempo
   levou, por região, numa tabela de calor (faixas até 3 · 4–5 no prazo; 6–15 · 16–30 · > 30 fora). Com uma região
   escolhida, os dois mostram os bairros dela.
4. Precisou voltar à rua: taxa, "metade voltou em até N dias", reincidentes (3 idas ou mais), por categoria e a lista
   dos que voltaram, com a história inteira do serviço (executado 29/09 → voltou 05/10 (+6 d) → refeito 06/10).

- Bug: `sr-only` direto na `<table>` deixava a `<caption>` aparecer. Agora fica num invólucro.
- Contexto dos números: a piora desde jun/26 é real (equipes no programa de LED, estoque, chuva). Não pus marco de LED
  nos gráficos.
- Ajustes: menos texto e mais número com (%); "mediana: N dias" no lugar de "metade em até"; 100% em vez de 100,0%. Na
  tabela de calor dos bairros, todos aparecem (antes os de menos de 10 executados sumiam e a soma não fechava), com a
  linha "Toda a região" no topo e os de poucos casos agrupados no fim, mostrando a quantidade em vez de %.

## Fase 5: Evolução (12/10/2026)

"Está melhorando ou piorando?" Tudo dentro do período, em intervalos que acompanham o tamanho dele.

- O período termina no último dia com dado. Sem isso, os dias depois da carga viravam "zero saídas". Quando isso
  encurta o período, a comparação usa a mesma quantidade de dias logo antes, e o topo avisa "dados até 09/10".
- A primeira versão, dia a dia até 62 dias, virou serrote (fins de semana dão zero). Ficou assim: até 14 dias, dia a
  dia; até 190 dias, blocos de ~7 dias de tamanho igual cobrindo o período exato; acima disso, mês a mês.
- Gráfico principal com entraram e executados (linhas) e a fila no fim de cada bloco (área cinza), tudo no mesmo eixo.
  Depois, no teste de pior caso, a fila foi para um gráfico próprio em cima, porque achatava as linhas.
- Tempo médio até a execução (com a linha do prazo) e % no prazo ao longo do tempo.
- Saldo por região (entraram − executados) com barra divergente. Conferido: soma das regiões = total (+120 em 30 dias).
- "Categorias: o que mudou" começou como barras com escala por categoria, que enganavam (Poste com 4 parecia maior que
  Lâmpada com 624). Virou tabela: categoria, período, mesmos dias antes e diferença (% só quando os dois lados têm 10 ou
  mais).
- Componente novo `componentes/graficos/GraficoTempo.tsx`: linhas, área, empilhado, eixo único a partir do zero, dica
  sincronizada, último intervalo tracejado e tabela escondida para leitor de tela.
- Junto: favicon corrigido (o `index.html` repetia o base) e cabeçalho dos cartões quebrando a ação para baixo do
  título quando falta espaço.

## Fase 6: Relatórios (12 e 13/10/2026)

Três folhas A4, na tela e na impressão, com a aba na URL (`?relatorio=`). Na impressão sai só a folha, sempre no tema
claro, com A4 de 12 mm de margem, sem quebrar linhas no meio e com as cores das barras.

- Mensal: voltou a ser o relatório do site antigo, seção por seção como o `relatorio.js`, com o seletor próprio "Mês
  de referência". Duas versões: mês (indicadores com "vs. ago/26", movimento da fila, faixas ≤3/4–7/8–15/>15,
  categoria, região, bairros) e histórico completo (indicadores gerais, composição da fila, últimos 3 meses, evolução
  mensal em dois gráficos em vez de dois eixos, os mais antigos). Mesmas cores de célula do antigo. Conferido contra o
  CSV pela lógica antiga (set/26: 1.191 · 511 · 680 · 30,7% · 10,8 d · fila 726→1.286 · 631 = 339+292).
- Em aberto: igual ao PDF do `relatorio_abertos.py` (unidade = saídas sem retorno; espera = dias desde o registro),
  com contexto, 6 indicadores, composição da fila, por bairro ou região, categoria, origem e os mais antigos com
  endereço. Cabe em 1 página como o original.
- Lista de campo: região → bairro → mais antigos; endereço e local para quem tem acesso; "Todos em aberto / Só em
  atraso"; cada região começa numa página nova e o cabeçalho da tabela se repete.
- Tabelas com cabeçalhos e números centralizados (textos longos à esquerda), cada uma num cartão com borda, como no PDF
  do script. O número do serviço é uma pílula que abre a ficha; no papel, só o número.
- Testado imprimindo de verdade (Chrome sem janela): em aberto de Pendotiba em 1 página, mensal em 2, histórico em 3,
  lista de campo de Pendotiba (154 em atraso) em 6.

## Fase 7: conferência e divisão do código (13/10/2026)

- Conferência completa em `docs/CONFERENCIA_V2.md`: site antigo e novo sobre o mesmo CSV. Tudo que mede a mesma coisa
  bate; as diferenças são de definição (reaberturas, abertos de hoje × do período, mês em curso, faixas, mediana).
  Corrigido: a variação do "No prazo" do Panorama passou a ser em pontos percentuais.
- Cada página virou um arquivo à parte (`src/paginas/carregar.ts`, `React.lazy`). Depois da 1ª página, as outras são
  baixadas quando o navegador fica livre, e trocar de página continua instantâneo. Bibliotecas em arquivos próprios
  (`vite.config.ts`), para ficarem no cache quando só o código do site muda. Abertura: de um arquivo de 328 kB gzip
  para ~290 kB em 5 ou 6 arquivos; cada página tem de 1 a 11 kB gzip.
- Limpeza: saíram `recharts`, `react-virtuoso`, código sem uso, o `legado/`, os prints e o Apps Script do site antigo.
  O tema abre sempre no claro; o escuro é pelo botão.

## Origem, vereadores e indicações (13 e 14/10/2026)

Decisões de 13/10:

- Vereadores são públicos, com limites: a página mostra o que cada um pediu e em que pé está, sem tempo médio, sem % no
  prazo, sem comparação entre eles e sem cores de bom ou ruim. Prazo é desempenho da SECONSER, e lado a lado por
  vereador seria lido como favorecimento. Prazo e Evolução continuam aceitando o filtro.
- LED fica fora dos cartões e filtros; aparece só na ficha.
- A origem não ganhou um 2º nível no seletor (seriam ~60 opções). O detalhe se escolhe tocando nas listas.
- Fotos dos vereadores baixadas e tratadas aqui, sem link para o site da Câmara.

Números do retrato de 09/10 (serviços): Cidadão 9.909 · Regional 5.156 (19 regionais; ARMISE 1.158, ARO 1.134, Rio do
Ouro 910…) · Vereador 1.044 (22 com nome; Binho 257, Rodrigo Farah 246, Renato Cariello 105, Fernanda Louback 103,
Pipico 94, Beto da Pipa 77, demais ≤ 13; 54 "Indicação (Câmara)" sem nome) · Associação 371 · Direção SECONSER 255 ·
Ouvidoria 189 · Prefeitura Móvel 29 · Secretaria 16 · Deputado 4.

Filtro "quem" (13/10):

- `quem` vai na URL junto da origem (`?origem=Regional&quem=ARMISE`) e vale em todas as páginas. Na barra aparece como
  etiqueta removível; trocar ou limpar a origem limpa o quem.
- `quemDe` (`dados/regras.ts`): vereador pela pessoa (não pelo tipo de pedido); sem nome, "Sem vereador identificado"
  (54); as outras origens pelo `origem_detalhe`; Cidadão não tem 2º nível.
- No cartão "Quem pede", tocar numa origem com 2 nomes ou mais abre a lista dos nomes, e "← Origens" volta. A lista
  desliza de lado (View Transitions). Com tempo fixo de 500 ms a marca de direção sumia no meio da troca e a lista
  antiga reaparecia; passou a sair só quando a transição termina.
- Conferido contra o CSV (Regional 5.186: ARMISE 1.158/fila 54, ARO 1.134/76; Vereador 1.046: Binho 257/26, Rodrigo
  Farah 246/11).

Fotos dos vereadores (13 e 14/10):

- As do site da Câmara variam muito (de 130×140 a 360×390, JPEG com extensão .png, umas com moldura branca). Recortei
  as 22 no rosto, na mesma escala (topo da cabeça, queixo e centro marcados à mão; cabeça = 58% do quadrado), em WebP
  256×256 (~15 kB cada) em `public/img/vereadores/<id>.webp`. Parâmetros em `docs/fotos-vereadores.json`; para refazer:
  `scripts/recortar-fotos-vereadores.mjs <pasta das originais>`.
- A 1ª versão cortou a cabeça da Fernanda (queixo marcado em 48% da altura, era 60%); remarquei.
- 10 originais têm só 130×140 e ficam suaves acima de ~64 px. A Câmara não publica versão maior.
- Sem foto (Eduardo Paiva, Fael) ou vereador novo sem arquivo: iniciais. "Sem vereador identificado": ícone da Câmara.
  Vereador novo pede foto nova, feita à mão.

Página Vereadores (14/10):

- `/vereadores`, 5ª página do menu. Cálculos em `calculos/vereadores.ts` (unidade = pedido; "no período" = com saída no
  período; em aberto = fila de hoje).
- Lista: frase de resumo, cartões com foto dos 6 com mais pedidos no período, "Demais vereadores" e a linha "Sem
  vereador identificado".
- Perfil = filtro `origem=Vereador&quem=<nome>`, com link para compartilhar: pedidos no período, já executados, em
  aberto agora, pedidos por mês desde o começo da base (com 13 meses, a Fernanda, que teve 99 dos 103 em jul–ago/25,
  sumia), regiões (tocar abre os bairros), categorias e em aberto hoje.
- No perfil entrou uma exceção à regra de 13/10: tempo até a execução (média e mediana), sem comparação nem cor.
- Indicações legislativas: 350 no total, 332 com a tag 3067 do Colab. Os outros 18 tinham a tag 367 ("indicação",
  que é outra), vestígio da troca de tags do Colab; todos tinham ofício ou indicação na descrição e receberam a 3067 no
  banco. Indicação em aberto ganha um destaque discreto (cor de ação, não de alerta) e o perfil tem "Todos /
  Indicações" quando há dos dois tipos.
- Conferido contra o CSV: 1.044 pedidos, 82 em aberto (6,2%); Binho 257/231/26, Rodrigo 246/235/11, Renato 105/91/14,
  Fernanda 103/103/0, Pipico 94/76/18, Beto 77/70/7. Binho: 196 indicações, 6,9 dias (mediana 2) em 231 execuções.

## Ajustes de 14/10/2026

- Filtros continuam seguindo de uma página para outra. Para ninguém esquecer filtro ligado, o celular mostra as
  etiquetas logo abaixo do botão "Filtros", numa linha que rola de lado, com "Limpar tudo" primeiro.
- O Mapa respeita o período em todos os modos: Abertos e Em atraso são os em aberto hoje que saíram no período. O painel
  avisa "Só os que saíram no período… A fila toda tem N". Conferido: 30 dias = 506. Os blocos de "agora" (Panorama,
  Prazo, Vereadores) continuam fora do período e dizem isso na tela.
- Créditos do mapa no escuro ficavam com fundo branco e texto claro (o CSS do Leaflet carrega depois); corrigido.
- Panorama: cada faixa de "Há quanto tempo esperam" é tocável e mostra só ela na lista ao lado. Com uma faixa escolhida,
  "Onde estão" mostra as regiões com quantos daquela faixa (tocar abre os bairros). Conferido: 31–90 dias = 541
  (Oceânica 176, Norte 125, Pendotiba 84, Praias 82, Leste 74).
- Mini-linhas dos indicadores marcam os meses do período escolhido.
- Relatórios no celular: lista de campo em cartões, tabelas largas rolando de lado (`Rolavel`) e botões de compartilhar.
  A 1ª versão da rolagem não rolava (item de grade não encolhe abaixo do conteúdo), corrigido com `min-w-0`. Testado por
  script de 390 a 1440 px e na impressão.
- Hover era a tinta a 3%, quase invisível no escuro. Viraram tokens por tema (`realce`, `realce-forte`), e o que é
  clicável mostra a mãozinha (o Tailwind 4 tirou o `cursor: pointer` dos botões).

No prazo e tempo médio contando pela saída: nos meses recentes muita coisa ainda está em aberto (set/26: 57% dos
1.191). O tempo médio só via os rápidos, e o "no prazo entre os executados" deixava os atrasados de fora.

- No prazo = em até 5 dias ÷ (executados + em aberto que já passaram do prazo). Set/26: de 30,7% para 13,2% (157 de
  1.191). Pelo retorno não muda. Vale no Panorama, no Prazo e na Evolução (`indicadores` em `calculos/panorama.ts`).
- Tempo médio continua só dos executados, mas vira "provisório" quando mais de 10% do período ainda está em aberto: nota
  "provisório: 57% ainda em aberto", sem comparação e com linha tracejada a partir do 1º mês provisório.
- O Relatório Mensal não muda, para continuar igual ao antigo. Conferido contra o CSV: jun/26 19,4 d · 21,5%; jul 9,9 ·
  49,3%; ago 12,3 · 28,4%; set 10,8 · 13,2%; abr 4,9 · 74,7%.

Revisão de interface e celular. Já estava certo: nada de `transition: all`, `ease-in` ou `scale(0)`, nada acima de
300 ms, toque com `scale(0.97)`, popovers saindo do botão, busca por teclado sem animação, `touch-action: manipulation`,
16 px nos campos, `dvh`, `safe-area`, `theme-color` pelo tema e `prefers-reduced-motion`. Corrigido:

- Observações do relatório em 12,5 px davam zoom no iPhone; passaram a 16 px no toque.
- Hover dos botões do mapa ficava preso no toque; agora só com mouse.
- A ficha entrava e saía na mesma velocidade; agora entra em 300 ms e sai em 200 ms.
- Os links do menu não selecionam mais o texto nem abrem o menu de "abrir link" no toque longo.
- No teste num Samsung A25, em 17/10, nada disso apareceu.

Fluidez:

- Página nova abre no topo (antes abria na altura da anterior). Filtro e ficha não mexem na rolagem.
- Cópia da parte pública no navegador (`dados/cacheLocal.ts`, IndexedDB): ao abrir, um pedido pequeno pergunta a última
  carga; se é a mesma da cópia, usa a cópia. Medido no build de produção: visitas seguintes de 2,3 s e 22 pedidos para
  0,45 s e 1 pedido. A parte restrita nunca é guardada.
- O mesmo deslizar em todas as listas que trocam de nível (`lib/gaveta.ts`); só desliza a que trocou, as outras
  esmaecem.

Espaços públicos e ruas: o tratamento passou a mandar para a parte pública `tipo_local` (praça, parque, campo/quadra,
praia/orla, escadaria, ciclovia/pista, outro; só quando o serviço é dentro do lugar), `local` (o nome) e
`logradouro_norm` (rua padronizada, sem número). Na carga de 14/10: 532 serviços em 133 lugares e 16.920 com rua. O site
passou a usar essas colunas em 17/10.

## Teste de pior caso (17/10/2026)

Criei cenários de dados inventados, só no `npm run dev` (`src/dev/`, fora do build): seletor no rodapé ou
`?dados=pior`. Pior caso (nomes longos, sem bairro, região, categoria ou pino, pinos empilhados, 912 dias em aberto,
descrição de 2.000 letras, 40 fotos, foto que sumiu), Vazio, Um (toda contagem em 1) e Enorme (8 anos, ~95 mil
saídas). Entram pela mesma porta do dado real (`dados/fonte.ts`). Servem de teste a cada mudança grande.

Corrigido com eles:

- Cabeçalho em 320 px com dado velho e "Entrar" rolava 45 px de lado: abaixo de 360 px o selo vira só o ícone.
- Barra de baixo com 6 páginas em 320 px: nomes encostando, passaram a 10 px abaixo de 360 px.
- Ficha: foto que sumiu do Colab mostra "Foto indisponível"; no máximo 9 miniaturas, a última vira "+N".
- Abrir e fechar a ficha recalculava a página inteira (300 a 400 ms no Enorme); agora ~60 ms.
- Listas com barra: todas as barras terminam no mesmo ponto (`subgrid`) e os nomes vão até 3 linhas.
- "Sem categoria" onde a categoria falta; regiões vazias com aviso; eixos com passo mínimo 1; títulos de coluna dos
  relatórios podem quebrar (cortava "ESPERA MÉDIA").
- Iniciais do vereador sem foto ignoram título (Dr., Professora) e o apelido depois da "/".
- Bairro que não está na tabela entra nas opções e na busca.
- Relatório Em aberto: "por mês de registro" só com os 12 últimos e "antes de…".

Mais ajustes do dia:

- Cabeçalho do computador com 64 px (era 56): em tela cheia o logo ficava colado na borda.
- Com muitos anos, a grade de meses mostra os 2 mais recentes e "Anos anteriores" para abrir; antes o fim do popover
  ficava fora da tela.
- Panorama: uma chave só para as quatro listas (Saíram no período, Em aberto do período, Na fila agora). Em "Saíram", a
  barra mostra em azul o que já voltou e em âmbar o que segue em aberto.
- Relatórios Em aberto e Lista de campo ganharam o seletor "Saíram para a rua" (`?saida=`). O período do site não vale
  nessas abas, porque esconderia os parados há mais tempo.
- Busca (`busca/casar.ts`) por palavras em qualquer ordem, sem acento e tolerando 1 erro de digitação (2 em palavras
  longas): "amral peixoto" acha "Av. Ernani do Amaral Peixoto". Poucos ms por tecla.

Datas impossíveis e erros (cenários Lento, Erro e Erro restrito; o pior caso ganhou saída em 2062, saída daqui a 3 dias,
retorno no futuro e saída em 2016). O dado real não tinha nenhuma data impossível (menor saída: 09/07/2025).

- Saída no futuro fica de fora e retorno no futuro vira "ainda não voltou" (`base.datasImpossiveis`); antes aparecia
  "−13.144 dias" na lista de campo e "Em outubro de 2062" no seletor. O selo dos dados lista o que ficou de fora. Saída
  antiga (2016) o site não barra; isso é com a sincronização, no projeto de dados.
- Erro na parte restrita não é "sem acesso": ficha e Relatórios mostram o erro com "Tentar de novo" (antes ficavam
  carregando para sempre).
- Mensagens de erro em português (sem conexão, banco demorou, sessão expirou); o texto técnico vai para o console.
- Base fora do ar: selo vermelho "Sem dados".

Acessibilidade: axe-core 4.10 (WCAG 2.2 AA) em todas as páginas, nos dois temas, computador e celular, com busca,
período, entrar, filtros e ficha abertos, mais teclado de verdade. Ficou sem violações, menos o aviso de "região" nas
listas abertas (o Base UI as monta fora das regiões da página).

- "Pular para o conteúdo" trocava de página por causa das rotas em "#"; agora leva o foco ao `<main>`.
- Leitor de tela lia "595 em aberto" em vez de "59, 5 em aberto", e "9111,2%" na legenda; corrigido.
- Contraste: `ink-3` claro de #64748d para #5a6a83 (≥ 4,7:1); porcentagens dentro das barras com texto escuro nas
  faixas claras.
- Teclado: a busca devolve o foco ao botão; entrar abre no e-mail; os grupos de pinos saíram do Tab (a lista do painel
  traz os mesmos serviços).
- Linha pequena das listas: tem que ser parte do número grande ou dizer de onde vem. "Na fila agora" passou a dizer
  "222 deles saíram no período" (antes "445 no período", que parecia 445 dos 513).

## Ruas e espaços públicos no site (17/10/2026)

Dado na carga de 16/10:

- `tipo_local`/`local`: 536 serviços. Praça 284 (83 lugares; 89 sem nome), praia/orla 108, escadaria 79, campo/quadra
  32, ciclovia/pista 17, parque 12. Em aberto hoje: 25; nos últimos 30 dias: 14.
- `logradouro_norm`: 17.072 serviços, 53 sem rua; 2.424 pares rua × bairro. Nomes genéricos ("Rua A" em 11 bairros)
  fazem a rua ser sempre rua + bairro.

Com tão pouco espaço público por mês, não fiz filtro nem camada no mapa para eles, nem filtro de rua na barra. O que
entrou:

- Ficha: em "Onde", a rua (pública, sem número) e o espaço público ("Praça César Tinoco (praça)"). Bloco "Perto daqui":
  outros em aberto a até 300 m, com distância e rua, e quantos pedidos esse raio teve em 12 meses. Sem pino, cai para
  "Nesta rua". Vizinho de outro bairro ou região diz qual.
- Lista de campo: dentro do bairro, grupos de pedidos próximos. O mais antigo ainda sem grupo puxa os que estão a até
  300 m (`lib/geo.ts`, `calculos/relatorios.ts`); o nome do grupo é a rua mais comum ("… e arredores"). Agrupa pela
  distância e não pelo nome da rua porque avenida longa tem o mesmo nome a quilômetros: no dado real, 19 das 151 ruas
  com 2 ou mais abertos no mesmo bairro têm pedidos a mais de 600 m. Resultado: 812 abertos em 297 grupos, 86% em
  grupos de 2 ou mais.
- Relatórios: o cabeçalho diz "Dos 39 que saíram para a rua nos últimos 30 dias, 12 seguem em aberto". Antes, Leste em
  30 dias mostrava 12 e o Panorama 39, os dois certos, sem dizer a relação.
- A busca acha serviços pelo nome da rua.
- O número de cada opção dos filtros é o de saídas no período, e a lista diz isso no topo.
- Escolhas de dentro de uma página (aba, só em atraso, época, mês de referência, o que o mapa mostra) não vão mais junto
  ao trocar de página; os filtros do site continuam indo. O mês do Mensal passou para `?referencia=`.

Acabamento do pior caso:

- 320 px e zoom de 200% em todas as páginas: só dois lugares rolavam de lado, corrigidos.
- Mapa com muitos pontos: os grupos de pinos passaram para o canvas (antes eram ~2 mil elementos na página). Com o dado
  real, um zoom passou de 3,5 s de travamentos somados para ~0,9 s. No Enorme (80 mil) ainda pesa, mas está longe do
  volume real.
- O seletor de cenários de desenvolvimento saía na impressão; corrigido.

Animações, revistas no mesmo dia: com movimento reduzido tudo vira esmaecer de 160 ms; a gaveta de filtros sai em
200 ms e entra em 300, como a ficha; o voo do mapa caiu de 0,6 para 0,4 s (`DURACAO_VOO`); o toque (0,97) voltou a
animar nos botões, porque a lista de cores do `Botao` tirava o transform da transição. Entraram o retorno ao toque nas
linhas (`tocavel`, fundo mais escuro por 100 ms) e o esmaecer da página quando sai do esqueleto (`.entra-suave`). Ficaram
de fora: animação na busca, números contando e expansões animadas.

Frases de abertura: curtas (2 a 4 linhas no celular), com todo número sendo parte de um total que aparece na frase, e
período separado de "hoje".

- Panorama: "Hoje há 812 serviços na fila, 721 em atraso. Nos últimos 30 dias, saíram 650 para a rua: 64 foram
  executados no prazo, 495 passaram do prazo e 91 ainda estão no prazo." Cada parte com o verbo, porque "64 no prazo"
  não dizia 64 o quê.
- Evolução: "650 entraram na fila e 809 foram executados: a fila caiu de 971 para 812."
- Vereadores: "saíram 30 pedidos de vereador para a rua. Na fila de hoje há 58, 30 deles indicações legislativas."

## Publicação em teste e nova senha (17/10/2026)

- Workflow `.github/workflows/publicar.yml` com as etapas `teste`, `troca` e `final`, testado localmente nas três. A
  história da troca está em `docs/PUBLICACAO.md`.
- No ar em `…/dashboard-seconser/teste/` e testado num Samsung A25. Ajuste depois do teste: a chave tripla do Panorama
  no celular virou 3 colunas iguais, com alvo de 44 px.
- "Esqueci a senha" mandava o e-mail certo, mas o link voltava em `#access_token=…&type=recovery`, que o HashRouter lia
  como rota ("Em construção"); e não havia onde digitar a senha nova. O `index.html` guarda esse retorno em
  `sessionStorage['retorno-auth']` antes do app abrir; `dados/sessao.tsx` usa os tokens e abre o
  `DialogoNovaSenha.tsx`. Link vencido ou usado mostra "O link do e-mail expirou ou já foi usado…". Testado com Chrome
  sem janela (link vencido, token falso, respostas simuladas) e de verdade: saí, pedi o link, abri do e-mail e troquei
  a senha.

## Relatório em PDF de verdade (17/10/2026)

No A25, o botão "PDF" abria o salvar/imprimir do Android, e "Compartilhar" mandava só o link, que pede login. Para mandar
a quem não tem conta, precisava ser o arquivo. O PDF passou a ser montado no próprio navegador.

- `src/relatorios-pdf/`, carregado só quando usado: `motor.ts` (pdf-lib, Inter em .woff, quebra de texto, rodapé
  "Página x de y"), `pecas.ts` (cabeçalho, seção, cartão, tabela, barra, gráfico) e um arquivo por relatório, com as
  mesmas seções da tela.
- Montado a partir dos dados, não é foto da tela: texto pesquisável, arquivo leve (Mensal ~30 KB, Lista de campo da
  cidade ~165 KB), tabelas que continuam na página seguinte repetindo o cabeçalho, cada região da lista de campo numa
  página nova.
- Com endereço, o rodapé avisa "Contém endereços: uso interno", porque o arquivo leva dado restrito para fora do login.
- Celular: "Link" e "Compartilhar PDF" (sem suporte a arquivo, "Baixar PDF"). Computador: Copiar link, Imprimir e Baixar
  PDF. O navegador só abre o compartilhar logo depois do toque, então o gerador e as fontes (~0,5 MB) descem 1,5 s
  depois de abrir Relatórios; se ainda assim demorar, aparece o aviso "PDF pronto · Compartilhar".
- Desempenho, depois de três ajustes (largura de texto guardada, regras tipográficas desligadas, WOFF convertido uma vez
  por visita): Mensal 0,2 s, Em aberto 0,25 s, Lista de campo 0,8 s com 323 serviços. Fila real (~800): ~1,5 s.
- Testado com Chrome sem janela nos três relatórios e nos cenários vazio, um e enorme, com o texto extraído do PDF
  batendo com a tela. No A25 o "Compartilhar PDF" funcionou com dado real.
- Fonte em .woff e não .woff2: o fontkit do pdf-lib quebra ao recortar woff2.

## Marcador deslizante nas chaves (18/10/2026)

Peguei de um vídeo de painel o único efeito que fazia sentido aqui: a escolha de uma chave desliza de uma opção para a
outra. Deixei de fora números contando (um print no meio mostra número errado), barras crescendo e cartões entrando um a
um (repetem a cada filtro) e vidro fosco ou gradiente (contra o DESIGN.md).

- `componentes/ui/MarcadorChave.tsx`: acha a opção escolhida sozinho, acompanha mudança de tamanho, desliza em 220 ms e
  pula com movimento reduzido.
- Cada chave ficou fora do esmaecer da troca de página; sem isso apareciam dois marcadores por um instante.
- Está nas 7 chaves do site. Testado quadro a quadro, no celular de 375 px e no tema escuro.

## Relatórios: "Hoje", mutirão e quebra de página (20/10/2026)

- `ae4c318`: opção "Hoje" em "Em aberto que saíram para a rua". Na conferência, dois ajustes: com "Hoje", a
  chave "Só em atraso" some (seria sempre vazia); antes da carga do dia, o cabeçalho diz "a carga de hoje ainda não
  entrou (dados até 19/10)", em vez de uma lista vazia.
- Lista de campo no mutirão: 75 saídas de Camboinhas no mesmo dia viraram 11 grupos, com nomes repetidos e um grupo de 18
  pedidos em 11 ruas. Todos tinham 0 dia de espera, então o ponto de partida de cada grupo era qualquer um. Três ajustes
  em `porProximidade`: no empate começa pelo pedido com mais vizinhos; o nome não se repete no bairro; grupo que sobra
  com 1 ou 2 pedidos é desfeito e vai para o vizinho mais perto. Camboinhas ficou com 7 grupos, sem nome repetido.
- Ideia que não entrou no site: áreas com o nome que a equipe usa nos bairros grandes. Existe um rascunho no projeto de
  dados (`tratamento_manual/areas_bairros.py`, que gera `saidas/relatorios/areas_bairros.xlsx`).
- No celular o "Compartilhar PDF" funcionou, mas a página 1 saía com metade em branco: o bloco seguinte não cabia e
  pulava inteiro. Tentei uma "página contínua" no celular e desfiz no mesmo dia. Ficou A4 normal com regra de quebra em
  `relatorios-pdf/pecas.ts`: bloco pequeno (até ~1/3 da página) não quebra; tabela longa começa onde está e continua
  repetindo o cabeçalho; duas colunas que não cabem vão uma embaixo da outra; cartão nunca começa só com o título no pé
  da página. Mensal set/26: página 1 de 57% para 92% ocupada.
- O botão Imprimir passou a imprimir o mesmo PDF, porque imprimir a tela obrigava a mexer na escala. Ctrl+P continua
  imprimindo a tela.
- Histórico do Mensal: gráfico novo "Saídas × retornos por mês", com a fila no fim do mês como área cinza e bolinha ×
  quadradinho nos pontos para impressão em preto e branco. A linha de saídas passou de azul para marinho, porque azul e
  laranja davam dois cinzas parecidos no P&B (conferido simulando a impressão). A Evolução mensal ficou só com o % fora
  do prazo, porque tempo médio e % fora subiam e desciam juntos.
- Ficha com acesso: descrição e fotos no topo, e o endereço completo no lugar da rua sem número. O mini mapa mostra os
  vizinhos de "Perto daqui" e amplia em tela cheia. "Como chegar" (rota no Google Maps) foi feito e tirado, porque as
  equipes não usam o painel na rua. Testado com acesso (pior caso) e sem login (925835 com os 14 vizinhos).

## Ficha e relatório Em aberto (21/10/2026)

- Ficha revista: gaveta com 45% da largura (mínimo 560 px); título = categoria, com o selo da situação ao lado; três
  zonas (o quê, onde, contexto), com quem pediu e histórico lado a lado quando cabe; rótulos mais fortes; fotos em
  miniaturas de tamanho controlado. Saíram o bloco "Problema" e a categoria antiga do Colab.
- Em aberto: a tabela de distribuição desce um nível (cidade → regiões, região → bairros, bairro → ruas, com as 10 ruas
  com mais pedidos e "Demais"). Antes, com um bairro só, era uma linha igual ao total. Papel igual à tela.
- Em aberto com "Hoje": espera e atraso davam zero. Virou o resumo do dia, no mesmo esqueleto: frase de abertura,
  indicadores (saíram hoje, voltando à rua, institucionais, bairros atendidos) e distribuição com quantidade e %. Tirei
  o risco elétrico desse modo (a categoria indicava o que podia ser, não o que era) e a lista "Saíram hoje" (a lista
  do dia é a Lista de campo, e num mutirão ela estourava). Barra por região e pizza foram descartadas: a barra duplicava
  a tabela e a pizza, com uma fatia de 87%, vira cinzas iguais em P&B.
- Em aberto com as outras épocas (7, 30, 90 dias, ano, mês): "Dos 476 que saíram para a rua nos últimos 7 dias, 372
  seguem em aberto (78,2%) e 104 já tiveram retorno." O que a época não deixa variar sai (num mês fechado, "Em atraso"
  é sempre 100%), e a barra de espera mostra só as faixas possíveis.

## Relatórios: aba Executados e listas (24/10/2026)

Faltava uma listagem dos serviços fechados. `relatorioExecutados` (calculos/relatorios.ts), `Executados.tsx` e
`relatorios-pdf/executados.ts`:

- Época pela data de execução (`?execucao=`): último dia com execução, últimos 7 dias (padrão), 30 dias ou um mês. Sem
  "Hoje" e "Ontem", que viviam vazios porque as execuções só entram com a carga.
- Frase ("Nos últimos 7 dias foram executados 401: 209 no prazo (52,1%)…"), indicadores, média e mediana, barra com as
  faixas do Prazo e distribuição um nível abaixo do filtro, com categoria e origem lado a lado.
- "Só o resumo" (padrão, uma página) ou "Com a lista (N)": a cidade em 7 dias com lista dá ~12 páginas.
- No PDF, a tabela repete o nome do grupo ao virar a página ("Camboinhas · continuação"), também na Lista de campo. A
  palavra que quebra na coluna passou a ser medida no peso em que é desenhada ("Associação" partia em "Associaçã / o").
- Endereço curto nas listas dos relatórios (`enderecoCurto`): sai " - Bairro, Niterói - RJ, CEP, Brasil". A ficha segue
  com o endereço inteiro.
- Conferido com o banco: 22/10 = 127 (68 no prazo); 18 a 24/10 = 401 (209 no prazo). Resumo em 1 página nas 5 regiões,
  em Camboinhas e na cidade.

Outras correções do dia:

- Barra de cima entre 1024 e 1280 px: só o logo, porque o nome voltava a estourar ~50 px.
- Cabeçalho da folha com o título na largura toda e as datas embaixo, à direita.
- Número do serviço e "2ª ida" empilhados, a ida numa pílula com borda, na tela e no PDF.
- Testei no Panorama um gráfico "dia a dia" de saídas × executadas. Os fins de semana (zero) deixavam o gráfico com cara
  de quebrado, e a tendência já está na Evolução; tirei antes do commit. Também ficaram de fora ideias de outros
  painéis: selos no menu, barra flutuante, cartão "hoje" separado, ritmo do mês no indicador.

Página Serviços e busca rápida:

- `/servicos` (paginas/Servicos.tsx, calculos/servicos.ts): um serviço por linha, pela saída mais recente, com busca
  aproximada, chave Todos · Em aberto · Em atraso · Executados, ordem pelas colunas, datas com ano e páginas de 50. O
  período do filtro não vale aqui. No mesmo dia virou página da equipe, com o mesmo bloqueio dos Relatórios. Dado real:
  17.724 serviços.
- Busca rápida sem regiões e bairros; cada resultado com número, categoria, bairro e selo da situação. Abrir a ficha
  guarda o texto da busca. Enter sem escolher nada abre a lista completa em Serviços.
- Barra de cima com 7 páginas: entre 1024 e 1280 px, "Buscar" vira só a lupa. Medido de 1024 a 1920 e de 320 a 390 px,
  com e sem login.
- Celular com no máximo 5 itens embaixo: sem login, as páginas públicas; a equipe tem Panorama, Mapa, Serviços,
  Relatórios e "Mais".
- "0 dias" sumiu do site: em aberto desde hoje vira "hoje", executado no mesmo dia vira "mesmo dia" (`diasEspera` e
  `diasLevou` em lib/formato.ts), na tela e no PDF.
- Uma paleta só para as faixas de espera (`COR_ESPERA` em lib/cores.ts): verde → âmbar → laranja → vermelho → vermelho
  escuro, no Panorama, no Mensal e no Em aberto. Antes eram três.

## Executados e "Buscar dados de novo" (26/10/2026)

- `ab0c997`: "últimos 7/30 dias" dos Executados terminam no último dia com execução da cidade, e não hoje (que fica
  vazio até a carga do dia seguinte e fazia perder o 7º dia).
- `5a3ecdb`: "Buscar dados de novo" travava o site. Serviço e saída se apontam, e a comparação do TanStack seguia o
  vai-e-volta; resolvido com `structuralSharing: false` em `useBase`.
- `f1b6622`: Executados com "Saíram para a rua" no mesmo período, e dos executados quantos saíram no período e quantos
  já estavam na rua antes.

## Testes e acessibilidade (31/10/2026)

- Testes automáticos dos cálculos com vitest (`npm test`, em `src/testes/`). `base.ts` monta uma base pequena à mão
  (hoje = 31/10/2026), e 44 testes conferem textos de dias, prazo e situação, mediana, endereço curto, chave de mês,
  Em aberto, Executados, Lista de campo e a página Serviços. Estraguei `diasEspera` e o prazo de propósito para ver os
  testes falharem. O deploy roda `npm test`: teste falhando, nada é publicado.
- Acessibilidade das telas novas (axe e teclado, claro e escuro, 1280 e 375 px): `ink-3` do escuro de #7d8ba1 para
  #8593a9 (dava 4,3:1 no item escolhido da busca); item destacado dos menus com fundo mais forte; a tabela de Serviços
  anuncia "1–50 de N serviços" para o leitor de tela. O axe ainda acusa "region" no menu "Mais", que o Base UI monta fora
  do `nav`; é boa prática, não WCAG.

## Tela e PDF com as mesmas definições (01/11/2026)

- Cores das faixas e textos repetidos entre a folha da tela e o PDF passaram a ficar num lugar só (lib/cores.ts e
  calculos/relatorios.ts). 22 telas e 16 páginas de PDF comparadas pixel a pixel antes e depois: iguais. O teste
  `cores.test.ts` garante uma cor por faixa e nenhuma faixa com o laranja do risco.
- A faixa "16 a 30 dias" parecia o risco elétrico (ΔE 4). Passou para `FAIXA_16A30 = '#dc6a17'`, a ΔE 7,5 do risco e com
  luminância entre o âmbar e o vermelho para o P&B. Testei também um ocre (#b7810f), que ao lado do âmbar parecia
  mostarda.
- Publicação final: `ETAPA: final`, o `/legado/` saiu e os endereços dele redirecionam para o mesmo assunto no painel
  novo. A `main` avançou até a `v2` e passou a ser o site; o código antigo ficou na marca `site-antigo`. README refeito.
- Indicadores dos Executados numa linha só: "51 saíram antes", "metade até 57,5 dias". A frase virou `fraseDeQuando`,
  a mesma na tela e no PDF, com singular ("1 saiu") e "Todos os N executados…" quando uma parte é zero.

## Relatório anual e site se atualizando sozinho (04/11/2026)

- `ab5a917`: Mensal com "Referência" (histórico completo ou um ano) e "Mês" (ano inteiro ou um mês).
  Relatório Anual: só o que saiu no ano; retornos e fila no fim do mês contam pendentes de qualquer ano.
- Na revisão com dado real: o ano passou a aparecer sempre no histórico ("Em aberto hoje: 905, todos de 2026"); "No
  mesmo dia/período/mês, 74 serviços foram para a rua" no lugar de "Nesse período"; seletores com largura fixa (antes
  tudo pulava ao trocar); rótulos do eixo dos meses no PDF sem encostar. 54 testes.
- Colab fora da planilha: o Supabase só tem os serviços da planilha. Os encaminhados e os em atendimento sem saída estão
  só no MySQL; a consulta é `sql/colab_fora_da_planilha.sql`, no projeto de dados.
- Atualização automática (`useAtualizacaoAutomatica`): a cada 2 min, só com a aba visível, o site pergunta a última
  carga (~80 bytes). Se é mais nova, busca a base por trás, sem esqueleto, e avisa "Dados atualizados · Carga das
  14:32". Filtros, página, ficha aberta e rolagem ficam. Testado com o cenário `?dados=vivo`: trocou aos 116 s e aos
  235 s sem perder nada.
- Tráfego medido: base pública ~0,9 MB por download, restrita ~0,73 MB. Com carga a cada 30 min, uma aba aberta o dia
  todo baixa ~18 MB/dia. O plano gratuito dá 5 GB/mês de saída; o consumo aparece em Supabase → Usage → Egress.

## Leitura no meio da carga (05/11/2026)

- `433fa41`: às 12h12 uma leitura no meio da carga estourou os 8 s do Supabase, com 19 páginas pedidas
  juntas, e o site ficou ~3 min sem dados. Agora são no máximo 4 por vez, com nova tentativa em 5 s; se a carga nova não
  vem, o site mostra a cópia guardada com o selo âmbar "Não atualizou". O deploy desse commit falhou por um problema do
  GitHub Actions ("Timeout reached"), e o "Re-run failed jobs" publicou.
- O selo mostrava "Atualizando…" a cada carga automática e empurrava o Buscar ~85 px. Com dados na tela, agora só o
  ícone gira. "Tentando de novo…" virou "Tentando…". Folga do cabeçalho medida de 320 a 1920 px.
- Workflow com as versões novas das actions (o aviso do Node 20 ia virar erro) e sem `.nojekyll`.
- README refeito com 14 imagens em `docs/img/`, todas com dados fictícios do cenário novo `?dados=demo` (vereadores
  "Vereador 1…7", sem fotos). O `pior` usa nomes e fotos de vereadores reais com números inventados e não serve para
  um repositório público.

## Lista de campo sem explicação no topo (09/11/2026)

- `d685525`: saiu o texto explicativo do topo da Lista de campo, na tela e no PDF.

## Ponto no mapa restrito e cabeçalho novo (11/11/2026)

- `c164ea1`: o pino cai na porta de quem pediu, então `lat` e `lng` saíram da `vw_servicos` e foram para o
  `servicos_detalhe`, com a mesma regra da descrição e do endereço. O site lê a base pública sem pino, e `comPinos`
  (dados/montar.ts) junta o pino para quem tem acesso, numa cópia nova. O Mapa virou página da equipe. O navegador
  guarda uma cópia só, e gravar a nova apaga as antigas, que ainda tinham o pino.
- `065f95c`: cabeçalho do computador em três colunas (logo, menu no centro, ações). O menu mostra sempre as 7
  páginas, as da equipe com cadeado para quem não entrou; antes elas sumiam e o menu mudava de tamanho depois do login.
  As três páginas da equipe abrem a mesma tela "Parte restrita".
- Medi o cabeçalho em 1024, 1150, 1280 e 1440 px sem login: nada se sobrepõe (a menor folga é de 12 px, em 1024), e em
  1440 o menu fica no centro exato.
- `92d2d9f`: o "Ver no mapa" do perfil de vereador some para quem não tem acesso.

## Mapa: enquadramento ao mudar de tamanho (23/11/2026)

- `4dd83d5`: com "Todo o período", a área do mapa só ficava na altura certa depois do primeiro enquadramento.
  O Leaflet mantém o canto de cima fixo ao mudar de tamanho, e o mapa abria deslocado para São Gonçalo. Agora, enquanto
  ninguém mexe no mapa, o enquadramento automático é refeito no tamanho novo.

## Risco elétrico pela marca do serviço (30/11/2026)

- `e701243`: o risco elétrico deixou de ser a categoria "Fiação e risco elétrico" e passou a ser a marca
  `risco_eletrico`, que o tratamento põe quando a descrição fala de perigo para pessoas (choque, poste energizado, fio
  exposto ou caído, faísca), em qualquer categoria. A categoria passou a se chamar "Fiação elétrica". Mudou em todas as
  telas e relatórios que destacam o risco. Números de risco de antes e depois dessa data não são comparáveis.

## Em aberto "Hoje": o que se destacou no dia (08/12/2026)

- `3ca5aae`: a frase de abertura repetia as três primeiras linhas da tabela logo abaixo. Agora olha um nível
  abaixo (cidade → bairros, região → ruas) e cita os lugares com pelo menos 15% e 5 saídas do dia, até 3: "Hoje saíram
  90 para a rua; 18 em Serra Grande (20%)." Num dia espalhado fica só o total: "Hoje saíram 40 para a rua, em 18
  bairros." A frase é a mesma na tela e no PDF (`fraseDoDia`). 57 testes.
- Documentação conferida contra o site: README, DESIGN, PUBLICACAO, SEGURANCA, CONFERENCIA_V2 e este diário.

## Textos mais curtos, segurança e manual da prefeitura (08/12/2026)

- `15e6450`: menos texto explicativo nas telas.
  - Saiu a frase de abertura do Panorama, do Prazo e da Evolução. Ela repetia os cartões logo abaixo, e a do Prazo era
    igual à do Panorama. Em Vereadores ficou só a fila de hoje ("Na fila de hoje: 67 pedidos de vereador, 44
    indicações legislativas"), que não aparece em outro lugar.
  - Saíram os subtítulos que repetiam o título do cartão ou ensinavam a ler ("Toque numa região para filtrar",
    "Laranja acima do azul: a fila diminui", "Piores primeiro"), o rodapé da página de Vereadores e a linha "90,8% dos
    pontos são Lâmpada apagada" do Mapa.
  - Ficaram mais curtos os textos do Prazo (cabeçalho do bloco, histograma, atraso e retrabalho), os subtítulos de
    tempo médio e no prazo da Evolução, a abertura de Serviços e as descrições das quatro abas de Relatórios.
  - Os travessões do texto da tela viraram vírgula, ponto ou parênteses. A frase do relatório passou a "Em aberto
    hoje: 10, sendo 7 de 2026…", com o teste ajustado.
  - Ficaram as notas que mudam a leitura do número: a fila de hoje não segue o período, o tempo médio provisório, o
    "em curso, números ainda mudam", o aviso do Mapa sobre mostrar só os que saíram no período e o "filtro de período
    não vale nesta página".
  - O esqueleto de carregamento perdeu a linha que ocupava o lugar da frase de abertura.
  - Na mesma leva, os comentários do código ficaram só com a data e o motivo de cada decisão.
- `f82e4b8`:
  - Auditoria de segurança refeita, depois do pino restrito (11/11) e da marca de risco elétrico (30/11). Nada
    restrito escapa com a chave pública; o detalhe está no `docs/SEGURANCA.md`.
  - React Router 8.4 → 8.5.3, por dois alertas do `npm audit` que não atingiam este site (são de renderização no
    servidor), mas que a atualização resolve. Tipos, 57 testes e build passaram.
  - Ficha: saiu "Dá para resolver na mesma ida." do "Perto daqui", e o cartão restrito passou a dizer só "Só para a
    equipe da DIP."
  - Comparação com o manual da marca da prefeitura (dezembro de 2023): a paleta de dados e de situação já é vizinha
    da do manual, e o índigo de ação ficou, porque nenhuma cor do manual serve para botão sem conflitar com as cores
    de situação ou de dado. Detalhe na seção 2 do `DESIGN.md`.
