import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header count={count} setCount={setCount} />

      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount(c => c + 1)}>
          count is {count}
        </button>
      </div>

      <BasketballCounter />
    </div>
  )
}

export default App

function Header({ count, setCount }) {
  return (
    <div>
      <h1>Header</h1>
      <p>Current Count: {count}</p>
      <button onClick={() => setCount(c => c - 1)}>Reduce Count</button>
      <button onClick={() => setCount(c => c * 2)}>Double Count</button>
    </div>
  )
}

function BasketballCounter() {
  const [teamAScore, setTeamAScore] = useState(0)
  const [teamBScore, setTeamBScore] = useState(0)

  function addPoints(team, points) {
    if (team === 'A') {
      setTeamAScore(s => s + points)
    } else {
      setTeamBScore(s => s + points)
    }
  }

  return (
    <div className="container">
      <h2>Basketball Game Counter</h2>

      <h3>Team A: {teamAScore}</h3>
      <h3>Team B: {teamBScore}</h3>

      <div>
        <p>Team A</p>
        <button onClick={() => addPoints('A', 1)}>+1</button>
        <button onClick={() => addPoints('A', 2)}>+2</button>
        <button onClick={() => addPoints('A', 3)}>+3</button>
      </div>

      <div>
        <p>Team B</p>
        <button onClick={() => addPoints('B', 1)}>+1</button>
        <button onClick={() => addPoints('B', 2)}>+2</button>
        <button onClick={() => addPoints('B', 3)}>+3</button>
      </div>
    </div>
  )
}