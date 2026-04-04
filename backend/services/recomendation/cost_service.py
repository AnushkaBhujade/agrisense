from services.recomendation.constant import FERTILIZER_PRICES,PLANTING_COST, FRUIT_CROPS


def calculate_fertilizer_cost(fertilizers):
    total = 0

    total += fertilizers["Urea_kg"] * FERTILIZER_PRICES["Urea"]
    total += fertilizers["DAP_kg"] * FERTILIZER_PRICES["DAP"]
    total += fertilizers["MOP_kg"] * FERTILIZER_PRICES["MOP"]

    return round(total, 2)


def estimate_cost(crop, fertilizer_plan):
    fert_cost = calculate_fertilizer_cost(fertilizer_plan["fertilizers"])
    planting_cost = PLANTING_COST.get(crop, 5000)

    total_cost = fert_cost + planting_cost

    note = "This is a rough estimate for 1 hectare."

    if crop in FRUIT_CROPS:
        note += " Fruit crop cost varies based on plant density and spacing."

    return {
        "fertilizer_cost": fert_cost,
        "planting_cost": planting_cost,
        "total_cost": round(total_cost, 2),
        "note": note
    }