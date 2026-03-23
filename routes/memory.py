from fastapi import APIRouter
from app.models.schemas import MemoryRequest
from app.services.hindsight_service import recall_mistakes

router = APIRouter()

@router.post("/memory")
async def get_memory(request: MemoryRequest):
    """
    Fetch everything Hindsight remembers about this user
    This powers the Mistake History panel in the UI
    """
    
    memory = recall_mistakes(
        user_id=request.user_id,
        query="all mistakes, patterns, and weak topics"
    )
    
    return {
        "user_id": request.user_id,
        "memory": memory
    }