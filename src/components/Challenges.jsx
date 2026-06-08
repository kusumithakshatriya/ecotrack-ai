function Challenges() {
  const challenges = [
    {
      title: "🚴 Green Commute",
      description: "Cycle or walk 10 km this week"
    },
    {
      title: "💡 Energy Saver",
      description: "Reduce electricity usage by 20 units"
    },
    {
      title: "🌱 Plant-Based Week",
      description: "Eat 3 plant-based meals"
    },
    {
      title: "🚶 Walk More",
      description: "Replace one car trip with walking"
    }
  ];

  return (
    <div className="card">
      <h2>Weekly Eco Challenges</h2>

      <div className="challenge-grid">
        {challenges.map((challenge, index) => (
          <div className="challenge-card" key={index}>
            <h3>{challenge.title}</h3>
            <p>{challenge.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Challenges;