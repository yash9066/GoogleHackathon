import json
import base64
import google.generativeai as genai
from config import Config


class GeminiService:
    """Wrapper around the Google Generative AI SDK.

    Handles both text-only and multimodal (text + image) requests,
    returning parsed JSON structured output from Gemini.
    """

    def __init__(self):
        genai.configure(api_key=Config.GEMINI_API_KEY)
        self.model = genai.GenerativeModel(
            model_name=Config.MODEL_NAME,
            system_instruction=Config.SYSTEM_PROMPT,
            generation_config=genai.GenerationConfig(
                max_output_tokens=Config.MAX_TOKENS,
                temperature=0.3,        # Keep outputs focused & consistent
            ),
        )

    def analyze(
        self,
        prompt: str,
        image_base64: str | None = None,
        image_mime_type: str | None = None,
    ) -> dict:
        """Send prompt (and optional image) to Gemini; return parsed JSON dict.

        Args:
            prompt: Combined text prompt from InputProcessor.
            image_base64: Optional base64-encoded image string.
            image_mime_type: MIME type of the image (e.g. "image/jpeg").

        Returns:
            Parsed dict from Gemini's JSON response, or a fallback dict on error.
        """
        try:
            content_parts: list = [prompt]

            # Attach image for multimodal analysis
            if image_base64 and image_mime_type:
                image_bytes = base64.b64decode(image_base64)
                content_parts.append(
                    {"mime_type": image_mime_type, "data": image_bytes}
                )

            response = self.model.generate_content(content_parts)
            return self._parse_response(response.text)

        except Exception as e:
            return self._fallback_response(str(e))

    # ── Private helpers ──────────────────────────────────────────────

    def _parse_response(self, text: str) -> dict:
        """Extract JSON from Gemini's response text."""
        cleaned = text.strip()

        # Strip markdown code fences if present
        if cleaned.startswith("```"):
            lines = cleaned.split("\n")
            # Remove first and last fence lines
            lines = [l for l in lines if not l.strip().startswith("```")]
            cleaned = "\n".join(lines)

        try:
            return json.loads(cleaned)
        except json.JSONDecodeError:
            # Attempt to find JSON object within the text
            start = cleaned.find("{")
            end = cleaned.rfind("}") + 1
            if start != -1 and end > start:
                try:
                    return json.loads(cleaned[start:end])
                except json.JSONDecodeError:
                    pass

            return self._fallback_response(
                "Could not parse AI response into structured JSON."
            )

    def _fallback_response(self, error_msg: str) -> dict:
        """Return a safe default when parsing or API call fails."""
        return {
            "intent": "general",
            "summary": f"Analysis could not be completed: {error_msg}",
            "urgency_level": "low",
            "extracted_entities": {
                "people": [],
                "locations": [],
                "conditions": [],
                "resources": [],
                "timestamps": [],
            },
            "recommended_actions": [
                "Please try again with more details.",
                "If this is an emergency, call local emergency services immediately.",
            ],
            "required_services": [],
            "confidence_score": 0.0,
            "clarifying_questions": [
                "Could you provide more context about your situation?"
            ],
        }
