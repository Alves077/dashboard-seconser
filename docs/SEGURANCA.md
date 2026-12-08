# Segurança

Auditoria feita em 14/10/2026, com o projeto Supabase `dip-iluminacao` já com a carga real (carga 13) e o painel novo
lendo dele. Os testes de fora usaram só a chave pública, a mesma que qualquer visitante recebe junto com o site. A
inspeção do banco usou só consultas de leitura. O que mudou depois está na última seção.

## Resultado

| Verificação | Resultado |
|---|---|
| Ler o restrito sem login (`servicos_detalhe`, `servico_fotos`) | barrado (401) |
| Ler o restrito dentro de uma consulta pública (`servicos?select=…,servicos_detalhe(…)`) | barrado (401) |
| Ler o esquema `privado` (lista de acessos, erros da carga) | barrado: o esquema não fica exposto |
| Inserir, alterar ou apagar em qualquer tabela | barrado (401): visitante e usuário logado só podem ler |
| Chamar as funções da carga (`iniciar_carga`, `aplicar_carga`, `falhar_carga`) | barrado: só `sincronizador` e `service_role` |
| SQL injection pelos filtros (aspas, `;drop table`, subconsulta no `or=`, SQL no `select=`) | sem efeito: vira texto, erro de tipo ou é recusado na entrada |
| Funções que montam SQL a partir de texto (`EXECUTE`) | nenhuma; todas com `search_path` vazio |
| View pública `vw_servicos` | `security_invoker` (segue as regras das tabelas) e só colunas públicas |
| Quem vê o restrito | `privado.tem_acesso()`: usuário logado, na lista de acesso, ativo e dentro da validade |
| Criar conta pelo site | desligado (`disable_signup`); só e-mail e senha; sem login anônimo |
| GraphQL e Storage | GraphQL desligado; nenhum bucket |
| Segredos no site publicado (`dist`) e no repositório | nenhum. Só a chave *publishable*, que é feita para ser pública. Nenhum `.env`, CSV ou planilha no git |
| XSS (HTML montado com dado) | só no mapa (dicas e lista do ponto), com categoria e bairro escapados; o resto é número |
| Sair da conta | corrigido na auditoria: o restrito (detalhes e fotos) sai da memória na hora, também quando a saída é em outra aba ou a sessão expira |
| Servidor de desenvolvimento | só escuta no próprio computador; `dados-locais` não sai da pasta (`../`, `%2e`, `%5C`, `%00` testados); `@fs` e `.env*` bloqueados (403); não vai para o site publicado |

## O que fica guardado no navegador

Nada da parte restrita. O site guarda:

- no `localStorage`: o tema, a escolha do mapa detalhado e as observações digitadas nos relatórios;
- no IndexedDB: uma cópia da parte pública, a mesma que qualquer visitante baixa, para o site abrir rápido. Só existe
  uma cópia: gravar a nova apaga a anterior;
- no `sessionStorage`, por pouco tempo: o retorno do link de "esqueci a senha" e uma marca que evita recarregar a
  página em laço depois de um erro.

## Telas restritas

Testado sem login, no build de produção e no de desenvolvimento:

| Rota aberta direto | O que aparece | Pedidos ao restrito |
|---|---|---|
| `#/mapa`, `#/servicos` e `#/relatorios` | "Parte restrita" com o botão Entrar. No menu do computador elas aparecem com cadeado; na barra de baixo do celular, não aparecem | nenhum |
| `#/?servico=…` (ficha) | a parte pública da ficha; no lugar de descrição, endereço e fotos, "Restrito · Entrar para ver"; sem mini-mapa | nenhum |
| rota que não existe | "Em construção" | nenhum |

A trava das telas é só para a pessoa não cair numa página vazia. Quem protege os dados é o banco: mesmo forçando a
tela, sem login o Supabase não entrega o restrito.

Visto de passagem: no servidor de desenvolvimento, a primeira abertura da ficha às vezes recarrega a página uma vez (o
Vite prepara o Leaflet na hora). No build de produção isso não acontece.

## Chaves e segredos

- O site publicado tem só a chave *publishable*. Nenhuma `sb_secret_`, `service_role`, senha ou token. O `.env.local`
  está no `.gitignore`.
- Na auditoria, o histórico do git do dashboard (90 commits, todos os ramos) e o do projeto de dados (público, só o
  commit inicial) não tinham nenhum segredo nem arquivo de dado (CSV, planilha, `.env`).
- O site antigo tinha no código o endereço do Apps Script, com um token. A implantação foi arquivada em 01/11/2026 e o
  endereço não responde mais.

