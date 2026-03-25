from fastapi import APIRouter, HTTPException
import requests

router = APIRouter()

@router.get("/forecast")
def get_weather_forecast(lat: float, lon: float):
    # Free Open-Meteo API for 7 days forecast
    try:
        url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto"
        response = requests.get(url)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
