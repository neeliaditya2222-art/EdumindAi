# Deterministic Academic Learning Path & Adaptive Engine
from datetime import datetime, timedelta
from typing import Dict, List, Any, Optional
from app.data.course_data import COURSE_CS101

class MasteryState:
    LOCKED = "LOCKED"
    NOT_STARTED = "NOT_STARTED"
    IN_PROGRESS = "IN_PROGRESS"
    NEEDS_REVIEW = "NEEDS_REVIEW"        # 0-39%
    DEVELOPING = "DEVELOPING"            # 40-59%
    ALMOST_MASTERED = "ALMOST_MASTERED"  # 60-74%
    PROFICIENT = "PROFICIENT"            # 75-84%
    MASTERED = "MASTERED"                # 85-100%
    MASTERED_DIAGNOSTIC = "MASTERED_DIAGNOSTIC"

def get_mastery_state(score: float) -> str:
    """Deterministic score to state mapper."""
    if score >= 85:
        return MasteryState.MASTERED
    elif score >= 75:
        return MasteryState.PROFICIENT
    elif score >= 60:
        return MasteryState.ALMOST_MASTERED
    elif score >= 40:
        return MasteryState.DEVELOPING
    else:
        return MasteryState.NEEDS_REVIEW

class LearningPathEngine:
    @staticmethod
    def calculate_composite_mastery(
        recent_accuracy: float,
        historical_accuracy: float,
        difficulty_weight: float = 1.0,
        misconception_count: int = 0,
        improvement_trend: float = 0.0
    ) -> Dict[str, Any]:
        """
        Calculates multi-signal mastery percentage and state.
        Signals:
        - Recent accuracy (40%)
        - Historical accuracy (25%)
        - Question difficulty multiplier (15%)
        - Misconception penalty (10%)
        - Improvement trend (10%)
        """
        raw_score = (
            (recent_accuracy * 0.40) +
            (historical_accuracy * 0.25) +
            (min(100.0, recent_accuracy * difficulty_weight) * 0.15) +
            (max(0.0, 100.0 - (misconception_count * 15)) * 0.10) +
            (min(100.0, max(0.0, 50.0 + (improvement_trend * 10))) * 0.10)
        )
        
        final_percentage = round(min(100.0, max(0.0, raw_score)))
        state = get_mastery_state(final_percentage)
        
        return {
            "mastery_percentage": final_percentage,
            "state": state,
            "recent_accuracy": round(recent_accuracy),
            "misconceptions_penalty": misconception_count * 15,
            "calculated_at": datetime.utcnow().isoformat()
        }

    @staticmethod
    def process_diagnostic(diagnostic_answers: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Processes diagnostic assessment results across course topics.
        Generates knowledge profile, identifies skipped topics, and determines starting point.
        """
        topic_scores: Dict[str, List[bool]] = {}
        for ans in diagnostic_answers:
            topic = ans.get("topic", "General")
            is_corr = bool(ans.get("is_correct", False))
            if topic not in topic_scores:
                topic_scores[topic] = []
            topic_scores[topic].append(is_corr)

        knowledge_profile = {}
        skipped_topics = []
        starting_unit = "unit-1"
        starting_module = "mod-1-1"

        all_units = COURSE_CS101["units"]
        
        for unit in all_units:
            unit_title = unit["title"]
            for mod in unit["modules"]:
                mod_title = mod["title"]
                # Match topic in diagnostic
                matches = [v for k, v in topic_scores.items() if k.lower() in mod_title.lower() or mod_title.lower() in k.lower()]
                if matches:
                    flat = [item for sub in matches for item in sub]
                    acc = round((sum(flat) / len(flat)) * 100) if flat else 0
                else:
                    acc = 0

                state = get_mastery_state(acc)
                if acc >= 80:
                    state = MasteryState.MASTERED_DIAGNOSTIC
                    skipped_topics.append({
                        "unit_id": unit["id"],
                        "module_id": mod["id"],
                        "title": mod_title,
                        "accuracy": acc,
                        "reason": "Mastered via Diagnostic Assessment"
                    })

                knowledge_profile[mod["id"]] = {
                    "module_id": mod["id"],
                    "title": mod_title,
                    "accuracy": acc,
                    "state": state,
                    "mastered_via_diagnostic": acc >= 80
                }

        # Determine first un-mastered module as starting point
        found_start = False
        for unit in all_units:
            for mod in unit["modules"]:
                prof = knowledge_profile.get(mod["id"], {})
                if prof.get("state") not in [MasteryState.MASTERED, MasteryState.MASTERED_DIAGNOSTIC]:
                    starting_unit = unit["id"]
                    starting_module = mod["id"]
                    found_start = True
                    break
            if found_start:
                break

        return {
            "diagnostic_completed": True,
            "completed_at": datetime.utcnow().isoformat(),
            "knowledge_profile": knowledge_profile,
            "skipped_topics": skipped_topics,
            "starting_unit": starting_unit,
            "starting_module": starting_module,
            "recommendation": f"Based on your diagnostic assessment, you can skip {len(skipped_topics)} introductory topics and start at {starting_module}." if skipped_topics else "Diagnostic complete! Starting from Unit 1 Fundamentals."
        }

    @staticmethod
    def evaluate_quiz_submission(
        quiz_id: str,
        student_answers: List[Dict[str, Any]],
        current_mastery: float = 50.0
    ) -> Dict[str, Any]:
        """
        Evaluates formative quiz performance and decides next pathway step:
        - Score >= 85%: PASS -> Progress to next topic/module.
        - Score 60-84%: DEVELOPING -> Progress with optional practice.
        - Score < 60%: FAIL -> Trigger Remediation Pathway.
        """
        total = len(student_answers)
        correct_count = sum(1 for a in student_answers if a.get("is_correct"))
        score_pct = round((correct_count / total) * 100) if total > 0 else 0

        # Misconception detection
        misconceptions = [a.get("misconception") for a in student_answers if not a.get("is_correct") and a.get("misconception")]

        comp = LearningPathEngine.calculate_composite_mastery(
            recent_accuracy=score_pct,
            historical_accuracy=current_mastery,
            misconception_count=len(misconceptions)
        )

        needs_remediation = score_pct < 60
        needs_practice = 60 <= score_pct < 85

        if needs_remediation:
            next_action = "REMEDIATION"
            action_message = f"Quiz Score: {score_pct}%. Loop/Concept execution is developing. Recommended Remediation Pathway activated."
        elif needs_practice:
            next_action = "TARGETED_PRACTICE"
            action_message = f"Quiz Score: {score_pct}%. Good effort! 3 targeted practice questions will lock in mastery before advancing."
        else:
            next_action = "PROGRESS"
            action_message = f"Quiz Score: {score_pct}%. Excellent! Topic Mastered. Advancing to next module."

        return {
            "quiz_id": quiz_id,
            "score": score_pct,
            "correct_count": correct_count,
            "total_questions": total,
            "mastery_percentage": comp["mastery_percentage"],
            "mastery_state": comp["state"],
            "needs_remediation": needs_remediation,
            "needs_practice": needs_practice,
            "next_action": next_action,
            "action_message": action_message,
            "detected_misconceptions": list(set(misconceptions))
        }

    @staticmethod
    def get_remediation_plan(module_id: str, topic_title: str, misconception: str) -> Dict[str, Any]:
        """Generates structured 6-step remediation plan."""
        return {
            "module_id": module_id,
            "topic_title": topic_title,
            "detected_misconception": misconception or "Concept Execution Gap",
            "steps": [
                {
                    "step_number": 1,
                    "title": "Remedial Targeted Lesson",
                    "content": f"Deep dive review on {topic_title} focusing on common pitfalls and variable state tracing."
                },
                {
                    "step_number": 2,
                    "title": "Worked Code Example",
                    "content": "Step-by-step code trace with highlighted memory execution states."
                },
                {
                    "step_number": 3,
                    "title": "Guided Practice Exercise",
                    "content": "Interactive prompt with hint assistance."
                },
                {
                    "step_number": 4,
                    "title": "3 Targeted Practice Questions",
                    "content": "Focused questions addressing the specific misconception."
                },
                {
                    "step_number": 5,
                    "title": "Mini Reassessment",
                    "content": "Short 3-question evaluation to measure recovery."
                },
                {
                    "step_number": 6,
                    "title": "Re-evaluation & Pathway Unlock",
                    "content": "Return to main curriculum upon achieving 75%+ on reassessment."
                }
            ]
        }

    @staticmethod
    def check_spaced_review(mastered_topics: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Checks if any mastered topic is due for spaced review.
        Intervals: 7 days, 14 days, 30 days post-mastery.
        """
        now = datetime.utcnow()
        due_reviews = []

        for item in mastered_topics:
            last_mastered_str = item.get("mastered_at")
            if not last_mastered_str:
                continue
            try:
                last_dt = datetime.fromisoformat(last_mastered_str.replace("Z", ""))
                days_since = (now - last_dt).days
                
                if days_since in [7, 14, 30] or (days_since > 30 and item.get("review_pending", False)):
                    due_reviews.append({
                        "topic_id": item.get("topic_id"),
                        "title": item.get("title"),
                        "days_since_mastery": days_since,
                        "recommendation": f"Spaced Review recommended ({days_since} days since mastery)."
                    })
            except Exception:
                continue

        return due_reviews

    @staticmethod
    def compute_next_learning_action(
        current_unit: str,
        current_module: str,
        knowledge_profile: Dict[str, Any],
        remediation_active: bool = False,
        active_remediation_topic: Optional[str] = None
    ) -> Dict[str, Any]:
        """Calculates the single Next Best Learning Action for the student."""
        if remediation_active and active_remediation_topic:
            return {
                "type": "REMEDIATION",
                "title": f"Complete Remediation: {active_remediation_topic}",
                "description": f"Targeted practice to resolve misconception in {active_remediation_topic}.",
                "badge": "REMEDIATION REQUIRED",
                "action_url": "/learning-path?action=remediation",
                "button_text": "Start Remediation"
            }

        # Check for un-submitted unit assessment
        unit_info = next((u for u in COURSE_CS101["units"] if u["id"] == current_unit), None)
        if unit_info:
            all_mods_mastered = all(
                knowledge_profile.get(m["id"], {}).get("state") in [MasteryState.MASTERED, MasteryState.PROFICIENT, MasteryState.MASTERED_DIAGNOSTIC]
                for m in unit_info["modules"]
            )
            if all_mods_mastered:
                return {
                    "type": "UNIT_ASSESSMENT",
                    "title": f"Take {unit_info['title']} Assessment",
                    "description": f"All modules in Unit {unit_info['unit_number']} completed. Prove mastery on the Unit Exam!",
                    "badge": "UNIT EXAM READY",
                    "action_url": f"/assessment?type=unit&unit_id={current_unit}",
                    "button_text": "Begin Unit Exam"
                }

        # Default continue lesson/module
        mod_info = None
        if unit_info:
            mod_info = next((m for m in unit_info["modules"] if m["id"] == current_module), None)

        title = mod_info["title"] if mod_info else "Python Fundamentals"
        return {
            "type": "LESSON",
            "title": f"Continue: {title}",
            "description": f"Next step in Unit {unit_info['unit_number'] if unit_info else 1} curriculum.",
            "badge": "RECOMMENDED NEXT STEP",
            "action_url": f"/learning-path?unit={current_unit}&module={current_module}",
            "button_text": "Continue Learning"
        }
