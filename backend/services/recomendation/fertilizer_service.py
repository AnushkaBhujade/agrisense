from services.recomendation.constant import CROP_REQUIREMENTS, EFFICIENCY, SOIL_AMENDMENTS

def get_fertilizer_plan(crop, soil_data):
    soil_ph = soil_data.get("ph", 7.0)
    
    # 1. Calculate Deficit with Efficiency
    crop_req = CROP_REQUIREMENTS[crop]
    n_def = max(0, crop_req["N"] - soil_data["nitrogen"]) / EFFICIENCY["N"]
    p_def = max(0, crop_req["P"] - soil_data["phosphorus"]) / EFFICIENCY["P"]
    k_def = max(0, crop_req["K"] - soil_data["potassium"]) / EFFICIENCY["K"]

    # 2. Convert to Fertilizer with DAP-Nitrogen Offset
    dap_kg = p_def / 0.46 if p_def > 0 else 0
    n_from_dap = dap_kg * 0.18
    remaining_n = max(0, n_def - n_from_dap)
    
    urea_kg = remaining_n / 0.46 if remaining_n > 0 else 0
    mop_kg = k_def / 0.60 if k_def > 0 else 0

    # 3. Handle Soil pH Advice
    ph_advice = SOIL_AMENDMENTS["neutral"]
    if soil_ph < 5.5:
        ph_advice = SOIL_AMENDMENTS["acidic"]
    elif soil_ph > 8.5:
        ph_advice = SOIL_AMENDMENTS["alkaline"]

    return {
        "required_npk_per_ha": {
            "N": round(n_def, 2),
            "P": round(p_def, 2),
            "K": round(k_def, 2)
        },
        "fertilizers": {
            "Urea_kg": round(urea_kg, 2),
            "DAP_kg": round(dap_kg, 2),
            "MOP_kg": round(mop_kg, 2)
        },
        "application_schedule": {
            "basal_dose": "Apply all DAP and MOP (Potash) during land preparation/sowing.",
            "top_dressing": "Apply Urea in 2-3 split doses: 20% at sowing, 40% at 30 days, and 40% at 60 days.",
            "soil_health_note": ph_advice
        }
    }