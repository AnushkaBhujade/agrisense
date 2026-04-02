from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.geocode import get_location

router = APIRouter()


class LocationRequest(BaseModel):
    latitude: float
    longitude: float


@router.post("/reverse-geocode")
def reverse_geocode(data: LocationRequest):

    print("\n===== LOCATION API CALLED =====")
    print(f"Latitude: {data.latitude}")
    print(f"Longitude: {data.longitude}")
    print("================================\n")

    try:
        result = get_location(data.latitude, data.longitude)

        print("[ROUTER] Sending response back")

        return {
            "status": "success",
            "coordinates": {
                "lat": data.latitude,
                "lon": data.longitude
            },
            "location": result
        }

    except Exception as e:
        print(f"[ROUTER ERROR] {str(e)}")

        raise HTTPException(
            status_code=500,
            detail="Failed to fetch location"
        )