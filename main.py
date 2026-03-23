from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CodeSage API",
    description="AI Coding Mentor with Hindsight Memory",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.routes import submissions, problems, memory, report

app.include_router(submissions.router, prefix="/api", tags=["Submissions"])
app.include_router(problems.router, prefix="/api", tags=["Problems"])
app.include_router(memory.router, prefix="/api", tags=["Memory"])
app.include_router(report.router, prefix="/api", tags=["Report"])

@app.get("/")
def root():
    return {"message": "CodeSage API is running!", "status": "healthy"}