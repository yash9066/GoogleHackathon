"""
INTENTHELPINGBRIDGE — FastAPI Backend
======================================
Universal intent engine: messy inputs → structured, life-saving actions.
Powered by Google Gemini AI.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models.request_model import UserInput
from models.response_model import StructuredResponse, ExtractedEntities
from services.input_processor import InputProcessor
from services.gemini_service import GeminiService
from services.validation_service import ValidationService
from services.action_engine import ActionEngine

# ── Initialise FastAPI ───────────────────────────────────────────────
app = FastAPI(
    title="INTENTHELPINGBRIDGE",
    description="Gemini-powered universal intent → structured action engine",
    version="1.0.0",
)

# Allow React dev server (Vite default port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Service singletons ──────────────────────────────────────────────
processor = InputProcessor()
gemini = GeminiService()
validator = ValidationService()
action_engine = ActionEngine()


# ── Endpoints ────────────────────────────────────────────────────────
@app.get("/api/health")
def health_check():
    """Simple health check endpoint."""
    return {"status": "ok", "service": "INTENTHELPINGBRIDGE"}


@app.post("/api/analyze", response_model=StructuredResponse)
def analyze(data: UserInput):
    """Full analysis pipeline: process → Gemini → validate → enrich → respond.

    Accepts any combination of text, voice transcript, image (base64),
    and location. Returns a structured JSON response with intent,
    urgency, actions, required services, and confidence score.
    """
    # 1) Combine all inputs into a single prompt
    combined_prompt = processor.combine_inputs(data)

    if combined_prompt == "No input provided.":
        raise HTTPException(status_code=400, detail="At least one input field is required.")

    # 2) Send to Gemini (with optional image)
    image_b64 = data.image_base64 if processor.has_image(data) else None
    image_mime = data.image_mime_type if processor.has_image(data) else None
    raw_result = gemini.analyze(combined_prompt, image_b64, image_mime)

    # 3) Validate & safety-check the output
    validated = validator.validate(raw_result)

    # 4) Enrich with service mappings & emergency numbers
    enriched = action_engine.enrich_actions(validated)

    # 5) Build response model
    entities_raw = enriched.get("extracted_entities", {})
    entities = ExtractedEntities(
        people=entities_raw.get("people", []),
        locations=entities_raw.get("locations", []),
        conditions=entities_raw.get("conditions", []),
        resources=entities_raw.get("resources", []),
        timestamps=entities_raw.get("timestamps", []),
    )

    response = StructuredResponse(
        intent=enriched.get("intent", "general"),
        summary=enriched.get("summary", ""),
        urgency_level=enriched.get("urgency_level", "low"),
        extracted_entities=entities,
        recommended_actions=enriched.get("recommended_actions", []),
        required_services=enriched.get("required_services", []),
        confidence_score=enriched.get("confidence_score", 0.0),
        clarifying_questions=enriched.get("clarifying_questions", []),
    )

    return response


if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
