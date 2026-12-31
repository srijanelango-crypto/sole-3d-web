import "./RecommendationShowroom.css";

export default function RecommendationShowroom({
  recommendations = [],
  selectedIndex = 0,
  onSelect
}) {
  if (!recommendations.length) {
    return (
      <section className="recommendation-showroom">
        <h2>YOUR AI SHOE SHOWROOM</h2>
        <p>
          Choose your preferences to discover your perfect shoes.
        </p>
      </section>
    );
  }

  const activeIndex =
    selectedIndex >= 0 && selectedIndex < recommendations.length
      ? selectedIndex
      : 0;

  const shoe = recommendations[activeIndex];

  const score = Number(shoe.similarity_score || 0);

  const explanation = [
    shoe.category && `matches your ${shoe.category} preference`,
    shoe.colour && `comes in your preferred ${shoe.colour} colour`,
    shoe.usage && `is suitable for ${shoe.usage}`,
    shoe.material && `features ${shoe.material} material`,
    shoe.style && `fits your ${shoe.style} style`
  ].filter(Boolean);

  return (
    <section className="recommendation-showroom">

      <h2>YOUR AI RECOMMENDATIONS</h2>
      <p>Discover shoes selected by SOLE AI.</p>

      <div className="recommendation-details">

        <span className="ai-label">SOLE AI SELECTED</span>

        <h2>{shoe.name || "Nike Shoe"}</h2>

        <h3>
          ₹{Number(shoe.price || 0).toLocaleString("en-IN")}
        </h3>

        <div className="product-information">

          <p>
            <strong>Category:</strong>{" "}
            {shoe.category || "Not specified"}
          </p>

          <p>
            <strong>Colour:</strong>{" "}
            {shoe.colour || "Not specified"}
          </p>

          <p>
            <strong>Usage:</strong>{" "}
            {shoe.usage || "Not specified"}
          </p>

          <p>
            <strong>Material:</strong>{" "}
            {shoe.material || "Not specified"}
          </p>

          <p>
            <strong>Style:</strong>{" "}
            {shoe.style || "Not specified"}
          </p>

        </div>

        <div className="ai-explanation">

          <h3>WHY AI RECOMMENDED THIS SHOE</h3>

          {explanation.length > 0 ? (
            <p>
              This shoe was recommended because it{" "}
              {explanation.join(", and ")}.
            </p>
          ) : (
            <p>
              This shoe received a high similarity ranking
              against your selected preferences.
            </p>
          )}

        </div>

        <div className="similarity-section">

          <p>AI Similarity Score</p>

          <div className="score-track">
            <div
              className="score-fill"
              style={{
                width: `${Math.max(0, Math.min(100, score))}%`
              }}
            />
          </div>

          <strong>{score.toFixed(2)}%</strong>

          <small>
            Text similarity score, not a guaranteed recommendation accuracy.
          </small>

        </div>

      </div>

      <h3>SELECT YOUR SHOE</h3>

      <div className="recommendation-list">

        {recommendations.map((item, index) => (
          <button
            key={item.id ?? index}
            type="button"
            className={activeIndex === index ? "active-shoe" : ""}
            aria-pressed={activeIndex === index}
            onClick={() => onSelect?.(index)}
          >
            {item.name || `Nike Shoe ${index + 1}`}
          </button>
        ))}

      </div>

    </section>
  );
}
