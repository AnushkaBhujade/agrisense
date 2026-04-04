from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import weather, recommendations,location,agent,mandi
from pydantic import BaseModel

app = FastAPI(title="Agrsense API")

# Setup CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(weather.router, prefix="/api/weather", tags=["Weather"])
app.include_router(recommendations.router, prefix="/api/recommendations", tags=["Recommendations"])
app.include_router(agent.router, prefix="/api/agent", tags=["Agent"])
app.include_router(location.router, prefix="/location", tags=["Location"])
app.include_router(mandi.router, prefix="/api/mandi", tags=["Mandi"])


@app.get("/")
def read_root():
    return {"message": "Welcome to Agrsense API"}
