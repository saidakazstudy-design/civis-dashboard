from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/metrics")
def get_metrics():
    return [
        {"district": "Morningside Heights", "response_hours": 12.4, "requests": 1420},
        {"district": "Harlem", "response_hours": 24.8, "requests": 3180},
        {"district": "Financial District", "response_hours": 9.1, "requests": 980},
        {"district": "Upper West Side", "response_hours": 14.2, "requests": 2150},
    ]
