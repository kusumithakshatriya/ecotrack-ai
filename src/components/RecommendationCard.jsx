function RecommendationCard({ suggestions }) {
  return (
    <div className="card">
      <h2>AI Recommendations</h2>

      <ul>
        {suggestions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default RecommendationCard;