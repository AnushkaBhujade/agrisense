from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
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
class AgentRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    temperature: float
    humidity: float
    rainfall: float

    crop: str
    top_crops: list
    location: str
    district: str
    state: str

    language: str = "English"
    user_note: str = ""


# =========================
# 🔹 Prompt Builder
# =========================
def build_prompt(data: AgentRequest):

    return f"""
You are a senior agricultural advisor for Indian farmers.

STRICT RULES:
- Respond ONLY in {data.language}
- Use the given data for reasoning
- Do NOT assume fertilizers — derive them from NPK values
- Do NOT give fixed prices — only realistic ranges
- Be practical and farmer-friendly

INPUT DATA:

📍 Location:
District: {data.district}
State: {data.state}

🌱 Soil Data:
Nitrogen (N): {data.nitrogen}
Phosphorus (P): {data.phosphorus}
Potassium (K): {data.potassium}
pH: {data.ph}

🌦 Weather Data:
Temperature: {data.temperature} °C
Humidity: {data.humidity} %
Rainfall: {data.rainfall} mm

🌾 Model Prediction:
Recommended Crop: {data.crop}
Top Crops: {data.top_crops}

👨‍🌾 Farmer Note:
{data.user_note if data.user_note else "None"}

---

TASK:

1. MAIN RECOMMENDATION:
Explain why this crop is suitable using:
- NPK levels
- pH suitability
- rainfall, humidity, temperature

2. HIGH PROFIT ALTERNATIVE:
Suggest 1 alternative crop:
- based on soil + weather
- higher market potential

3. FERTILIZER & COST PLAN:
- Identify which nutrient is LOW (N / P / K)
- Suggest fertilizers accordingly:
  - Low N → Urea
  - Low P → DAP
  - Low K → MOP
- Give cost estimate for 1 acre (₹ range)
- Suggest cost reduction:
  - split dosing
  - organic manure
  - efficient irrigation

4. FIELD ADVICE:
- 1 soil improvement tip
- 1 crop rotation suggestion

IMPORTANT:
- Base everything on given data
- Avoid generic answers
- Keep it practical and actionable
"""


# =========================
# 🔹 API Endpoint
# =========================
@router.post("/report")
def generate_report(data: AgentRequest):

    print("\n===== AGENT REQUEST =====")
    print(data)
    print("=========================\n")

    # Safe fallback crop
    alt_crop = "another suitable crop"
    if isinstance(data.top_crops, list) and len(data.top_crops) > 1:
        alt_crop = data.top_crops[1].get("crop", alt_crop)

    # 🚨 If Gemini not available
    if not client:
        return {
            "report": (
                f"{data.crop} is suitable for {data.district}, {data.state}. "
                f"Soil nutrients should be analyzed before fertilizer use. "
                f"You may consider {alt_crop} for better profitability. "
                f"Estimated cost per acre may range between ₹15,000–₹30,000 depending on inputs. "
                f"To reduce cost, use organic manure and efficient irrigation methods."
            )
        }

    try:
        prompt = build_prompt(data)

        print("🚀 Gemini is working to generate expert advisory...")

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        print("✅ Gemini response received")

        return {
            "report": response.text
        }

    except Exception as e:
        print("❌ Gemini Error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Failed to generate advisory"
        )