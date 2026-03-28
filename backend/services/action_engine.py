class ActionEngine:
    """Enriches Gemini's structured output with concrete service mappings.

    Maps intent categories to real-world services and adds contextual
    emergency numbers and resource suggestions.
    """

    # Map each intent to the services typically needed
    SERVICES_MAP: dict[str, list[str]] = {
        "medical":        ["ambulance", "hospital", "doctor"],
        "traffic":        ["police", "tow_truck", "traffic_authority"],
        "disaster":       ["rescue_team", "fire_brigade", "red_cross", "shelter"],
        "fire":           ["fire_brigade", "ambulance"],
        "legal":          ["lawyer", "legal_aid", "police"],
        "mental_health":  ["crisis_hotline", "counselor", "support_group"],
        "violence":       ["police", "ambulance", "shelter", "crisis_hotline"],
        "environmental":  ["environmental_agency", "hazmat_team"],
        "infrastructure": ["municipal_authority", "utility_company", "police"],
        "general":        [],
    }

    # Quick-reference emergency numbers by region (expandable)
    EMERGENCY_NUMBERS: dict[str, str] = {
        "global":  "112",
        "us":      "911",
        "india":   "112 / 108 (ambulance) / 100 (police)",
        "uk":      "999",
        "eu":      "112",
    }

    def enrich_actions(self, data: dict) -> dict:
        """Add required services and emergency context based on intent.

        Args:
            data: Validated structured dict.

        Returns:
            Enriched dict with populated required_services and additional
            emergency guidance in recommended_actions.
        """
        intent = data.get("intent", "general").lower().strip()

        # ── Map intent → services ────────────────────────────────────
        mapped_services = self.SERVICES_MAP.get(intent, [])
        existing_services = data.get("required_services", [])

        # Merge without duplicates, keeping order
        merged: list[str] = list(existing_services)
        for svc in mapped_services:
            if svc not in merged:
                merged.append(svc)
        data["required_services"] = merged

        # ── Add emergency numbers for critical / high urgency ────────
        urgency = data.get("urgency_level", "low")
        if urgency in ("high", "critical"):
            numbers_note = (
                f"📞 Emergency numbers — "
                f"India: {self.EMERGENCY_NUMBERS['india']} | "
                f"US: {self.EMERGENCY_NUMBERS['us']} | "
                f"EU: {self.EMERGENCY_NUMBERS['eu']}"
            )
            actions = data.get("recommended_actions", [])
            if numbers_note not in actions:
                actions.append(numbers_note)
            data["recommended_actions"] = actions

        return data
