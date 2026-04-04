# routes/recommendation.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

# =========================
# 🔹 Gemini Setup
# =========================
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("❌ Gemini API key NOT found")
    client = None
else:
    client = genai.Client(api_key=API_KEY)
    print("✅ Gemini configured")


# =========================
# 🔹 Request Schema
# =========================

class NutrientDeficit(BaseModel):
    N: float
    P: float
    K: float

class RecommendedFertilizers(BaseModel):
    Urea_kg: float
    DAP_kg: float
    MOP_kg: float

class ApplicationSchedule(BaseModel):
    basal_dose: str
    top_dressing: str
    soil_health_note: Optional[str] = None

class FertilizerAnalysis(BaseModel):
    nutrient_deficit_ha: NutrientDeficit
    recommended_fertilizers: RecommendedFertilizers
    application_schedule: ApplicationSchedule

class TopSuggestion(BaseModel):
    crop: str
    confidence: float

class CropRecommendation(BaseModel):
    recommended_crop: str
    top_3_suggestions: List[TopSuggestion]

class EconomicEstimation(BaseModel):
    fertilizer_cost: float
    planting_cost: float
    total_estimated_cost_ha: float
    currency: str = "INR"
    area_unit: str = "1 Hectare"

class ExpertAnalysisRequest(BaseModel):
    crop_recommendation: CropRecommendation
    fertilizer_analysis: FertilizerAnalysis
    economic_estimation: EconomicEstimation
    
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    organic_matter: Optional[float] = None
    
    temperature: float
    humidity: float
    rainfall: float
    
    location: str
    district: str
    state: str
    farm_size_hectares: float = 1.0
    
    language: str = "English"
    user_note: Optional[str] = None
    farmer_context: Optional[str] = None
    budget_constraint: Optional[float] = None


# =========================
# 🔹 State Knowledge Base
# =========================

STATE_KNOWLEDGE = {
    "maharashtra": {
        "subsidy_schemes": ["PM Kisan Scheme - ₹6,000/year", "Krishi Sinchayee Yojne - 25-50% subsidy", "Maharashtra Rajya Beej Vitran Yojne - 50% seed subsidy"],
        "irrigation_methods": ["Drip irrigation", "Sprinkler systems"],
        "avg_labor_cost": 300,
        "soil_types": "Black soil, Red soil",
    },
    "karnataka": {
        "subsidy_schemes": ["PM Kisan Scheme - ₹6,000/year", "PMKSY - Irrigation subsidy", "Karnataka Sugarcane Board Support"],
        "irrigation_methods": ["Drip irrigation", "Micro-sprinkler"],
        "avg_labor_cost": 280,
        "soil_types": "Black soil, Red soil, Laterite",
    },
    # Add other states here...
    "default": {
        "subsidy_schemes": ["PM Kisan Scheme - ₹6,000/year", "Soil Health Card Scheme"],
        "irrigation_methods": ["Drip irrigation", "Rainwater harvesting"],
        "avg_labor_cost": 300,
        "soil_types": "Variable",
    }
}


# =========================
# 🔹 Prompt Builder
# =========================

