import { ARENA_RADIUS, floorHeight } from '../game/arena'

const BASE = floorHeight(ARENA_RADIUS) // altura da borda

export function Blader({ color, z }: { color: string; z: number }) {
  return (
    <group position={[0, 0, z]}>
      {/* plataforma */}
      <mesh position={[0, BASE / 2, 0]}>
        <boxGeometry args={[10, BASE, 8]} />
        <meshStandardMaterial color="#4a4f57" />
      </mesh>
      {/* corpo */}
      <mesh position={[0, BASE + 3.95, 0]}>
        <capsuleGeometry args={[2.2, 3.5, 8, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* cabeça */}
      <mesh position={[0, BASE + 9.6, 0]}>
        <sphereGeometry args={[2, 24, 24]} />
        <meshStandardMaterial color="#f1c27d" />
      </mesh>
    </group>
  )
}