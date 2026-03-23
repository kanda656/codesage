from pydantic import BaseModel
from typing import Optional

class SubmissionRequest(BaseModel):
    user_id: str
    code: str
    language: str
    problem_id: str
    problem_title: str

class FeedbackResponse(BaseModel):
    feedback: str
    hint: str
    encouragement: str
    mistake_type: Optional[str] = None

class ChallengeRequest(BaseModel):
    user_id: str
    language: str
    difficulty: Optional[str] = "medium"

class MemoryRequest(BaseModel):
    user_id: str
