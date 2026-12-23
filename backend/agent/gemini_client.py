import os
import time
from itertools import cycle
from google import genai
from google.genai import types
from dotenv import load_dotenv

# Ensure absolute path for .env loading
current_dir = os.path.dirname(os.path.abspath(__file__))
backend_dir = os.path.dirname(current_dir)
env_path = os.path.join(backend_dir, ".env")
load_dotenv(env_path)

GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

_KEY_ENV_NAMES = (
    *[name for i in range(1, 21) for name in (f"GEMINI_API_KEY_{i}", f"GEMINI_KEY_{i}")],
    "GEMINI_API_KEY",
    "GOOGLE_API_KEY",
)


def get_keys() -> list[str]:
    """Dynamically load deduplicated Gemini API keys from environment."""
    keys: list[str] = []
    for name in _KEY_ENV_NAMES:
        val = (os.getenv(name) or "").strip()
        if val and len(val) > 10 and val not in keys:
            keys.append(val)
    return keys


def get_primary_key() -> str | None:
    """Return the first configured Gemini API key, if any."""
    keys = get_keys()
    return keys[0] if keys else None


def call_gemini(prompt: str) -> str:
    """
    Safe Gemini call using the modern google-genai SDK.
    Rotates across API keys on 429 quota errors.
    """
    keys = get_keys()
    if not keys:
        return f"Error: No valid Gemini API keys found in {env_path}."

    key_cycle = cycle(keys)

    for idx in range(1, len(keys) + 1):
        key = next(key_cycle)
        try:
            client = genai.Client(api_key=key)

            response = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    max_output_tokens=4096,
                    temperature=0.1,
                ),
            )
            return response.text or ""
        except Exception as e:
            err = str(e)
            print(f"Gemini API Error (key #{idx}): {err}")
            if "429" in err or "quota" in err.lower() or "RESOURCE_EXHAUSTED" in err:
                time.sleep(1)
                continue
            raise e

    return "Error: All Gemini API keys exhausted or rate limited."
