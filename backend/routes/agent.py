from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

# ✅ Setup Gemini
API_KEY = os.getenv("GEMINI_API_KEY")

if API_KEY:
    genai.configure(api_key=API_KEY)
    print("✅ Gemini API configured")
else:
    print("❌ Gemini API key NOT found. Using fallback mode.")


# ✅ Request Schema
class AgentRequest(BaseModel):
    crop: str
    top_crops: list
    fertilizers: list
    location: str
    language: str = "English"
    user_note: str = ""


# ✅ MAIN API
@router.post("/report")
def generate_report(data: AgentRequest):

    # 🔍 DEBUG LOGGING (VERY IMPORTANT)
    print("\n===== AGENT REQUEST RECEIVED =====")
    print("Crop:", data.crop)
    print("Top Crops:", data.top_crops)
    print("Fertilizers:", data.fertilizers)
    print("Location:", data.location)
    print("Language:", data.language)
    print("User Note:", data.user_note)
    print("==================================\n")

    # 🔥 STRONG PROMPT
    prompt = fprompt = f"""
You are an expert agricultural advisor for Indian farmers.

STRICT REQUIREMENTS:
- Respond ONLY in {data.language}
- Do NOT switch language under any condition

INPUT:
Location: {data.location}
Recommended Crop: {data.crop}
Alternative Crops: {data.top_crops if data.top_crops else "Not available"}
Fertilizers: {data.fertilizers if data.fertilizers else "Not specified"}
Farmer Note: {data.user_note if data.user_note else "None"}

TASK:
Generate a structured, clear, and practical response for the farmer.

FORMAT YOUR RESPONSE EXACTLY LIKE THIS:

1. MAIN RECOMMENDATION:
Explain why the recommended crop is suitable (soil + climate reasoning).

2. PROFITABLE ALTERNATIVES:
Suggest 1–2 crops:
- which are suitable in this region
- less commonly grown
- high market demand (example: exotic crops like dragon fruit if applicable)

3. COST OPTIMIZATION:
Give practical tips:
- fertilizer usage optimization
- irrigation advice
- government schemes or subsidies
- how to reduce input cost

4. PRACTICAL ADVICE:
Give 1–2 actionable tips:
- crop rotation
- soil improvement
- market timing (mandi demand)

RULES:
- Keep response within 6–8 lines
- Be specific to Indian agriculture
- Avoid generic statements
- Do NOT hallucinate unrealistic crops
- Be farmer-friendly and actionable
"""

    # 🚨 If API key missing → fallback
    if not API_KEY:
        print("⚠️ Gemini API key missing → using fallback response")

        return {
            "report": f"{data.crop} is suitable in {data.location} based on current soil and climate conditions. "
                      f"You can also consider {data.top_crops[1]['crop']} for better market opportunities. "
                      f"Use {data.fertilizers[0]} efficiently in split doses to reduce costs. "
                      f"Explore government fertilizer subsidies and drip irrigation to improve profitability."
        }

    # 🚀 Try Gemini
    try:
        print("🚀 Sending request to Gemini...")

        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)

        print("✅ Gemini response received")
        print("----- RESPONSE START -----")
        print(response.text)
        print("------ RESPONSE END ------\n")

        return {"report": response.text}

    except Exception as e:
        # ❌ LOG ERROR
        print("❌ Gemini API ERROR:", str(e))
        print("⚠️ Falling back to default response")

        # 🔁 FALLBACK RESPONSE
        return {
            "report": f"{data.crop} is a suitable crop for {data.location}. "
                      f"You may also consider {data.top_crops[1]['crop']} as an alternative with good market demand. "
                      f"Using {data.fertilizers[0]} in controlled amounts can help reduce costs. "
                      f"Adopting efficient irrigation and government-supported schemes can further improve savings."
        }
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from google import genai
# import os
# from dotenv import load_dotenv

# load_dotenv()

# router = APIRouter()

# API_KEY = os.getenv("GEMINI_API_KEY")
# if API_KEY:
#     genai.configure(api_key=API_KEY)


# class AgentRequest(BaseModel):
#     crop: str
#     top_crops: list
#     fertilizers: list
#     location: str
#     language: str = "English"
#     user_note: str = ""


# @router.post("/report")
# def generate_report(data: AgentRequest):

#     prompt = f"""
#     You are an expert agricultural advisor.

#     Generate a SHORT (max 1 paragraph) practical recommendation.

#     Inputs:
#     - Recommended crop: {data.crop}
#     - Alternative crops: {data.top_crops}
#     - Fertilizers: {data.fertilizers}
#     - Location: {data.location}
#     - Extra note: {data.user_note}

#     Instructions:
#     - Respond in {data.language}
#     - First suggest main crop
#     - Then suggest 1-2 alternative crops (less competition, good demand)
#     - Mention cost-saving tip
#     - Keep it simple and farmer-friendly
#     - Max 5-6 lines only
#     """

#     if not API_KEY:
#         return {
#             "report": f"{data.crop} is a good choice in {data.location}. You can also consider {data.top_crops[1]['crop']} for better market opportunities. Use {data.fertilizers[0]} carefully to reduce costs. Try split application to save money."
#         }

#     try:
#         model = genai.GenerativeModel("gemini-1.5-flash")
#         response = model.generate_content(prompt)
#         return {"report": response.text}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))