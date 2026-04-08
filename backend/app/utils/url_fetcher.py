"""
Utility for fetching and extracting main text content from a URL.
"""

from typing import Optional

import httpx
from bs4 import BeautifulSoup


async def fetch_url_content(url: str) -> Optional[str]:
    """
    Fetch HTML content from a URL and extract main text.

    This is a simple heuristic using <p> tags; good enough for a portfolio project.
    """
    headers = {"User-Agent": "Mozilla/5.0 (compatible; AI-Summarizer/1.0)"}
    async with httpx.AsyncClient(timeout=10.0) as client:
        resp = await client.get(url, headers=headers)
        resp.raise_for_status()
        html = resp.text

    soup = BeautifulSoup(html, "html.parser")
    paragraphs = [p.get_text(strip=True) for p in soup.find_all("p")]
    text = "\n".join(paragraphs)
    # Return None if we got almost nothing
    return text if len(text) > 200 else None
