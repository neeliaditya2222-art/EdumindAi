from typing import Dict, Any
from app.models.db_models import KnowledgeProfileDB, TopicStatsDB

class NextQuestionService:
    @staticmethod
    def recommend_next_step(profile: KnowledgeProfileDB, current_topic: str, is_correct: bool, misconception_type: str = "NONE") -> Dict[str, Any]:
        """Calculates adaptive difficulty, recommended topic, and pedagogical action."""
        
        topic_stats = profile.topics.get(current_topic, TopicStatsDB())
        mastery = topic_stats.mastery or topic_stats.accuracy
        
        # Rule logic:
        # If student has conceptual error or low mastery (< 50%): Reteach concept, Easy difficulty
        if misconception_type == "CONCEPTUAL_GAP" or (not is_correct and mastery < 50):
            return {
                "recommended_topic": current_topic,
                "recommended_difficulty": "EASY",
                "pedagogy_strategy": "RETEACH_CONCEPT",
                "reason": f"Low mastery ({mastery}%) or conceptual gap detected in {current_topic}. Step-by-step tracing recommended."
            }
        
        # If student made a syntax or careless error on moderate/high mastery: Reinforce, Medium difficulty
        elif not is_correct and mastery >= 50:
            return {
                "recommended_topic": current_topic,
                "recommended_difficulty": "MEDIUM",
                "pedagogy_strategy": "REINFORCE_CONCEPT",
                "reason": f"Student shows solid baseline ({mastery}%) but made a minor {misconception_type.replace('_', ' ').lower()}. Practice medium-level problems."
            }
            
        # If student was correct and mastery >= 80%: Advance to next weak topic or higher difficulty
        elif is_correct and mastery >= 80:
            next_topic = profile.weak_topics[0] if profile.weak_topics and profile.weak_topics[0] != current_topic else "Functions"
            return {
                "recommended_topic": next_topic,
                "recommended_difficulty": "HARD" if mastery >= 90 else "MEDIUM",
                "pedagogy_strategy": "ADVANCE_TOPIC",
                "reason": f"Mastered {current_topic} ({mastery}%). Moving forward to {next_topic}."
            }
            
        # Default fallback
        return {
            "recommended_topic": current_topic,
            "recommended_difficulty": "MEDIUM",
            "pedagogy_strategy": "PRACTICE",
            "reason": f"Continue practice in {current_topic} to consolidate understanding."
        }
