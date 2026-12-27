import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

export default function App() {
  return (
    <Canvas camera={{ position: [3, 3, 3] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} />
      <mesh>
        <cylinderGeometry args={[1, 0.3, 0.8, 32]} />
        <meshStandardMaterial color="royalblue" />
      </mesh>
      <OrbitControls />
    </Canvas>
  )
}
