from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import ai, users, assessments, answers, knowledge, learning_path, teacher, tutor, personalization, exams, coding_practice
from app.config import settings
from app.database import connect_to_mongo, close_mongo_connection, ping_db
import contextlib

@contextlib.asynccontextmanager
async def lifespan(app: FastAPI):
    connect_to_mongo()
    yield
    close_mongo_connection()

app = FastAPI(title="EduMind AI Backend", lifespan=lifespan)

# Configure CORS (supports local dev, configured FRONTEND_URL, and Vercel deployments)
frontend_origin = (settings.FRONTEND_URL or "http://localhost:5173").rstrip("/")
allowed_origins = list({frontend_origin, "http://localhost:5173", "http://localhost:5174"})

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(ai.router)
app.include_router(users.router)
app.include_router(assessments.router)
app.include_router(answers.router)
app.include_router(knowledge.router)
app.include_router(learning_path.router)
app.include_router(teacher.router)
app.include_router(tutor.router)
app.include_router(personalization.router)
app.include_router(exams.router)
app.include_router(coding_practice.router)

@app.get("/health")
async def root_health():
    db_ok = await ping_db()
    return {
        "status": "ok" if db_ok else "degraded",
        "service": "EduMind AI Backend",
        "database": "connected" if db_ok else "disconnected"
    }
