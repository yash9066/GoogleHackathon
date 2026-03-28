from pydantic import BaseModel
from typing import Optional


class UserInput(BaseModel):
    """Incoming request model — all fields optional to support any input combo."""

    text: Optional[str] = None
    image_base64: Optional[str] = None      # Base64-encoded image data
    image_mime_type: Optional[str] = None    # e.g. "image/jpeg", "image/png"
    voice_text: Optional[str] = None         # Transcript from Web Speech API
    location: Optional[str] = None           # Free-form location string
