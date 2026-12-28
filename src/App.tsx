import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { DialogBox } from './ui/DialogBox'
import { useState } from 'react'
import type { Player, Screen } from './game/types'
import { Battle } from './scenes/Battle'

export default function App() {
  const [talking, setTalking] = useState(false);
  const [screen, setScreen] = useState<Screen>('criacao')
  const [player, setPlayer] = useState<Player>({ name: '', color: '#4169e1' })

  return (
    <main style={{ color: 'white', padding: 24 }}>
      {screen === 'criacao' && (
        <>
          <input
            placeholder="Nome"
            value={player.name}
            onChange={(e) => setPlayer({ ...player, name: e.target.value })}
          />
          <input
            type="color"
            value={player.color}
            onChange={(e) => setPlayer({ ...player, color: e.target.value })}
          />
          <button disabled={!player.name.trim()} onClick={() => setScreen('mapa')}>
            Começar
          </button>
        </>
      )}
      {screen === 'mapa' && (
        <>
          <button onClick={() => setTalking(true)}>Falar com o rival</button>
          {talking && (
            <DialogBox
              text={`${player.name}, vamos batalhar!`}
              onConfirm={() => {
                setTalking(false)
                setScreen('batalha')
              }}
            />
          )}
        </>
      )}
      {screen === 'batalha' && (
        <Battle color={player.color} onEnd={() => setScreen('mapa')} />
      )}
    </main>
  )
}