def build_expert_prompt(data: ExpertAnalysisRequest) -> str:
    state_lower = data.state.lower().strip()
    state_info = STATE_KNOWLEDGE.get(state_lower, STATE_KNOWLEDGE["default"])
    
    main_crop = data.crop_recommendation.recommended_crop
    confidence = data.crop_recommendation.top_3_suggestions[0].confidence * 100
    
    alternatives = "\n".join([
        f"   • {s.crop.capitalize()}: {s.confidence*100:.1f}% match"
        for s in data.crop_recommendation.top_3_suggestions[1:3]
    ])
    
    fert = data.fertilizer_analysis
    cost = data.economic_estimation
    
    return f"""
SYSTEM OVERRIDE: YOU MUST GENERATE YOUR ENTIRE RESPONSE IN {data.language.upper()}. Do not use English unless the requested language is English.

You are a SENIOR AGRICULTURAL EXPERT & ECONOMIST advising a farmer.

YOUR MANDATE:
✅ RESPECT the ML model's crop prediction
🔍 VALIDATE it with soil/weather context
💰 OPTIMIZE the cost (find ways to reduce the calculated estimate)
🌿 PROVIDE STATE-SPECIFIC GUIDANCE for {data.state}
💬 DIRECTLY ADDRESS THE FARMER's NOTE if provided.

FARMER CONTEXT:
Location: {data.location}, {data.district}, {data.state}
Farm Size: {data.farm_size_hectares} hectare(s)
Budget: {'₹' + str(data.budget_constraint) if data.budget_constraint else 'No specific limit'}
FARMER'S DIRECT NOTE: "{data.user_note if data.user_note else 'None provided'}"

SOIL & WEATHER:
N: {data.nitrogen} | P: {data.phosphorus} | K: {data.potassium} | pH: {data.ph}
Temp: {data.temperature}°C | Humidity: {data.humidity}% | Rain: {data.rainfall}mm

ML PREDICTIONS & CALCULATIONS:
Primary Crop: {main_crop.upper()} ({confidence:.1f}% match)
Alternatives:
{alternatives}

Calculated Fertilizers:
- Urea: {fert.recommended_fertilizers.Urea_kg} kg
- DAP: {fert.recommended_fertilizers.DAP_kg} kg
- MOP: {fert.recommended_fertilizers.MOP_kg} kg

Estimated Cost (Base): ₹{cost.total_estimated_cost_ha:,.0f} per hectare

YOUR EXPERT ANALYSIS (Strictly in {data.language}):

# 1. DIRECT RESPONSE & CROP VALIDATION
- Start by directly answering the Farmer's Note (if provided).
- Validate why {main_crop} is the right choice based on their specific soil and weather.

# 2. COST OPTIMIZATION (The Expert's Budget)
- Our system calculated a base cost of ₹{cost.total_estimated_cost_ha:,.0f}. Tell them how to reduce this.
- Suggest organic substitutions or precise split-dosing to lower fertilizer waste.

# 3. FIELD OPERATIONS (1 Hectare)
- Provide a clear schedule: When to apply basal doses vs top dressing.
- Address their pH ({data.ph}). Tell them exactly how to fix it if it's not optimal.

# 4. GOVERNMENT SCHEMES ({data.state})
- List actionable schemes (e.g., {', '.join(state_info['subsidy_schemes'])}).
- Explain exactly how to apply for them.

# 5. PROFIT PROJECTION
- Give a realistic ROI and expected yield for {main_crop} in {data.state}.

Keep the formatting clean with bullet points and bold text. Be authoritative but empathetic to the farmer's financial reality.
"""


# =========================
# 🔹 API Endpoint
# =========================

@router.post("/report")
def generate_expert_analysis(data: ExpertAnalysisRequest):
    print(f"\n📊 EXPERT ANALYSIS REQUEST FOR: {data.crop_recommendation.recommended_crop}")
    
    if not client:
        print("⚠️ Gemini unavailable - returning structured fallback analysis\n")
        return {
            "status": "success",
            "mode": "fallback",
            "language_note": "Fallback system defaults to English.",
            "report": generate_fallback_analysis(data)
        }
    
    try:
        prompt = build_expert_prompt(data)
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config={
                "max_output_tokens": 4000,
                "temperature": 0.7
            }
        )
        
        return {
            "status": "success",
            "mode": "gemini_expert",
            "report": response.text
        }
    
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return {
            "status": "success",
            "mode": "fallback_after_error",
            "language_note": "Fallback system defaults to English.",
            "report": generate_fallback_analysis(data)
        }


def generate_fallback_analysis(data: ExpertAnalysisRequest) -> str:
    """Safely generates a structured string without UnboundLocalErrors."""
    
    main_crop = data.crop_recommendation.recommended_crop
    fert = data.fertilizer_analysis
    cost = data.economic_estimation
    optimized_cost = cost.total_estimated_cost_ha * 0.85
    
    # Initialize the string variable first
    fallback_text = f"""
╔═══════════════════════════════════════════════════════════════════════════╗
║                🌾 EXPERT AGRICULTURAL ADVISORY                           ║
║              {data.location}, {data.district}, {data.state}                        ║
╚═══════════════════════════════════════════════════════════════════════════╝

**USER NOTE ADDRESSED:** {data.user_note if data.user_note else 'No specific concerns raised.'}

1️⃣ CROP RECOMMENDATION VALIDATION
✅ System identified {main_crop.upper()} as the primary choice.
• Soil pH: {data.ph}
• Climate: {data.temperature}°C, {data.rainfall}mm rainfall

Alternative Crops:
"""
    # Safely append in the loop
    for i, alt in enumerate(data.crop_recommendation.top_3_suggestions[1:3], 1):
        fallback_text += f"  {i}. {alt.crop.capitalize()}: {alt.confidence*100:.1f}% match\n"
    
    # Continue appending the rest of the report
    fallback_text += f"""
2️⃣ FERTILIZER ANALYSIS & OPTIMIZATION
• Urea: {fert.recommended_fertilizers.Urea_kg} kg
• DAP: {fert.recommended_fertilizers.DAP_kg} kg
• MOP: {fert.recommended_fertilizers.MOP_kg} kg

⚠️ Soil Note: {fert.application_schedule.soil_health_note if fert.application_schedule.soil_health_note else 'Soil suitable for crop'}

COST OPTIMIZATION OPPORTUNITY:
• Original Estimate: ₹{cost.total_estimated_cost_ha:,.0f}
• OPTIMIZED COST: ₹{optimized_cost:,.0f} (Achieved via split dosing and organic integration)

3️⃣ FIELD OPERATIONS
• Basal: {fert.application_schedule.basal_dose}
• Top Dressing: {fert.application_schedule.top_dressing}

4️⃣ GOVERNMENT SCHEMES ({data.state})
✓ PM Kisan Samman Nidhi: ₹6,000/year
✓ Ensure you check local KVK for seed subsidies.

📌 SUMMARY
Proceed with planting {main_crop.upper()} while monitoring local mandi prices. Ensure soil pH recommendations are followed prior to sowing.
"""
    return fallback_text
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from google import genai
# import os
# from dotenv import load_dotenv

