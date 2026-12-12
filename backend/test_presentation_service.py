
from app.services.presentation_service import generate_presentation
from app.schemas.request import PresentationRequest
from app.schemas.presentation import Presentation

# Mock Gemini response (no API call)
mock_response = """
{
    "title": "Introduction to Artificial Intelligence",
    "theme": "modern",
    "slides": [
        {
            "id": "slide-1",
            "layout": "cover",
            "title": "Introduction to AI",
            "subtitle": "Understanding Artificial Intelligence",
            "content": []
        },
        {
            "id": "slide-2",
            "layout": "content",
            "title": "What is AI?",
            "subtitle": "An introduction",
            "content": [
                "AI enables machines to simulate human intelligence.",
                "It helps machines learn, reason and make decisions."
            ]
        },
        {
            "id": "slide-3",
            "layout": "conclusion",
            "title": "Key Takeaways",
            "subtitle": "The future of AI",
            "content": [
                "AI is transforming industries.",
                "AI assists humans in solving complex problems."
            ]
        }
    ]
}
"""

# Create sample request
request = PresentationRequest(
    topic="Introduction to Artificial Intelligence",
    audience="BCA students",
    slide_count=5,
    tone="professional",
    additional_instructions="Keep the presentation simple and informative."
)

# Mock call_llm so Gemini is never contacted
import app.services.presentation_service as service

service.call_llm = lambda prompt: mock_response

# Run the service
result = generate_presentation(request)

# Verify result
print("----- Test Result -----")
print("Result type:", type(result))
print("Is Pydantic model:", isinstance(result, Presentation))
print("Presentation title:", result.title)
print("Theme:", result.theme)
print("Slides generated:", len(result.slides))

print("\n----- Slide Details -----")
for slide in result.slides:
    print(f"\nID: {slide.id}")
    print(f"Layout: {slide.layout}")
    print(f"Title: {slide.title}")
    print(f"Content: {slide.content}")
