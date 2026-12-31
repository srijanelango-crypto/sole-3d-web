from pathlib import Path

import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.metrics.pairwise import cosine_similarity

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MODEL_DIR = PROJECT_ROOT / "ai-model"

app = FastAPI(title="SOLE AI Recommendation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

df = pd.read_csv(MODEL_DIR / "shoes_cleaned.csv")
tfidf = joblib.load(MODEL_DIR / "tfidf_vectorizer.pkl")

if "combined_features" not in df.columns:
    df["combined_features"] = (
        df["category"].fillna("").astype(str)
        + " "
        + df["colour"].fillna("").astype(str)
        + " "
        + df["usage"].fillna("").astype(str)
        + " "
        + df["material"].fillna("").astype(str)
        + " "
        + df["style"].fillna("").astype(str)
        + " "
        + df["features"].fillna("").astype(str)
    )

shoe_vectors = tfidf.transform(df["combined_features"].fillna(""))


class ShoePreference(BaseModel):
    category: str = ""
    colour: str = ""
    usage: str = ""
    material: str = ""
    style: str = ""
    budget: float = 0


@app.get("/")
def home():
    return {"message": "SOLE AI backend is running!"}


@app.post("/recommend")
def recommend(preference: ShoePreference):
    user_text = " ".join(
        [
            preference.category,
            preference.colour,
            preference.usage,
            preference.material,
            preference.style,
        ]
    )
    user_vector = tfidf.transform([user_text])
    scores = cosine_similarity(user_vector, shoe_vectors).flatten()

    results = df.copy()
    results["similarity_score"] = scores * 100

    if preference.budget > 0:
        results = results[results["price"] <= preference.budget]

    results = results.sort_values(
        by="similarity_score",
        ascending=False,
    )
    recommendations = results.head(5)

    return {
        "success": True,
        "count": len(recommendations),
        "recommendations": [
            {
                "id": str(row["id"]),
                "name": row["name"],
                "category": row["category"],
                "price": float(row["price"]),
                "colour": row["colour"],
                "usage": row["usage"],
                "material": row["material"],
                "style": row["style"],
                "similarity_score": round(
                    float(row["similarity_score"]),
                    2,
                ),
            }
            for _, row in recommendations.iterrows()
        ],
    }
