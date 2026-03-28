class ValidationService:
    """Post-processing validation for Gemini's structured output.

    Applies safety-first rules: ensures critical scenarios always include
    emergency guidance, clamps scores, and normalises field types.
    """

    VALID_URGENCY_LEVELS = {"low", "medium", "high", "critical"}

    def validate(self, data: dict) -> dict:
        """Validate and sanitise the structured output dictionary.

        Args:
            data: Raw parsed dict from GeminiService.

        Returns:
            Cleaned, validated dict safe for the frontend.
        """
        # ── Normalise urgency ────────────────────────────────────────
        urgency = data.get("urgency_level", "low").lower().strip()
        if urgency not in self.VALID_URGENCY_LEVELS:
            urgency = "low"
        data["urgency_level"] = urgency

        # ── Clamp confidence score ───────────────────────────────────
        try:
            score = float(data.get("confidence_score", 0.0))
        except (TypeError, ValueError):
            score = 0.0
        data["confidence_score"] = max(0.0, min(1.0, score))

        # ── Safety-first overrides for critical situations ───────────
        if urgency == "critical":
            actions = data.get("recommended_actions", [])
            emergency_msg = "⚠️ Call emergency services (911 / 112) IMMEDIATELY."
            if not actions or actions[0] != emergency_msg:
                actions.insert(0, emergency_msg)
            data["recommended_actions"] = actions

        if urgency in ("high", "critical"):
            services = data.get("required_services", [])
            if not services:
                data["required_services"] = ["emergency_services"]

        # ── Ensure required fields exist ─────────────────────────────
        data.setdefault("intent", "general")
        data.setdefault("summary", "")
        data.setdefault("extracted_entities", {
            "people": [], "locations": [], "conditions": [],
            "resources": [], "timestamps": [],
        })
        data.setdefault("recommended_actions", [])
        data.setdefault("required_services", [])
        data.setdefault("clarifying_questions", [])

        return data
