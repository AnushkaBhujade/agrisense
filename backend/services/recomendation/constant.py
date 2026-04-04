# services/constants.py

CROP_REQUIREMENTS = {
    "rice": {"N": 120, "P": 60, "K": 40},
    "maize": {"N": 120, "P": 60, "K": 40},
    "chickpea": {"N": 20, "P": 40, "K": 20},
    "kidneybeans": {"N": 60, "P": 40, "K": 20},
    "pigeonpeas": {"N": 20, "P": 40, "K": 20},
    "mothbeans": {"N": 10, "P": 40, "K": 20},
    "mungbean": {"N": 20, "P": 40, "K": 20},
    "blackgram": {"N": 20, "P": 40, "K": 20},
    "lentil": {"N": 20, "P": 40, "K": 0},
    "pomegranate": {"N": 150, "P": 60, "K": 60},
    "banana": {"N": 110, "P": 35, "K": 200},
    "mango": {"N": 100, "P": 50, "K": 100},
    "grapes": {"N": 200, "P": 100, "K": 200},
    "watermelon": {"N": 100, "P": 50, "K": 50},
    "muskmelon": {"N": 100, "P": 50, "K": 50},
    "apple": {"N": 175, "P": 85, "K": 175},
    "orange": {"N": 150, "P": 50, "K": 50},
    "papaya": {"N": 200, "P": 100, "K": 300},
    "coconut": {"N": 80, "P": 40, "K": 120},
    "cotton": {"N": 120, "P": 60, "K": 60},
    "jute": {"N": 40, "P": 20, "K": 20},
    "coffee": {"N": 140, "P": 90, "K": 120}
}

PLANTING_COST = {
    "rice": 2000,
    "maize": 1400,
    "chickpea": 3300,
    "lentil": 2700,
    "pigeonpeas": 1400,
    "mungbean": 1700,
    "blackgram": 1600,
    "cotton": 1850,
    "banana": 22000,
    "grapes": 27500,
    "apple": 32500,
    "papaya": 9000,
    "mango": 18000,        # Added
    "pomegranate": 21000,  # Added
    "orange": 19500,       # Added
    "coconut": 14000,      # Added
    "coffee": 25000        # Added
}

# Values from MANAGE Handbook Page 35
SOIL_AMENDMENTS = {
    "acidic": "Soil is Acidic (pH < 5.5). Apply Lime (Calcium Carbonate) to neutralize acidity before planting.",
    "alkaline": "Soil is Alkaline (pH > 8.5). Apply Gypsum to reduce alkalinity and improve soil structure.",
    "neutral": "Soil pH is optimal for most crops."
}

# Rest of your constants (EFFICIENCY, FERTILIZER_PRICES) remain same...


FERTILIZER_CONTENT = {
    "Urea": {"N": 0.46},
    "DAP": {"N": 0.18, "P": 0.46},
    "MOP": {"K": 0.60}
}


FERTILIZER_PRICES = {
    "Urea": 6.67,
    "DAP": 27.0,
    "MOP": 34.0
}


EFFICIENCY = {
    "N": 0.5,
    "P": 0.3,
    "K": 0.6
}


FRUIT_CROPS = ["banana", "mango", "grapes", "apple", "papaya", "orange"]