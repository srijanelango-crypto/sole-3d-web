const API_URL = "http://127.0.0.1:8000";

export async function getRecommendations(preferences) {
  const budgetText = String(preferences.budget || "0");

  const budget = Number(
    budgetText.split("-").pop().replace(/[^\d.]/g, "")
  ) || 0;

  const response = await fetch(`${API_URL}/recommend`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      category: preferences.category || "",
      colour: preferences.colour || preferences.color || "",
      usage: preferences.usage || "",
      material: preferences.material || "",
      style: preferences.style || "",
      budget
    })
  });

  if (!response.ok) {
    throw new Error(`Recommendation API error: ${response.status}`);
  }

  const data = await response.json();

  return data.recommendations || [];
}
