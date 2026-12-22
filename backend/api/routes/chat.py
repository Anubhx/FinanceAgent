from fastapi import APIRouter, Depends
from pydantic import BaseModel
from agent.agent import run_agent
from api.auth import current_user

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

@router.post("/chat")
async def chat(req: ChatRequest, user_id: str = Depends(current_user)):
    response = run_agent(user_id, req.message)
    return {"reply": response}
