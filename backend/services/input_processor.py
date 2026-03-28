from models.request_model import UserInput


class InputProcessor:
    """Combines heterogeneous user inputs into a unified prompt string.

    Handles text, voice transcripts, image references, and location context
    to produce a single coherent prompt for Gemini analysis.
    """

    def combine_inputs(self, data: UserInput) -> str:
        """Merge all input sources into one prompt string."""
        parts: list[str] = []

        if data.text:
            parts.append(f"[Text Input]\n{data.text}")

        if data.voice_text:
            parts.append(f"[Voice Transcript]\n{data.voice_text}")

        if data.location:
            parts.append(f"[Location Context]\n{data.location}")

        if data.image_base64:
            parts.append("[Image Attached — analyze the attached image for context]")

        if not parts:
            return "No input provided."

        return "\n\n".join(parts)

    def has_image(self, data: UserInput) -> bool:
        """Check whether the request includes image data."""
        return bool(data.image_base64 and data.image_mime_type)
