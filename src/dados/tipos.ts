import type { Dia } from '@/lib/datas'

export type Tipo = 'post' | 'event'

/** Situação de UMA saída para a rua */
export type Situacao = 'ok' | 'andamento' | 'atraso'

/**
 * Uma saída para a rua (uma linha da planilha). Um serviço pode ter várias (reaberturas).
 * Situação, prazo e dias não são guardados: dependem de "hoje" e saem de `regras.ts`.
 */
export interface Saida {
  servico: Servico
  dataSaida: Dia
  dataRetorno: Dia | null
  reaberto: boolean
  /** 1 = primeira saída do serviço, 2 = primeira reabertura… */
  ordem: number
}

/** Um serviço (demanda do Colab que está na planilha). Chave: `${idColab}-${type}`. */
export interface Servico {
  chave: string
  idColab: number
  type: Tipo
  /** categoria escolhida na abertura do Colab */
  categoriaColab: string | null
  /** categoria revisada no tratamento (11 categorias) */
  categoria: string | null
  bairro: string
  regiao: string
  /** pino corrigido quando existe */
  lat: number | null
  lng: number | null
  origem: string
  origemDetalhe: string | null
  vereadorId: number | null
  vereador: string | null
  led: boolean
  /** risco elétrico: perigo atual a pessoas descrito (choque, poste energizado, fio exposto/caído, faísca).
   *  Marca do tratamento, em qualquer categoria — não é a categoria "Fiação elétrica" (30/11/2026) */
  riscoEletrico: boolean
  /** rua padronizada no tratamento, sem número (logradouro_norm); agrupar SEMPRE com o bairro ("Rua A" existe em 11) */
  rua: string | null
  /** espaço público onde fica o ponto (praça, praia/orla, escadaria…) — só quando o serviço é DENTRO do lugar */
  tipoLocal: string | null
  /** nome do espaço público (pode faltar: "praça" sem nome no cadastro) */
  local: string | null
  /** em ordem de data de saída */
  saidas: Saida[]
}

export interface Vereador {
  id: number
  nome: string
  fotoUrl: string | null
}

export interface CategoriaRevisada {
  id: number
  nome: string
  descricao: string
}

export interface Bairro {
  id: number
  nome: string
  regiao: string
}

/** Tudo o que é público e carrega uma vez só; os filtros rodam em cima disto, no navegador. */
export interface Base {
  servicos: Servico[]
  saidas: Saida[]
  porChave: Map<string, Servico>
  vereadores: Vereador[]
  categorias: CategoriaRevisada[]
  bairros: Bairro[]
  /** fim da última carga (Supabase) ou data do arquivo (CSV local) */
  atualizadoEm: Date | null
  /** saídas/retornos com data no futuro (erro de digitação) que ficaram de fora — "123456 (saída 2062-10-12)" */
  datasImpossiveis: string[]
  /** a leitura da carga nova falhou e o site mostra a cópia guardada no navegador (de `atualizadoEm`) */
  copiaAnterior?: boolean
}

/** Parte restrita (logado com acesso) */
export interface Detalhe {
  descricao: string | null
  endereco: string | null
  local: string | null
  mudouLogradouro: boolean
  /** pino exato: restrito desde 11/11/2026 (aponta a casa de quem pediu); entra no Servico por comPinos (montar.ts) */
  lat: number | null
  lng: number | null
}

export interface Foto {
  url: string
  atualizadoEm: string | null
}

/** Linha da vw_servicos (pública) como chega do CSV ou do Supabase */
export interface LinhaVw {
  id_colab: number | string
  type: string
  categoria: string | null
  categoria_revisada: string | null
  bairro: string | null
  regiao: string | null
  data_saida: string
  data_retorno: string | null
  reaberto: boolean | number | string | null
  resolvido_por_led: boolean | number | string | null
  /** só no retrato CSV local; no Supabase o pino vem do restrito (servicos_detalhe) */
  lat?: number | string | null
  lng?: number | string | null
  origem: string | null
  origem_detalhe: string | null
  vereador_id: number | string | null
  vereador: string | null
  /** colunas de 14/10 (não existem no retrato CSV de 09/10) */
  tipo_local?: string | null
  local?: string | null
  logradouro_norm?: string | null
  /** coluna de 30/11/2026 (não existe nos retratos CSV antigos) */
  risco_eletrico?: boolean | number | string | null
}
