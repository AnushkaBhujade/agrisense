import logging

def setup_logger():
    logging.basicConfig(
        level=logging.INFO,  # change to DEBUG for more logs
        format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
    )
    return logging.getLogger("mandi-app")

logger = setup_logger()