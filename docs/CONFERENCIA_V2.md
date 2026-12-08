# Conferência dos números: site antigo × painel novo (13/10/2026)

Feita antes da troca, para garantir que o painel novo calculava o mesmo que o antigo. É um registro daquela data; as
mudanças de regra que vieram depois estão no fim.

## Como foi feita

Os dois sites rodaram sobre o mesmo dado: o retrato `vw_servicos.csv` de 09/10/2026, com 17.303 saídas, e a mesma data
de referência (13/10). O site antigo, cujo código hoje está na marca `site-antigo` do git, foi servido no próprio
computador. O cache do navegador dele (`localStorage['dip_csv_v2']`) foi preenchido antes com esse CSV convertido para
as colunas da planilha, usando a categoria revisada, a mesma do painel novo. Assim ele rodou sem rede e sem nenhuma
mudança no código. Os números foram lidos das páginas (texto e dados dos gráficos do Chart.js) num Chrome sem janela,
nos mesmos recortes.

## Resultado

| Página antiga → nova | Recorte | O que foi comparado | Resultado |
|---|---|---|---|
| Visão Geral → Panorama | set/26, 3 meses fechados, tudo | entradas e saídas, concluídos, tempo médio, mediana, total e tempo médio por região | igual |
| Qualidade → Prazo | set/26, tudo | tempo médio, mediana, histograma dia a dia (0 a 15) e a cauda (mais de 15 = soma das faixas do novo) | igual |
| Tendência → Evolução | tudo, mês a mês (15 meses) | entradas, concluídos, fila no fim do mês (saldo acumulado), tempo médio, % fora do prazo (o contrário do % no prazo) | igual |
| Relatório (mês e histórico) → Relatórios, Mensal | set/26 e histórico completo | todas as seções: indicadores, movimento da fila, faixas, categoria, região, bairros (volume e fila), últimos meses, evolução mensal, mais antigos | igual, número por número |

## Diferenças de definição que já eram esperadas

1. Reaberturas no Panorama. O novo conta as saídas de reabertura dentro do período (set/26: 9; todo o período: 330). A
   Visão Geral antiga contava os serviços do período com mais de uma ida à rua em qualquer data (set/26: 10 serviços e
   11 eventos; todo o período: 287 serviços e 330 eventos, então o total de eventos bate). O Mensal do novo manteve a
   conta antiga (10 e 11).
2. Abertos por região. O antigo mostrava os abertos entre as saídas do período. O Panorama do novo mostra a fila de
   hoje ("Em aberto hoje"). O Mensal manteve a conta antiga.
3. % no prazo geral da Tendência: 65,6% no antigo e 64,7% no novo. O antigo descartava o mês em curso quando ele tinha
   menos de 40% do anterior (15.992 = 16.223 − 231 executados de outubro). O novo mostra o mês em curso marcado como
   parcial (ver `docs/PLANO_V2.md`, problemas do antigo, item 4).
4. Faixas no Prazo. O novo usa faixas ligadas ao prazo (até 3, 4 a 5, 6 a 15, 16 a 30, mais de 30 dias), e o
   histograma dia a dia bate com o antigo. O Mensal usa as faixas antigas (até 3, 4 a 7, 8 a 15, mais de 15), que
   bateram.
5. Mediana. O antigo pegava `sorted[floor(n/2)]`, que erra em lista de tamanho par. O novo calcula a mediana certa.
   Nos recortes conferidos o valor foi o mesmo (7, 6 e 3 dias).

## Corrigido durante a conferência

- No Panorama, a variação do "No prazo" saía em % relativo ("▼ 19,6% vs. ago/26"). Passou a sair em pontos percentuais
  ("▼ 7,5 p.p."), como no Prazo, na Evolução e no relatório antigo ("vs 38,2% em ago/26").

## Fora da conferência

- Mapa: o antigo punha um pino por saída e o novo põe um por serviço (ver `docs/PLANO_V2.md`, problemas do antigo, item 2). O total de abertos
  (1.080) bateu com o Panorama.

## Com o dado real do Supabase (carga 13, 14/10/2026)

O site lendo o Supabase (`VITE_FONTE=supabase`) foi comparado com um cálculo feito à parte em Python sobre a
`vw_servicos` pública, baixada do mesmo Supabase (hoje = 14/10):

| O quê | Site | Python |
|---|---|---|
| Serviços / saídas | 16.973 / 17.303 | 16.973 / 17.303 |
| Fila de hoje / em atraso | 920 / 920 | 920 / 920 |
| Fila por região | Norte 255 · Oceânica 241 · Praias 186 · Pendotiba 143 · Leste 95 | igual |
| Últimos 30 dias (saída) | 710 saídas · no prazo 81 (11,4%; 399 em aberto vencidos) · 12,1 d | igual |
| Setembro/26 (saída) | 157 de 1.191 (13,2%; 561 vencidos) · 12,7 d | igual |
| Vereadores | 1.044 pedidos · 73 em aberto | igual |
| Selo de atualização | "Dados de 14/10, 16:56" | sincronização 13 terminou às 19:56 UTC |

Em relação ao CSV de 09/10, eram as mesmas 17.303 saídas (a última, de 05/10, nos dois), com 160 retornos a mais (169
saídas mudaram). Por isso a fila caiu de 1.080 para 920. Sem login, o `servicos_detalhe` respondeu 401. A parte com
login e os Relatórios ficaram fora dessa conferência, porque pediam uma conta de acesso; a equipe usa os dois com o
dado real desde então.

## Mudanças de regra depois da conferência

6. No prazo contado pela saída (14/10/2026). Os serviços ainda em aberto que já passaram dos 5 dias passaram a contar
   como fora do prazo; antes, como no site antigo, só entravam os executados. Os meses antigos quase não mudaram
   (abr/26: de 74,8% para 74,7%), mas os recentes mudaram muito (set/26: de 30,7% para 13,2%), porque é neles que há
   mais coisa em aberto. O tempo médio desses meses aparece como provisório. O Mensal segue a regra antiga.
7. Risco elétrico pela marca do serviço (30/11/2026). Antes contava a categoria revisada "Fiação e risco elétrico",
   que virou só "Fiação elétrica". Agora conta a marca `risco_eletrico`, que o tratamento põe quando a descrição
   fala de perigo para pessoas (choque, poste energizado, fio exposto ou caído, faísca), em qualquer categoria. Os números de risco elétrico de antes e depois dessa data não são comparáveis.
8. Mapa restrito (11/11/2026). O ponto no mapa passou a ser restrito, e o Mapa ficou só para a equipe (ver
   `docs/SEGURANCA.md`). Os números não mudaram.
