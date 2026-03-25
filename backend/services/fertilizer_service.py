def get_fertilizer(n, p, k):
    recommendations = []
    reasons = []

    if n < 50:
        recommendations.append("Urea")
        reasons.append("Low Nitrogen")

    if p < 30:
        recommendations.append("DAP")
        reasons.append("Low Phosphorus")

    if k < 30:
        recommendations.append("MOP")
        reasons.append("Low Potassium")

    if not recommendations:
        recommendations.append("Balanced NPK")
        reasons.append("Soil balanced")

    return recommendations, reasons