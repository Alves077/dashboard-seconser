# Dashboard DIP · SECONSER Niterói

Painel dos serviços de iluminação pública do Departamento de Iluminação Pública (DIP) da SECONSER Niterói. Mostra a
fila em aberto, o prazo de atendimento, a evolução mês a mês, o mapa, os pedidos de vereadores e os relatórios em PDF
usados nas reuniões e na rua.

🔗 **[Acessar o dashboard](https://alves077.github.io/dashboard-seconser/)**

![Panorama: a fila de hoje por tempo de espera e os serviços que esperam há mais tempo](docs/img/panorama.webp)

> As imagens deste README usam dados fictícios, do cenário de demonstração do modo de desenvolvimento (`?dados=demo`).
> Números, endereços e nomes de vereadores são inventados. O site publicado mostra os dados reais.

## Páginas

| Página | Pergunta | O que mostra |
|---|---|---|
| **Panorama** | Como estamos agora? | fila de hoje por tempo de espera, saídas e execuções do período, movimento da fila, regiões, categorias, bairros e quem pede |
| **Prazo** | Estamos atendendo bem? | % no prazo de 5 dias, tempo até a execução, atraso de agora, reaberturas |
| **Evolução** | Está melhorando ou piorando? | saídas e execuções com a fila, tempo e prazo mês a mês, categorias |
| **Vereadores** | O que os vereadores pediram? | pedidos por vereador, situação e perfil de cada um |
| **Mapa** 🔒 | Onde está o problema? | um pino por serviço (abertos por padrão), painel por região e bairro |
| **Serviços** 🔒 | Onde está tal serviço? | todos os serviços, de qualquer data, com busca, situação, ordem por coluna e páginas de 50 |
| **Relatórios** 🔒 | O que levo para a reunião ou para a rua? | Mensal (mês, ano ou histórico), Em aberto, Executados e Lista de campo, na tela e em PDF A4 |

🔒 Só para quem entra com uma conta da equipe. No computador essas páginas aparecem no menu com um cadeado; no
celular ficam fora da barra de baixo até a pessoa entrar.

<table>
  <tr>
    <td width="50%"><img src="docs/img/mapa.webp" alt="Mapa com os serviços em aberto, coloridos por situação, e o painel lateral"><br><sub><b>Mapa</b> 🔒: em atraso, em atendimento e risco elétrico, com os que esperam há mais tempo no painel</sub></td>
    <td width="50%"><img src="docs/img/prazo.webp" alt="Página Prazo com o percentual no prazo e o tempo até a execução"><br><sub><b>Prazo</b>: quanto foi executado em até 5 dias e quanto tempo levou</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/evolucao.webp" alt="Página Evolução com indicadores e gráficos mês a mês"><br><sub><b>Evolução</b>: entradas, execuções e a fila, mês a mês</sub></td>
    <td><img src="docs/img/vereadores.webp" alt="Página Vereadores com cartões por vereador"><br><sub><b>Vereadores</b>: pedidos no período e em aberto hoje (nomes fictícios)</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/servicos.webp" alt="Página Serviços com a tabela de todos os serviços"><br><sub><b>Serviços</b> 🔒: todos os serviços, com busca e situação</sub></td>
    <td><img src="docs/img/relatorio-executados.webp" alt="Relatório de serviços executados na tela"><br><sub><b>Relatórios</b> 🔒: Executados, com indicadores, tempo até a execução e distribuição</sub></td>
  </tr>
  <tr>
    <td><img src="docs/img/ficha.webp" alt="Ficha de um serviço aberta ao lado do Panorama"><br><sub><b>Ficha do serviço</b>: histórico de saídas e o que há perto; mapa, descrição e endereço só para a equipe</sub></td>
    <td><img src="docs/img/busca.webp" alt="Busca rápida com resultados por endereço e situação"><br><sub><b>Busca rápida</b> (tecla <code>/</code>): número, rua ou endereço, com a situação de cada um</sub></td>
  </tr>
</table>

Outras coisas que o site faz:

- Os filtros (período, região, bairro, categoria e origem) ficam no endereço da página. Valem em todas as páginas, e um
  link já filtrado pode ser mandado para outra pessoa.
- O site se atualiza sozinho. Com a aba aberta, ele pergunta ao banco a cada 2 minutos se chegou uma carga nova. Se
  chegou, busca os dados sem recarregar a página, e a ficha aberta, os filtros e a rolagem continuam onde estavam.
- Os relatórios saem em PDF A4, prontos para imprimir em preto e branco ou mandar pelo WhatsApp:

  <img src="docs/img/pdf-historico.png" alt="Primeira página do PDF do relatório histórico" width="420">

- Funciona no celular a partir de 320 px de largura, com a navegação embaixo (até 5 itens), e tem tema escuro.

<table>
  <tr>
    <td width="33%"><img src="docs/img/celular-panorama.webp" alt="Panorama no celular"></td>
    <td width="33%"><img src="docs/img/celular-mapa.webp" alt="Mapa no celular"></td>
    <td width="33%"><img src="docs/img/celular-servicos.webp" alt="Serviços no celular, tema escuro"></td>
  </tr>
</table>

![Panorama no tema escuro](docs/img/panorama-escuro.webp)

## Dados

```
Colab → banco da SECONSER (MySQL) → tratamento → sincronização (a cada 15 min no horário de trabalho, só quando a planilha mudou) → Supabase → este site
```

A parte pública dos dados não tem nada pessoal e qualquer visitante a lê. Descrição, endereço, ponto no mapa e fotos
ficam na parte restrita, que só abre com login de quem está na lista de acesso; quem barra o resto é o próprio banco,
com regras de acesso (RLS). Detalhes em `docs/SEGURANCA.md`. A coleta e o tratamento ficam em outro repositório, e
nenhum dado real entra neste.

Cada linha da base é uma saída para a rua, e um serviço pode ter mais de uma (reabertura). Com retorno, o serviço está
executado. Sem retorno e com mais de 5 dias corridos desde a saída, está em atraso. Fora isso, está em atendimento.

## Stack

Vite, React e TypeScript, com Tailwind CSS, Base UI, TanStack Query e React Router. Mapa com Leaflet e OpenStreetMap,
PDF com pdf-lib, dados e login no Supabase, publicação no GitHub Pages e testes com vitest. Os gráficos são SVG feitos
no próprio projeto, com cores conferidas para daltonismo e para impressão em preto e branco (ver `DESIGN.md`).

## Rodar localmente

Precisa do Node 22 (o Vite 8 pede 20.19 ou 22.12 para cima).

```bash
npm install
cp .env.example .env.local   # e ajuste: VITE_FONTE=supabase, ou csv + DADOS_LOCAIS=<pasta com os CSVs>
npm run dev                  # http://localhost:5173/dashboard-seconser/
```

- `VITE_FONTE=supabase` lê o banco publicado. `VITE_FONTE=csv` lê um retrato do banco em CSV, de uma pasta fora do
  repositório.
- Só no `npm run dev` existem dados de teste (`src/dev/cenarios.ts`, que não vai para o site publicado). Escolha pelo
  endereço `…/?dados=<cenário>#/` ou pelo seletor no rodapé:

  | Cenário | Para quê |
  |---|---|
  | `demo` | demonstração (as imagens deste README): volume realista, sem casos de borda, nomes fictícios |
  | `pior` | o pior caso: nomes longos, campos faltando, pinos empilhados, pedido parado há 900 dias, base desatualizada |
  | `vazio`, `um`, `enorme` | nenhum serviço, três serviços, cerca de 95 mil saídas (desempenho) |
  | `lento`, `erro`, `erro-restrito` | carregamento demorado e falhas de rede |
  | `vivo` | uma carga nova a cada consulta, para ver o site se atualizar sozinho |

| Comando | O quê |
|---|---|
| `npm test` | testes dos cálculos e dos textos dos relatórios (vitest, `src/testes/`) |
| `npm run lint` | oxlint |
| `npx tsc -b` | tipos |
| `npm run build` | gera o site em `dist/` |

## Publicação

Cada push no ramo `main` publica o site no GitHub Pages pelo workflow `.github/workflows/publicar.yml`. Ele instala as
dependências, roda os testes, confere os tipos e gera o site. Se um teste falhar, nada é publicado e o site no ar fica
como estava. Os endereços do site antigo (`pages/mapa.html`, `/legado/` e outros) levam à página equivalente do painel
novo. O código do site antigo (HTML e Apps Script, usado até outubro de 2026) está guardado na marca `site-antigo`.

## Organização do código

| Pasta | O quê |
|---|---|
| `src/paginas/` | uma pasta ou arquivo por página; em `relatorios/` ficam as folhas da tela |
| `src/relatorios-pdf/` | os mesmos relatórios desenhados em PDF, sobre o pdf-lib |
| `src/calculos/` | os números de cada página e relatório, e os textos que a tela e o PDF usam juntos (sem React) |
| `src/dados/` | leitura (Supabase ou CSV), montagem da base, atualização automática e regras de negócio (`regras.ts`) |
| `src/filtros/`, `src/busca/`, `src/ficha/`, `src/mapa/` | filtros no endereço, busca rápida, ficha do serviço, mapas |
| `src/componentes/` | layout, gráficos, estados de carregando, vazio e erro, e peças de interface |
| `src/lib/` | datas, formatação de números e textos, cores (a mesma paleta na tela e no PDF), distâncias |
| `src/testes/` | testes dos cálculos, sobre uma base pequena montada à mão |
| `src/dev/` | cenários de dados de teste (`?dados=`), fora do site publicado |
| `docs/img/` | as imagens deste README |

## Documentação

- `docs/PLANO_V2.md`: diário do desenvolvimento, com o que foi feito, testado e mudado em cada etapa
- `docs/PUBLICACAO.md`: como o site é publicado e como foi a troca do site antigo
- `docs/SEGURANCA.md`: acesso, dados restritos e auditoria
- `docs/CONFERENCIA_V2.md`: conferência dos números contra o site antigo
- `DESIGN.md`: sistema visual (cores, tipografia, gráficos, celular, estados)
