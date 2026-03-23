from fastapi import APIRouter
from app.models.schemas import SubmissionRequest
from app.services.hindsight_service import retain_mistake, recall_mistakes
from app.services.llm_service import get_feedback
import json

router = APIRouter()

@router.post("/submit")
async def submit_code(request: SubmissionRequest):
    """
    User submits code → recall memory → get feedback → retain mistake
    This is the CORE flow of the entire app
    """
    
    # Step 1: Recall what we know about this user
    memory = recall_mistakes(
        user_id=request.user_id,
        query=f"mistakes in {request.language} related to {request.problem_title}"
    )
    
    # Step 2: Get personalized feedback from LLM
    raw_feedback = get_feedback(
        code=request.code,
        language=request.language,
        problem_title=request.problem_title,
        memory=memory
    )
    
    feedback_data = json.loads(raw_feedback)
    
    # Step 3: Retain this mistake into Hindsight memory
    retain_mistake(
        user_id=request.user_id,
        mistake=feedback_data.get("mistake_type", "unknown"),
        language=request.language,
        topic=request.problem_title,
        code=request.code
    )
    
    return {
        "feedback": feedback_data.get("feedback"),
        "hint": feedback_data.get("hint"),
        "encouragement": feedback_data.get("encouragement"),
        "mistake_type": feedback_data.get("mistake_type"),
        "memory_used": memory
    }