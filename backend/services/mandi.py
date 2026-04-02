import requests
import os
from dotenv import load_dotenv
from utils.logger import logger

load_dotenv()

API_KEY = os.getenv("MANDI_API_KEY")
BASE_URL = "https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24"


def fetch_mandi_data(
    state: str,
    district: str,
    commodity: str = None,
    date: str = None,
    limit: int = 50,
    offset: int = 0
):
    params = {
        "api-key": API_KEY,
        "format": "json",
        "limit": limit,
        "offset": offset,
        "filters[State]": state,
        "filters[District]": district
    }

    if commodity:
        params["filters[Commodity]"] = commodity

    if date:
        params["filters[Arrival_Date]"] = date

    try:
        logger.info("📡 Calling Mandi API")
        logger.debug(f"Params: {params}")

        # 🔥 IMPORTANT: Increased timeout
        res = requests.get(
            BASE_URL,
            params=params,
            timeout=30   # ⬅️ increased from 10 → 30 seconds
        )

        logger.info(f"🌐 API Status Code: {res.status_code}")

        if res.status_code != 200:
            logger.error(f"❌ API failed: {res.text}")
            raise Exception(f"API failed with status {res.status_code}")

        data = res.json()

        if "records" not in data:
            logger.error(f"❌ Invalid API response: {data}")
            raise Exception("Invalid response format from API")

        cleaned_data = []

        for r in data.get("records", []):
            try:
                cleaned_data.append({
                    "commodity": r.get("Commodity"),
                    "market": r.get("Market"),
                    "min_price": r.get("Min_Price"),
                    "max_price": r.get("Max_Price"),
                    "modal_price": r.get("Modal_Price"),
                    "date": r.get("Arrival_Date")
                })
            except Exception as row_error:
                logger.warning(f"⚠️ Skipping bad record: {r} | Error: {row_error}")

        logger.info(f"✅ Records fetched: {len(cleaned_data)}")

        return {
            "count": data.get("count", 0),
            "records": cleaned_data
        }

    except requests.exceptions.Timeout:
        logger.error("⏰ API Timeout after 30 seconds")
        raise Exception("Mandi API timeout (slow government server)")

    except requests.exceptions.RequestException as e:
        logger.error(f"🌐 Request failed: {str(e)}")
        raise Exception("Network error while calling Mandi API")

    except Exception as e:
        logger.exception(f"🔥 Unexpected error: {str(e)}")
        raise