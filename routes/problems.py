from fastapi import APIRouter
from app.models.schemas import ChallengeRequest
from app.services.hindsight_service import recall_mistakes
from app.services.llm_service import generate_challenge
import json

router = APIRouter()

@router.post("/challenge")
async def get_challenge(request: ChallengeRequest):
    """
    Recall user's weak topics → generate personalized challenge
    Without memory: random problem
    With memory: problem targeting YOUR weak spots
    """
    
    # Recall weak areas from Hindsight
    weak_topics = recall_mistakes(
        user_id=request.user_id,
        query=f"what topics and patterns does this user struggle with in {request.language}"
    )
    
    # Generate challenge targeting weak areas
    raw_challenge = generate_challenge(
        language=request.language,
        weak_topics=weak_topics,
        difficulty=request.difficulty
    )
    
    try:
        challenge_data = json.loads(raw_challenge)
    except json.JSONDecodeError:
        return {"error": "Failed to generate challenge, please try again."}
    
    return {
        "challenge": challenge_data,
        "personalized_for": weak_topics[:200]
    }