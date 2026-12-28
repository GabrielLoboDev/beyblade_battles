export const ARENA_RADIUS = 30
export const FLAT_RADIUS = 22
export const CURVE = 0.05

// altura do piso a uma distância r do centro
export const floorHeight = (r: number) => CURVE * Math.max(0, r - FLAT_RADIUS) ** 2

// inclinação do piso nesse ponto
export const floorSlope = (r: number) => 2 * CURVE * Math.max(0, r - FLAT_RADIUS)