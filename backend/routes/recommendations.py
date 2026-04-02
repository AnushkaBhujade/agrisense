from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import joblib

router = APIRouter()

# =========================
# 🔹 Load Model (FIXED)
# =========================
data = joblib.load("model/bossting.pkl")

crop_model = data["model"]
label_encoder = data["label_encoder"]


# =========================
# 🔹 Request Schema
# =========================
class CropRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    temperature: float
    humidity: float
    rainfall: float


# =========================
# 🔹 Fertilizer Logic
# =========================
def get_fertilizer(n: float, p: float, k: float):
    recommendations = []
    reasons = []

    if n < 50:
        recommendations.append("Urea (46% Nitrogen)")
        reasons.append("Nitrogen is low")

    if p < 30:
        recommendations.append("DAP (18:46:0)")
        reasons.append("Phosphorus is low")

    if k < 30:
        recommendations.append("MOP (0:0:60)")
        reasons.append("Potassium is low")

    if not recommendations:
        recommendations.append("Balanced NPK (10:10:10)")
        reasons.append("Soil nutrients are balanced")

    return recommendations, reasons


# =========================
# 🔹 Crop Prediction Logic (FIXED)
# =========================
def predict_crop(n, p, k, ph, temp, rainfall, humidity):

    # ✅ Correct feature order (same as training)
    features = [[n, p, k, temp, humidity, ph, rainfall]]

    probs = crop_model.predict_proba(features)[0]
    top_idx = probs.argsort()[-3:][::-1]

    top_crops = [
        {
            "crop": label_encoder.inverse_transform([i])[0],
            "confidence": float(probs[i])
        }
        for i in top_idx
    ]

    return top_crops


# =========================
# 🔹 API Endpoint
# =========================
@router.post("/")
def recommend(data: CropRequest):

    # 🔒 Validation
    if not (0 <= data.ph <= 14):
        raise HTTPException(status_code=400, detail="Invalid pH value")

    try:
        # Extract inputs
        n = data.nitrogen
        p = data.phosphorus
        k = data.potassium
        ph_val = data.ph
        temp = data.temperature
        humidity = data.humidity
        rainfall = data.rainfall

        # 🔹 Crop Prediction
        top_crops = predict_crop(n, p, k, ph_val, temp, rainfall, humidity)
        main_crop = top_crops[0]["crop"]

        # 🔹 Fertilizer Recommendation
        fertilizers, reasons = get_fertilizer(n, p, k)

        return {
            "status": "success",

            "input_summary": {
                "N": n,
                "P": p,
                "K": k,
                "pH": ph_val,
                "temperature": temp,
                "humidity": humidity,
                "rainfall": rainfall
            },

            "crop_recommendation": {
                "recommended_crop": main_crop,
                "top_3": top_crops
            },

            "fertilizer_recommendation": {
                "fertilizers": fertilizers,
                "reasons": reasons
            },

            "cost_optimization": {
                "message": "This recommendation is a general estimate based on input values. For precise cost planning and optimized yield strategies, consult an agricultural expert or use an advanced agentic AI system tailored to your specific farm conditions.",
                
                "tips": [
                    "Apply fertilizers in split doses",
                    "Use drip irrigation to reduce waste",
                    "Avoid overuse of nitrogen fertilizers"
                ]
            }
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))