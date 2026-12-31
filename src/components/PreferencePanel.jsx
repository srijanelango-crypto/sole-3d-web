
import React, { useState } from "react";
import { Html } from "@react-three/drei";

export default function PreferencePanel({
  onRecommend,
  loading = false,
  error = ""
}) {
  const [style, setStyle] = useState("Running");
  const [color, setColor] = useState("Black");
  const [budget, setBudget] = useState("10000");

  const handleSubmit = () => {
    if (onRecommend) {
      onRecommend({
        category: style,
        color: color,
        budget: Number(budget)
      });
    }
  };

  return (
    <Html position={[-3.5, -0.5, 0]} transform={false} zIndexRange={[100, 0]}>
      <div style={{
        width: "260px",
        padding: "20px",
        background: "rgba(10, 12, 18, 0.96)",
        border: "1px solid #b5ff00",
        borderRadius: "14px",
        color: "white",
        fontFamily: "Arial",
        pointerEvents: "auto"
      }}>
        <h3 style={{ color: "#b5ff00", marginBottom: "15px" }}>
          AI SHOE STYLIST
        </h3>

        <label>Choose your shoe style</label>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          style={inputStyle}
        >
          <option>Running</option>
          <option>Casual</option>
          <option>Basketball</option>
          <option>Training</option>
        </select>

        <label>Preferred colour</label>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={inputStyle}
        >
          <option>Black</option>
          <option>White</option>
          <option>Red</option>
          <option>Blue</option>
        </select>

        <label>Maximum budget (₹)</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            background: "#b5ff00",
            color: "black",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {loading ? "Finding Shoes..." : "GET AI RECOMMENDATIONS"}
        </button>

        {error && <p style={{ color: "#ff6666" }}>{error}</p>}
      </div>
    </Html>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "9px",
  margin: "8px 0 14px",
  borderRadius: "6px",
  border: "1px solid #555",
  background: "#20232b",
  color: "white",
  pointerEvents: "auto"
};
