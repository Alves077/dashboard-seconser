# Publicação

Endereço: `https://alves077.github.io/dashboard-seconser/` (GitHub Pages).

## Como funciona hoje

O site é publicado pelo workflow `.github/workflows/publicar.yml` a cada push no ramo `main`. Também dá para rodar à
mão em Actions → Publicar site → Run workflow. A publicação segue esta ordem:

1. `npm ci`
2. `npm test`: se algum teste falhar, a publicação para e o site no ar continua como estava.
3. `npx tsc -b` e `vite build`.
4. Montagem da pasta publicada, com o painel e as páginas que redirecionam os endereços antigos.
5. Envio ao GitHub Pages (`upload-pages-artifact` e `deploy-pages`).

O workflow está na etapa `final` (linha `ETAPA:`). Nela vai ao ar só o painel novo, e os endereços do site antigo
mandam para a página equivalente:

| Endereço antigo | Vai para |
|---|---|
| `pages/mapa.html` e `legado/pages/mapa.html` | `#/mapa` |
| `pages/qualidade.html` e `legado/pages/qualidade.html` | `#/prazo` |
| `pages/tendencia.html` e `legado/pages/tendencia.html` | `#/evolucao` |
| `relatorio.html` e `legado/relatorio.html` | `#/relatorios` |
| `teste/` e `legado/` | Panorama |

As etapas `teste` e `troca` continuam no workflow, mas não são mais usadas. Se um dia precisarem voltar, o código do
site antigo é buscado na marca `site-antigo` do git.

Quando uma publicação falha por um problema do próprio GitHub (aconteceu em 05/11/2026, com "Timeout reached" no
`deploy-pages`), basta usar "Re-run failed jobs".

### Configuração que já está feita

- GitHub, em Settings → Pages: Source = GitHub Actions.
- GitHub, em Settings → Environments → github-pages: o ramo `main` pode publicar.
- Supabase, em Authentication → URL Configuration: Site URL e Redirect URLs apontando para o endereço do site. O link
  de "esqueci a senha" volta para ele.

## Testes no celular

O computador não mostra tudo o que acontece num celular (zoom nos campos, hover preso, toque longo, compartilhar). Testes
feitos em aparelho de verdade:

| Data | Aparelho | Teste | Resultado |
|---|---|---|---|
| 17/10 | Samsung A25 | site inteiro na fase de teste (`/teste/`) | ok; a chave tripla do Panorama virou 3 colunas iguais |
| 17/10 | Samsung A25 | zoom nos campos, hover preso e toque longo | sem problema |
| 17/10 | Samsung A25 | "Esqueci a senha": pedir o link, abrir pelo e-mail e criar a senha nova | ok, depois da correção do retorno do link |
| 17/10 | Samsung A25 | relatório em PDF | o botão abria o "salvar" do Android e o compartilhar mandava só o link; o "Compartilhar PDF" ficou pronto na mesma noite |
| 20/10 | Samsung A25 | "Compartilhar PDF" com dado real | ok; a página 1 saía meio vazia e a quebra de página foi refeita no mesmo dia |

Quem recebe o PDF abre normalmente, sem login: é o arquivo, não um link para o site. Desde 20/10 a equipe usa o painel
no dia a dia. Ainda sem teste num iPhone.

Para repetir depois de mudança na interface (Android e iPhone, no 4G e no Wi-Fi):

- entrar com a conta, abrir uma ficha com fotos, abrir Relatórios → Lista de campo e compartilhar;
- tocar nas linhas (o fundo escurece), arrastar a ficha para fechar, abrir a gaveta de filtros;
- tocar no campo de busca e no de senha sem a página dar zoom;
- a barra de baixo não ficar atrás da barra do sistema, e nada ficar "preso" em hover depois do toque;
- "Compartilhar PDF" pelo WhatsApp e abrir o arquivo do outro lado, sem login;
- no computador, "Baixar PDF" de cada aba, conferindo os números com a tela.

## Como foi a troca do site antigo (outubro e novembro de 2026)

Decidido em 17/10/2026: testar o painel novo numa subpasta do mesmo endereço, deixar o antigo por algumas
semanas em `/legado/` com um aviso e depois tirá-lo do ar.

| Data | Etapa | O que estava no ar |
|---|---|---|
| 17/10 | `teste` | site antigo na raiz e painel novo em `/teste/`, fora dos buscadores |
| 20/10 | `troca` | painel novo na raiz e site antigo em `/legado/`, com o aviso de que sairia do ar em 03/11 |
| 01/11 | `final` | só o painel novo (o previsto era 03/11) |

Durante o teste:

- No Samsung A25 o site funcionou bem. Faltava compartilhar o relatório como arquivo PDF: o botão abria o "salvar" do
  Android e o compartilhar mandava só o link. O "Compartilhar PDF" ficou pronto na mesma noite.
- O link de "esqueci a senha" caía em "Em construção", porque o retorno do Supabase (`#access_token=…`) se confundia
  com as rotas `#/…`, e não havia tela para criar a senha nova. O `index.html` passou a guardar esse retorno antes do
  app abrir, e o `sessao.tsx` abre a tela "Criar nova senha" (`DialogoNovaSenha.tsx`). Testado de verdade em 17/10:
  funcionou.

Na troca, a ordem importava: a marca `site-antigo` precisava existir antes do push, porque o workflow busca o código
antigo nela.

Na etapa final, em 01/11:

- A implantação do Apps Script do site antigo foi arquivada. O endereço dela, que tinha um token e estava
  no código público, não responde mais. A planilha já era fechada, sem link.
- O passo Power Query → Google Sheets já tinha saído da rotina diária havia tempo.
- O ramo `main` passou a ser o do site (antes era o `v2`, que foi apagado). O histórico é o mesmo, sem merge.
- A proteção contra senha vazada do Supabase não entrou porque só existe no plano Pro, e o projeto usa o gratuito. Ver
  `docs/SEGURANCA.md`.