## Limites e cuidados

1. Proteção contra senha vazada (aviso do Supabase, que confere a senha na base do HaveIBeenPwned): só existe no plano
   Pro, e o projeto usa o gratuito. O aviso do `get_advisors` continua e é esperado. No lugar dela, a senha exige no
   mínimo 10 caracteres, com letra minúscula, letra maiúscula e número (Authentication → Providers → Email; conferido
   em 08/12/2026).
2. URLs de redirecionamento do login (Authentication → URL Configuration): é delas que sai o destino do link de
   "nova senha". Devem ter só o endereço do site publicado e `http://localhost:5173`.
3. Cabeçalhos de segurança: o GitHub Pages não deixa configurar CSP nem bloquear o site dentro de iframe. O site não
   tem CSP por `<meta>`; se um dia tiver, precisa liberar o script do tema, o OpenStreetMap e o Supabase.
4. A auditoria (o `get_advisors` de segurança do Supabase e os testes de fora) é a forma de conferir uma mudança de
   esquema ou de regra de acesso.

## Mudanças depois da auditoria

**11/11/2026: o ponto no mapa ficou restrito.** Em pedido de cidadão, o pino cai na porta de quem pediu, então passou
a seguir a mesma regra da descrição e do endereço.

- `lat` e `lng` saíram da `vw_servicos` e foram para o `servicos_detalhe`. Por alguns dias a view manteve as duas
  colunas vazias, para o site anterior não quebrar; depois a limpeza tirou as colunas
  (`nuvem/migracoes/2026-11-11b_pinos_limpa_view.sql`, no projeto de dados).
- Conferido no mesmo dia com a chave pública: pedir `lat` à `vw_servicos` dá erro de coluna inexistente, e o
  `servicos_detalhe` nega a leitura.
- No site, o Mapa virou página da equipe, como Serviços e Relatórios. A ficha só mostra o mini-mapa para quem tem
  acesso, e o botão "Ver no mapa" do perfil de vereador some para quem não tem.
- A cópia no navegador passou a ser uma só, para apagar as antigas, que ainda tinham o pino.

Arredondar as coordenadas na parte pública foi considerado e descartado.

## Auditoria de 08/12/2026

Refeita depois do pino restrito (11/11) e da marca `risco_eletrico` (30/11), com o mesmo método da de 14/10.

- `get_advisors` de segurança: os mesmos avisos de antes. As tabelas `privado.acessos` e `privado.sincronizacao_erros`
  têm RLS sem regra nenhuma, o que é de propósito (ninguém de fora lê nem grava), e a proteção contra senha vazada
  continua indisponível no plano gratuito (item 1 de "Limites e cuidados").
- Permissões no banco: as tabelas públicas (`servicos`, `servico_saidas`, `bairros`, `categorias_revisadas`,
  `vereadores`, `sincronizacoes`) só têm leitura para `anon` e `authenticated`, sem gravação. `servicos_detalhe` e
  `servico_fotos` só são lidas com login e com `privado.tem_acesso()`. `carga_linhas` só aceita inserção do
  sincronizador. A `vw_servicos` continua com `security_invoker`. As quatro funções de carga não podem ser chamadas
  por `anon` nem `authenticated`, e o esquema `privado` não é visível sem login.
- Colunas públicas: `local` e `tipo_local` só trazem espaços públicos (praças, praias, escadarias, parques, mirantes),
  e `logradouro_norm` é a rua sem número. Nenhuma tem endereço de casa, descrição ou coordenada.
- Testes de fora, com a chave pública do site: `servicos_detalhe`, `servico_fotos` e `carga_linhas` negam a leitura
  (401); inserir, alterar e apagar em tabela pública dá 401; a função `iniciar_carga` dá 401; criar conta dá
  `signup_disabled`; o GraphQL está desligado e o Storage não tem nenhum bucket.
- No navegador de quem entrou: o `localStorage` guarda só a sessão do Supabase, e a cópia no IndexedDB tem só as
  colunas públicas, sem endereço, descrição, coordenada ou foto de serviço.
- Repositório: nenhum `.env` nem chave secreta no código nem no histórico do git.
- Dependências: o `npm audit` apontou dois alertas do React Router 8.4 (negação de serviço na renderização no servidor
  e um desserializador de dados de rota). Nenhum dos dois atinge este site, que roda só no navegador e não usa essas
  partes, mas a atualização para a 8.5.3 resolveu os dois. Tipos, 57 testes e build passaram depois dela.
