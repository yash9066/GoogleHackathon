from pydantic import BaseModel
from typing import List, Dict, Any, Optional


class ExtractedEntities(BaseModel):
    """Entities pulled from the input by Gemini."""

    people: List[str] = []
    locations: List[str] = []
    conditions: List[str] = []
    resources: List[str] = []
    timestamps: List[str] = []


class StructuredResponse(BaseModel):
    """Final structured response returned to the frontend."""

    intent: str = "general"
    summary: str = ""
    urgency_level: str = "low"              # low | medium | high | critical
    extracted_entities: ExtractedEntities = ExtractedEntities()
    recommended_actions: List[str] = []
    required_services: List[str] = []
    confidence_score: float = 0.0
    clarifying_questions: List[str] = []
