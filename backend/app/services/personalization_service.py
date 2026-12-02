from typing import Dict, Any, List, Optional
from datetime import datetime
from app.models.db_models import KnowledgeProfileDB, MisconceptionRecordDB, TopicStatsDB

class PersonalizationService:
    @staticmethod
    def build_gemini_context(profile: KnowledgeProfileDB, question: str, student_answer: str, correct_answer: str, topic: str, difficulty: str, requested_style: Optional[str] = None) -> Dict[str, Any]:
        """Builds a tight, highly relevant context object for Gemini personalization."""
        
        # Determine explanation style
        style = requested_style or profile.preferred_explanation_style or "STEP_BY_STEP"
        
        # Get active misconceptions for this topic
        topic_misconceptions = [m.type for m in profile.misconceptions if m.topic == topic and not m.resolved]
        
        # Recent mastery summary
        topic_info = profile.topics.get(topic, TopicStatsDB())
        
        return {
            "student_id": profile.student_id,
            "overall_mastery": profile.overall_mastery,
            "topic_mastery": topic_info.mastery,
            "topic_accuracy": topic_info.accuracy,
            "recent_accuracy": profile.recent_accuracy,
            "learning_velocity": profile.learning_velocity,
            "weak_topics": profile.weak_topics,
            "recently_mastered_topics": profile.recently_mastered_topics,
            "topic_unresolved_misconceptions": topic_misconceptions,
            "explanation_style_preference": style,
            "question": question,
            "topic": topic,
            "difficulty": difficulty,
            "student_answer": student_answer,
            "correct_answer": correct_answer
        }

    @staticmethod
    def update_misconceptions(profile: KnowledgeProfileDB, topic: str, misconception_type: str, is_correct: bool) -> KnowledgeProfileDB:
        """Updates misconception frequency and status dynamically based on answer correctness."""
        now = datetime.utcnow().isoformat()
        
        if is_correct:
            # Mark existing misconceptions for this topic as improving / resolved
            for m in profile.misconceptions:
                if m.topic == topic and not m.resolved:
                    m.recent_occurrences = max(0, m.recent_occurrences - 1)
                    if m.recent_occurrences == 0:
                        m.resolved = True
        else:
            if misconception_type and misconception_type != "NONE":
                found = False
                for m in profile.misconceptions:
                    if m.type == misconception_type and m.topic == topic:
                        m.frequency += 1
                        m.recent_occurrences += 1
                        m.resolved = False
                        m.last_seen = now
                        found = True
                        break
                
                if not found:
                    profile.misconceptions.append(
                        MisconceptionRecordDB(
                            type=misconception_type,
                            topic=topic,
                            frequency=1,
                            recent_occurrences=1,
                            resolved=False,
                            last_seen=now
                        )
                    )
        
        profile.updated_at = now
        return profile
