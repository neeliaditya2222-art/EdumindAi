# pyrefly: ignore [missing-import]
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
import logging

logger = logging.getLogger(__name__)

class Database:
    client: AsyncIOMotorClient = None
    db = None

db_state = Database()

def connect_to_mongo():
    try:
        db_state.client = AsyncIOMotorClient(settings.MONGODB_URI, serverSelectionTimeoutMS=5000)
        db_state.db = db_state.client[settings.MONGODB_DATABASE]
        logger.info("Connected to MongoDB.")
    except Exception as e:
        logger.error(f"Could not connect to MongoDB: {e}")

def close_mongo_connection():
    if db_state.client:
        db_state.client.close()
        logger.info("Closed MongoDB connection.")

def get_db():
    return db_state.db

async def ping_db() -> bool:
    if db_state.client is None:
        return False
    try:
        await db_state.client.admin.command('ping')
        return True
    except Exception:
        return False
