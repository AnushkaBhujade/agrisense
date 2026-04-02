from fastapi import APIRouter, HTTPException
from typing import Optional
from services.mandi import fetch_mandi_data
from utils.logger import logger

router = APIRouter()


@router.get("/prices")
def get_mandi_prices(
    state: str,
    district: str,
    commodity: Optional[str] = None,
    date: Optional[str] = None,
    limit: int = 50,
    offset: int = 0
):
    logger.info("===== MANDI ROUTE CALLED =====")
    logger.info(f"State: {state}, District: {district}")
    logger.info(f"Commodity: {commodity}, Date: {date}")
    logger.info(f"Pagination: limit={limit}, offset={offset}")

    try:
        data = fetch_mandi_data(
            state=state,
            district=district,
            commodity=commodity,
            date=date,
            limit=limit,
            offset=offset
        )

        return {
            "status": "success",
            "total": data["count"],
            "results": data["records"]
        }

    except Exception as e:
        logger.exception("❌ Route failed")

        raise HTTPException(
            status_code=500,
            detail={
                "message": "Failed to fetch mandi prices",
                "error": str(e)   # 🔥 THIS IS IMPORTANT
            }
        )