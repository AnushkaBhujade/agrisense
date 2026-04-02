import requests

def get_location(lat: float, lon: float):
    print(f"[SERVICE] Calling Nominatim for lat={lat}, lon={lon}")

    url = "https://nominatim.openstreetmap.org/reverse"

    params = {
        "lat": lat,
        "lon": lon,
        "format": "json"
    }

    headers = {
        "User-Agent": "agrisense-app"
    }

    try:
        response = requests.get(
            url,
            params=params,
            headers=headers,
            timeout=5   # 🔥 VERY IMPORTANT (prevents hanging)
        )

        print(f"[SERVICE] Status Code: {response.status_code}")

        if response.status_code != 200:
            raise Exception("Nominatim API failed")

        data = response.json()

        print(f"[SERVICE] Raw Response: {data}")

        address = data.get("address", {})

        result = {
            "city": address.get("city") or address.get("town") or address.get("village"),
            "district": address.get("state_district"),
            "state": address.get("state"),
            "country": address.get("country")
        }

        print(f"[SERVICE] Parsed Location: {result}")

        return result

    except Exception as e:
        print(f"[SERVICE ERROR] {str(e)}")
        raise