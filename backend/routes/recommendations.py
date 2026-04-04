# routes/recommendation.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.recomendation.crop_service import predict_crop
from services.recomendation.fertilizer_service import get_fertilizer_plan
from services.recomendation.cost_service import estimate_cost

router = APIRouter()

class CropRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    temperature: float
    humidity: float
    rainfall: float

@router.post("/")
def recommend(data: CropRequest):
    # 1. Basic Validation
    if not (0 <= data.ph <= 14):
        raise HTTPException(status_code=400, detail="Invalid pH value")

    try:
        # 2. Crop Prediction Logic
        # Uses Climate + Soil data to predict the best crop
        crops = predict_crop(
            data.nitrogen,
            data.phosphorus,
            data.potassium,
            data.temperature,
            data.humidity,
            data.ph,
            data.rainfall
        )

        if not crops:
            raise HTTPException(status_code=404, detail="No suitable crop found for these conditions")

        main_crop = crops[0]["crop"]

        # 3. Fertilizer Planning
        # We pass the manual NPK and pH to calculate the nutrient gap
        soil_data = {
            "nitrogen": data.nitrogen,
            "phosphorus": data.phosphorus,
            "potassium": data.potassium,
            "ph": data.ph 
        }

        fertilizer_plan = get_fertilizer_plan(main_crop, soil_data)

        # 4. Cost Estimation
        # Combines the fertilizer quantities with seeds/planting costs
        cost = estimate_cost(main_crop, fertilizer_plan)

        # 5. Final Structured Response
        return {
            "status": "success",
            "crop_recommendation": {
                "recommended_crop": main_crop,
                "top_3_suggestions": crops
            },
            "fertilizer_analysis": {
                "nutrient_deficit_ha": fertilizer_plan["required_npk_per_ha"],
                "recommended_fertilizers": fertilizer_plan["fertilizers"],
                "application_schedule": fertilizer_plan["application_schedule"]
            },
            "economic_estimation": {
                "fertilizer_cost": cost["fertilizer_cost"],
                "planting_cost": cost["planting_cost"],
                "total_estimated_cost_ha": cost["total_cost"],
                "currency": "INR",
                "area_unit": "1 Hectare"
            },
            "disclaimer": "This is a decision support estimate based on official government guidelines. Actual field results may vary."
        }

    except Exception as e:
        # Detailed error handling for debugging
        raise HTTPException(status_code=500, detail=f"Recommendation Engine Error: {str(e)}")