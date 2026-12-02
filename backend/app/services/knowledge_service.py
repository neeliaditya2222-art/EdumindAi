from datetime import datetime
from app.models.db_models import KnowledgeProfileDB, TopicStatsDB
from typing import Dict

class KnowledgeService:
    @staticmethod
    def calculate_topic_status(accuracy: int, attempted: int) -> str:
        if attempted < 2:
            return "NEEDS_PRACTICE"
        if accuracy >= 80:
            return "MASTERED"
        if accuracy >= 60:
            return "DEVELOPING"
        return "WEAK"

    @staticmethod
    def calculate_mastery(accuracy: int) -> int:
        return min(max(accuracy, 0), 100)
        
    @staticmethod
    def update_profile(profile: KnowledgeProfileDB, topic: str, is_correct: bool) -> KnowledgeProfileDB:
        # Initialize if not exists
        if topic not in profile.topics:
            profile.topics[topic] = TopicStatsDB()
            
        stats = profile.topics[topic]
        
        # Update metrics
        stats.attempted += 1
        if is_correct:
            stats.correct += 1
            
        stats.accuracy = round((stats.correct / stats.attempted) * 100)
        stats.mastery = KnowledgeService.calculate_mastery(stats.accuracy)
        stats.status = KnowledgeService.calculate_topic_status(stats.accuracy, stats.attempted)
        
        # Determine weak topics
        profile.weak_topics = [
            t for t, s in profile.topics.items() 
            if s.status == "WEAK"
        ]
        
        # Overall mastery
        if profile.topics:
            total_mastery = sum(s.mastery for s in profile.topics.values())
            profile.overall_mastery = round(total_mastery / len(profile.topics))
            
        profile.updated_at = datetime.utcnow().isoformat()
        return profile
