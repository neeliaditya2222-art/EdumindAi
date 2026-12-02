from datetime import datetime
from app.models.db_models import KnowledgeProfileDB, LearningPathDB, LearningPathNodeDB
from typing import List

# A defined curriculum order for Python
CURRICULUM_ORDER = [
    "Variables & Data Types",
    "Basic Operators",
    "Strings & Manipulation",
    "Control Flow (If/Else)",
    "Python Loops",
    "Functions",
    "Lists & Dictionaries",
    "Error Handling"
]

class LearningPathService:
    @staticmethod
    def generate_path(profile: KnowledgeProfileDB) -> LearningPathDB:
        path = LearningPathDB(student_id=profile.student_id, updated_at=datetime.utcnow().isoformat())
        
        found_current = False
        
        for topic in CURRICULUM_ORDER:
            stats = profile.topics.get(topic)
            
            node = LearningPathNodeDB(
                topic=topic,
                status="LOCKED",
                progress=0
            )
            
            if stats:
                node.progress = stats.mastery
                if stats.status == "MASTERED":
                    node.status = "COMPLETED"
                else:
                    if not found_current:
                        node.status = "CURRENT"
                        found_current = True
                    else:
                        node.status = "NEXT"
            else:
                if not found_current:
                    node.status = "CURRENT"
                    found_current = True
                    
            path.topics.append(node)
            
        return path
