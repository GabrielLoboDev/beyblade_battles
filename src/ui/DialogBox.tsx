type Props = { text: string; onConfirm: () => void }

export function DialogBox({ text, onConfirm }: Props) {
  return (
    <div style={{ position: 'fixed', left: 24, right: 24, bottom: 24, padding: 16,
                  background: '#000d31', border: '2px solid white', borderRadius: 8 }}>
      <p>{text}</p>
      <button onClick={onConfirm}>Batalhar!</button>
    </div>
  )
}