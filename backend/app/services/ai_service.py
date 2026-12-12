import os
from pathlib import Path
from dotenv import load_dotenv
from google import genai 

load_dotenv(Path(__file__).resolve().parents[2] / ".env")

api_key=os.getenv("GEMINI_API_KEY")
client=genai.Client(api_key=api_key)

def call_llm(prompt:str):
    response=client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt
    )
    return response.text