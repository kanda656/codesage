from fastapi import APIRouter
from app.models.schemas import MemoryRequest
from app.services.hindsight_service import recall_mistakes, reflect_on_growth
from groq import Groq
from app.config import GROQ_API_KEY, GROQ_MODEL
import json

router = APIRouter()
client = Groq(api_key=GROQ_API_KEY)

REPORT_SYSTEM_PROMPT = """
You are CodeSage, an AI coding mentor generating a student's growth report.
Be honest, specific, and encouraging. Use data from their memory to back up every claim.
Never be vague — if they struggled with recursion, say recursion.
"""


@router.post("/report")
async def get_growth_report(request: MemoryRequest):
    """
    Generates a full growth report + before/after improvement comparison.
    """

    # ✅ Step 1: Pull memory
    full_memory = recall_mistakes(
        user_id=request.user_id,
        query="coding mistakes and errors made by this student"
    )

    # ✅ Step 2: ALWAYS allow report (no blocking)
    if not full_memory:
        full_memory = "The student has attempted some problems but detailed memory is limited."

    # ✅ Step 3: Reflection
    reflection = reflect_on_growth(user_id=request.user_id)

    # ✅ Step 4: Main prompt
    prompt = f"""
Based on this student's coding history from memory:
{full_memory}

Write a personalized growth report as their mentor.
Be honest, specific, and encouraging. Reference actual topics from their history.

Return JSON with these exact keys:
{{
    "summary": "2-3 sentence overall summary of their progress",
    "top_weaknesses": ["weakness 1", "weakness 2", "weakness 3"],
    "top_strengths": ["strength 1", "strength 2"],
    "recommendation": "one specific thing they should practice next",
    "mentor_message": "a personal motivating message from CodeSage"
}}
"""

    # ✅ Step 5: Before/After analysis
    before_after = None

    if reflection.get("success") and reflection.get("reflection"):
        ba_prompt = f"""
Based on this reflection of a student's coding journey:
{reflection["reflection"]}

Extract a clear before/after improvement story.

Return JSON with these exact keys:
{{
    "before": "What they struggled with at the start",
    "after": "What they're doing better now",
    "biggest_win": "The most impressive improvement",
    "still_working_on": "One thing still needs improvement"
}}
"""
        try:
            ba_response = client.chat.completions.create(
                model=GROQ_MODEL,
                messages=[{"role": "user", "content": ba_prompt}],
                temperature=0.5,
                response_format={"type": "json_object"}
            )
            before_after = json.loads(ba_response.choices[0].message.content)
        except Exception as e:
            print(f"[Report] Before/after failed: {e}")

    # ✅ Step 6: Generate main report
    try:
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": REPORT_SYSTEM_PROMPT},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )

        report_data = json.loads(response.choices[0].message.content)

    except Exception as e:
        print(f"[Report] Generation failed: {e}")
        return {
            "report": "Failed to generate report. Please try again.",
            "ready": False,
            "before_after": None
        }

    # ✅ Final response
    return {
        "report": report_data,
        "ready": True,
        "before_after": before_after
    }