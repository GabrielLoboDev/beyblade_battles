import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import { Arena } from '../components/Arena'
import { Bey } from '../components/Bey'
import { Blader } from '../components/Blader'

const keyMap = [
  { name: 'forward', keys: ['KeyW'] },
  { name: 'back', keys: ['KeyS'] },
  { name: 'left', keys: ['KeyA'] },
  { name: 'right', keys: ['KeyD'] },
]

type Props = { color: string; onEnd: () => void }

export function Battle({ color, onEnd }: Props) {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <KeyboardControls map={keyMap}>
        <Canvas camera={{ position: [13, 52, 89], fov: 28 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} />
          <Arena />
          <Blader color={color} z={36} />
          <Blader color="#c0392b" z={-36} />
          <Bey color={color} onRingOut={onEnd} />
        </Canvas>
      </KeyboardControls>
    </div>
  )
}