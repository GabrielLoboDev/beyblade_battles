import { ARENA_RADIUS } from './arena'

export type BeyState = {
  spin: number      // 0 a 100
  distance: number  // distância do centro da arena
}

export type Result = 'jogador' | 'rival' | 'empate' | null

const lost = (bey: BeyState) => bey.spin <= 0 || bey.distance > ARENA_RADIUS

export function checkResult(player: BeyState, rival: BeyState): Result {
  if (lost(player) && lost(rival)) return 'empate'
  if (lost(player)) return 'rival'
  if (lost(rival)) return 'jogador'
  return null // a batalha continua
}