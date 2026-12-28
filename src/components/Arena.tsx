import { DoubleSide, Vector2 } from 'three'
import { ARENA_RADIUS, floorHeight } from '../game/arena'

const profile = Array.from({ length: 41 }, (_, i) => {
  const r = (i / 40) * ARENA_RADIUS
  return new Vector2(r, floorHeight(r))
})

export function Arena() {
  return (
    <mesh>
      <latheGeometry args={[profile, 64]} />
      <meshStandardMaterial color="#9aa3ad" side={DoubleSide} />
    </mesh>
  )
}