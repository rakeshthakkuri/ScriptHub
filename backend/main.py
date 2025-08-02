from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import generate
from utils.logger import logger

app = FastAPI(title="Lovable.so Backend")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(generate.router)

@app.get("/")
def root():
    return {"message": "Lovable.so backend is running 🚀"}
