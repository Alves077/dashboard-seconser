// Rótulo da comparação com o período anterior ("vs. set/26").
import type { Intervalo } from './filtros'
import { chaveMes, fimDoMes, inicioDoMes, rotuloMes } from '@/lib/datas'

/** "ago/26" quando o período anterior é um mês inteiro; senão "período anterior" */
export function rotuloComparacao(a: Intervalo | null): string | null {
  if (!a || a.de === null || a.ate === null) return null
  const mesInteiro = a.de === inicioDoMes(a.de) && a.ate === fimDoMes(a.de)
  return mesInteiro ? rotuloMes(chaveMes(a.de)) : 'período anterior'
}
