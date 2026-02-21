import { useState } from 'react'
import './App.css'

let idCounter = 0

function App() {
  const [onigiriList, setOnigiriList] = useState([])

  const spawnOnigiri = () => {
    const id = ++idCounter
    const angle = Math.random() * 360
    const distance = 200 + Math.random() * 300
    const dx = Math.cos((angle * Math.PI) / 180) * distance
    const dy = Math.sin((angle * Math.PI) / 180) * distance
    const size = 40 + Math.random() * 60
    const duration = 800 + Math.random() * 600

    const onigiri = { id, dx, dy, size, duration }
    setOnigiriList((prev) => [...prev, onigiri])

    setTimeout(() => {
      setOnigiriList((prev) => prev.filter((o) => o.id !== id))
    }, duration + 200)
  }

  return (
    <div className="container">
      <div className="stage">
        {onigiriList.map((o) => (
          <span
            key={o.id}
            className="onigiri"
            style={{
              fontSize: `${o.size}px`,
              '--dx': `${o.dx}px`,
              '--dy': `${o.dy}px`,
              '--dur': `${o.duration}ms`,
            }}
          >
            🍙
          </span>
        ))}
        <button className="btn" onClick={spawnOnigiri}>
          🍙 おにぎり！
        </button>
      </div>
    </div>
  )
}

export default App
