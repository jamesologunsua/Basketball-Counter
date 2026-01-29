function BasketballCounter() {
  const [teamAScore, setTeamAScore] = useState(0)
  const [teamBScore, setTeamBScore] = useState(0)

  function addPoints(team, points) {
    if(team === 'A') {
      setTeamAScore(s => s + points)
    } else {
      setTeamBScore(s => s + points)
    }
  }

  return(
    <div className="container">
      <h2 className="header">Basketball Game Counter</h2>

      <div className="score-container">
        <h3><span className='scoreText'>Team A score:</span> {teamAScore}</h3>
        <h3><span className='scoreText'>Team B score:</span> {teamBScore}</h3>
      </div>

      <div className="point-container">
        <div>
          <p>Team A Button</p>
          <button onClick={() => addPoints('A', 1)}>+1 point(free throw)</button>
          <button onClick={() => addPoints('A', 2)}>+2 point</button>
          <button onClick={() => addPoints('A', 3)}>3 point</button>
        </div>
        <div>
          <p>Team B Button</p>
          <button onClick={() => addPoints('B', 1)}>+1 point(free throw)</button>
          <button onClick={() => addPoints('B', 2)}>+2 point</button>
          <button onClick={() => addPoints('B', 3)}>3 point</button>
        </div>
      </div>
    </div>
  )
}