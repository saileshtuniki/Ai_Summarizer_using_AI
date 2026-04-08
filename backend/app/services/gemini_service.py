"""
Service that wraps calls to the Gemini API.

Keeps external API logic isolated from routers.
"""

from typing import Literal

import google.generativeai as genai

from app.core.config import get_settings

settings = get_settings()

# Configure Gemini client once at import time
genai.configure(api_key=settings.google_api_key)

SummaryLength = Literal["short", "medium", "detailed"]


def build_prompt(text: str, length: SummaryLength) -> str:
    """
    Build a natural-language prompt for Gemini based on desired summary length.
    """
    if length == "short":
        instruction = "Summarize the following text in 1 concise sentence."
    elif length == "medium":
        instruction = "Summarize the following text in 2-3 sentences."
    else:
        instruction = "Summarize the following text in 1 detailed paragraph."

    return f"{instruction}\n\n{text}"


def summarize_text_with_gemini(text: str, length: SummaryLength) -> str:
    """
    Call Gemini 2.5 Flash-Lite to summarize the given text.

    Returns:
        Summary text produced by the model.
    """
    prompt = build_prompt(text, length)
    model = genai.GenerativeModel("gemini-2.5-flash-lite")
    response = model.generate_content(prompt)
    return response.text.strip()
