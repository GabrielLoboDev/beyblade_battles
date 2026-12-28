import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { Group, Vector3 } from 'three'
import { ARENA_RADIUS, floorHeight, floorSlope } from '../game/arena'

const ACCEL = 55
const DRAG = 0.8
const GRAVITY = 30
const START: [number, number, number] = [0, 0, 12]

type Props = { color: string; onRingOut: () => void }

export function Bey({ color, onRingOut }: Props) {
  const body = useRef<Group>(null!)
  const spinner = useRef<Group>(null!)
  const velocity = useRef(new Vector3())
  const out = useRef(false)
  const [, getKeys] = useKeyboardControls()

  useFrame((_, delta) => {
    if (out.current) return
    const dt = Math.min(delta, 0.05)
    const keys = getKeys()
    const pos = body.current.position
    const v = velocity.current

    const input = new Vector3(
      Number(keys.right) - Number(keys.left),
      0,
      Number(keys.back) - Number(keys.forward),
    ).normalize()
    v.addScaledVector(input, ACCEL * dt)

    // a borda inclinada puxa o bey de volta ao centro
    const r = Math.hypot(pos.x, pos.z)
    if (r > 0) {
      const pull = (floorSlope(r) * GRAVITY * dt) / r
      v.x -= pos.x * pull
      v.z -= pos.z * pull
    }

    v.multiplyScalar(Math.exp(-DRAG * dt))
    pos.addScaledVector(v, dt)

    const newR = Math.hypot(pos.x, pos.z)
    pos.y = floorHeight(newR)
    spinner.current.rotation.y += 25 * dt

    

    if (newR > ARENA_RADIUS) {
      out.current = true
      onRingOut()
    }
  })

  return (
    <group ref={body} position={START}>
      <group ref={spinner}>
        {/* ponta */}
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[1.2, 0.15, 1.2, 32]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        {/* track */}
        <mesh position={[0, 1.6, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.8, 32]} />
          <meshStandardMaterial color="#666" />
        </mesh>
        {/* roda de metal */}
        <mesh position={[0, 2.5, 0]}>
          <cylinderGeometry args={[2.5, 2.2, 1, 8]} />
          <meshStandardMaterial color="#c0c4cc" metalness={0.6} roughness={0.3} />
        </mesh>
        {/* topo com a cor do jogador */}
        <mesh position={[0, 3.25, 0]}>
          <cylinderGeometry args={[1.4, 1.4, 0.5, 6]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </group>
  )
}