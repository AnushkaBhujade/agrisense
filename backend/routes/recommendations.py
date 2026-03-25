from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import joblib

router = APIRouter()

# ✅ Load ONLY crop model
crop_model = joblib.load("model/crop.pkl")


# ✅ Request Schema
class CropRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float

    temperature: float
    humidity: float
    rainfall: float


# ✅ Fertilizer Logic
def get_fertilizer(n, p, k):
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


# ✅ MAIN API
@router.post("/")
def recommend(data: CropRequest):

    # 🔒 Basic validation
    if not (0 <= data.ph <= 14):
        raise HTTPException(status_code=400, detail="Invalid pH value")

    n = data.nitrogen
    p = data.phosphorus
    k = data.potassium
    ph_val = data.ph

    temp = data.temperature
    humidity = data.humidity
    rainfall = data.rainfall

    try:
        # ✅ Crop Prediction
        features = [[n, p, k, ph_val, temp, rainfall, humidity]]

        probs = crop_model.predict_proba(features)
        top_idx = probs[0].argsort()[-3:][::-1]

        top_crops = [
            {
                "crop": crop_model.classes_[i],
                "confidence": float(probs[0][i])
            }
            for i in top_idx
        ]

        main_crop = top_crops[0]["crop"]

        # ✅ Fertilizer Recommendation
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
                "estimated_savings": "₹1,000 - ₹3,000 per acre",
                "tips": [
                    "Apply fertilizers in split doses",
                    "Use drip irrigation to reduce waste",
                    "Avoid overuse of nitrogen fertilizers"
                ]
            }
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from typing import Optional
# import joblib

# router = APIRouter()

# # ✅ Load models ONCE
# crop_model = joblib.load("model/crop.pkl")
# soil_model = joblib.load("model/adaboost_model_soil.pkl")


# # ✅ Request Schema (STRICT: all required except soil)
# class CropRequest(BaseModel):
#     nitrogen: float
#     phosphorus: float
#     potassium: float
#     ph: float

#     temperature: float
#     humidity: float
#     rainfall: float

#     soil_type: Optional[str] = None


# # ✅ Fertilizer Logic
# def get_fertilizer(n, p, k):
#     recommendations = []
#     reasons = []

#     if n < 50:
#         recommendations.append("Urea (46% Nitrogen)")
#         reasons.append("Nitrogen is low")

#     if p < 30:
#         recommendations.append("DAP (18:46:0)")
#         reasons.append("Phosphorus is low")

#     if k < 30:
#         recommendations.append("MOP (0:0:60)")
#         reasons.append("Potassium is low")

#     if not recommendations:
#         recommendations.append("Balanced NPK (10:10:10)")
#         reasons.append("Soil nutrients are balanced")

#     return recommendations, reasons


# # ✅ MAIN API
# @router.post("/")
# def recommend(data: CropRequest):

#     # 🔒 Basic validation (important)
#     if not (0 <= data.ph <= 14):
#         raise HTTPException(status_code=400, detail="Invalid pH value")

#     n = data.nitrogen
#     p = data.phosphorus
#     k = data.potassium
#     ph_val = data.ph

#     temp = data.temperature
#     humidity = data.humidity
#     rainfall = data.rainfall

#     try:
#         # ✅ Step 1: Soil Prediction (if not provided)
#         if data.soil_type:
#             soil = data.soil_type
#         else:
#             soil_features = [[n, p, k, ph_val]]
#             soil = soil_model.predict(soil_features)[0]

#         # ✅ Step 2: Crop Prediction
#         features = [[n, p, k, ph_val, temp, rainfall, humidity]]

#         # 🔥 Top 3 predictions (important upgrade)
#         probs = crop_model.predict_proba(features)
#         top_idx = probs[0].argsort()[-3:][::-1]

#         top_crops = [
#             {
#                 "crop": crop_model.classes_[i],
#                 "confidence": float(probs[0][i])
#             }
#             for i in top_idx
#         ]

#         main_crop = top_crops[0]["crop"]

#         # ✅ Step 3: Fertilizer Recommendation
#         fertilizers, reasons = get_fertilizer(n, p, k)

#         return {
#             "status": "success",

#             "input_summary": {
#                 "N": n,
#                 "P": p,
#                 "K": k,
#                 "pH": ph_val,
#                 "temperature": temp,
#                 "humidity": humidity,
#                 "rainfall": rainfall
#             },

#             "soil_analysis": {
#                 "soil_type": soil
#             },

#             "crop_recommendation": {
#                 "recommended_crop": main_crop,
#                 "top_3": top_crops
#             },

#             "fertilizer_recommendation": {
#                 "fertilizers": fertilizers,
#                 "reasons": reasons
#             },

#             "cost_optimization": {
#                 "estimated_savings": "₹1,000 - ₹3,000 per acre",
#                 "tips": [
#                     "Apply fertilizers in split doses",
#                     "Use drip irrigation to reduce waste",
#                     "Avoid overuse of nitrogen fertilizers"
#                 ]
#             }
#         }

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))