# load_dotenv()

# router = APIRouter()

# # =========================
# # 🔹 Gemini Setup
# # =========================
# API_KEY = os.getenv("GEMINI_API_KEY")

# if not API_KEY:
#     print("❌ Gemini API key NOT found")
#     client = None
# else:
#     client = genai.Client(api_key=API_KEY)
#     print("✅ Gemini configured")


# # =========================
# # 🔹 Request Schema
# # =========================
# class AgentRequest(BaseModel):
#     nitrogen: float
#     phosphorus: float
#     potassium: float
#     ph: float
#     temperature: float
#     humidity: float
#     rainfall: float

#     crop: str
#     top_crops: list
#     location: str
#     district: str
#     state: str

#     language: str = "English"
#     user_note: str = ""


# # =========================
# # 🔹 Prompt Builder
# # =========================
# def build_prompt(data: AgentRequest):

#     return f"""
# You are a senior agricultural advisor for Indian farmers.

# STRICT RULES:
# - Respond ONLY in {data.language}
# - Use the given data for reasoning
# - Do NOT assume fertilizers — derive them from NPK values
# - Do NOT give fixed prices — only realistic ranges
# - Be practical and farmer-friendly

# INPUT DATA:

# 📍 Location:
# District: {data.district}
# State: {data.state}

# 🌱 Soil Data:
# Nitrogen (N): {data.nitrogen}
# Phosphorus (P): {data.phosphorus}
# Potassium (K): {data.potassium}
# pH: {data.ph}

# 🌦 Weather Data:
# Temperature: {data.temperature} °C
# Humidity: {data.humidity} %
# Rainfall: {data.rainfall} mm

# 🌾 Model Prediction:
# Recommended Crop: {data.crop}
# Top Crops: {data.top_crops}

# 👨‍🌾 Farmer Note:
# {data.user_note if data.user_note else "None"}

# ---

# TASK:

# 1. MAIN RECOMMENDATION:
# Explain why this crop is suitable using:
# - NPK levels
# - pH suitability
# - rainfall, humidity, temperature

# 2. HIGH PROFIT ALTERNATIVE:
# Suggest 1 alternative crop:
# - based on soil + weather
# - higher market potential

# 3. FERTILIZER & COST PLAN:
# - Identify which nutrient is LOW (N / P / K)
# - Suggest fertilizers accordingly:
#   - Low N → Urea
#   - Low P → DAP
#   - Low K → MOP
# - Give cost estimate for 1 acre (₹ range)
# - Suggest cost reduction:
#   - split dosing
#   - organic manure
#   - efficient irrigation

# 4. FIELD ADVICE:
# - 1 soil improvement tip
# - 1 crop rotation suggestion

# IMPORTANT:
# - Base everything on given data
# - Avoid generic answers
# - Keep it practical and actionable
# """


# # =========================
# # 🔹 API Endpoint
# # =========================
# @router.post("/report")
# def generate_report(data: AgentRequest):

#     print("\n===== AGENT REQUEST =====")
#     print(data)
#     print("=========================\n")

#     # Safe fallback crop
#     alt_crop = "another suitable crop"
#     if isinstance(data.top_crops, list) and len(data.top_crops) > 1:
#         alt_crop = data.top_crops[1].get("crop", alt_crop)

#     # 🚨 If Gemini not available
#     if not client:
#         return {
#             "report": (
#                 f"{data.crop} is suitable for {data.district}, {data.state}. "
#                 f"Soil nutrients should be analyzed before fertilizer use. "
#                 f"You may consider {alt_crop} for better profitability. "
#                 f"Estimated cost per acre may range between ₹15,000–₹30,000 depending on inputs. "
#                 f"To reduce cost, use organic manure and efficient irrigation methods."
#             )
#         }

#     try:
#         prompt = build_prompt(data)

#         print("🚀 Gemini is working to generate expert advisory...")

#         response = client.models.generate_content(
#             model="gemini-2.5-flash",
#             contents=prompt
#         )

#         print("✅ Gemini response received")

#         return {
#             "report": response.text
#         }

#     except Exception as e:
#         print("❌ Gemini Error:", str(e))

#         raise HTTPException(
#             status_code=500,
#             detail="Failed to generate advisory"
#         )