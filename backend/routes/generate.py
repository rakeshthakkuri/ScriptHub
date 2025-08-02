from fastapi import APIRouter
from pydantic import BaseModel
from services.code_generator import generate_ui_code

router = APIRouter()

class PromptRequest(BaseModel):
    prompt: str

@router.post("/generate-ui")
def generate_ui(request: PromptRequest):
    return generate_ui_code(request.prompt)
