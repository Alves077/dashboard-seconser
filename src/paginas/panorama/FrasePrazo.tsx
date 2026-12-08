// As partes dos que saíram no período, usadas no cartão "No prazo" do Panorama (revisto em 17/10/2026).
// Regra: as partes SOMAM o total (no prazo + fora do prazo + ainda dentro do prazo). Antes, o cartão dizia
// "64 de 559 (11,4%)", e o 559 não aparecia em lugar nenhum.
import type { Indicadores } from '@/calculos/panorama'

/** As partes dos que saíram no período (somam `saidas`) */
export function partesDoPrazo(i: Indicadores) {
  const foraExecutados = i.executadas - i.noPrazo
  return {
    noPrazo: i.noPrazo,
    fora: foraExecutados + i.vencidas,
    foraExecutados,
    foraAbertos: i.vencidas,
    aindaNoPrazo: i.abertas - i.vencidas,
  }
}
