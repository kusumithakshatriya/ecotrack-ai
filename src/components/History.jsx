function History() {
  const history =
    JSON.parse(localStorage.getItem("carbonHistory")) || [];

  return (
    <div className="card">
      <h2>Calculation History</h2>

      {history.length === 0 ? (
        <p>No calculations yet.</p>
      ) : (
        history
          .slice()
          .reverse()
          .map((item, index) => (
            <div key={index} className="history-item">
              <h4>{item.total} kg CO₂</h4>

              <p>Carbon Score: {item.score}</p>

              <small>{item.date}</small>

              <hr />
            </div>
          ))
      )}
    </div>
  );
}

export default History;