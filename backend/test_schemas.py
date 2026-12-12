
from app.schemas.presentation  import Presentation

presentation = Presentation(
    title="Introduction to Artificial Intelligence",
    theme="modern",
    slides=[
        {
            "id": "slide-1",
            "layout": "cover",
            "title": "Introduction to AI",
            "subtitle": "Understanding the future of intelligence",
            "content": []
        },
        {
            "id": "slide-2",
            "layout": "content",
            "title": "What is Artificial Intelligence?",
            "subtitle": "An introduction to AI",
            "content": [
                "AI enables machines to simulate human intelligence.",
                "It allows machines to learn, reason and solve problems.",
                "AI is used in many industries today."
            ]
        },
        {
            "id": "slide-3",
            "layout": "cards",
            "title": "Applications of AI",
            "subtitle": "AI in the real world",
            "content": [
                "Healthcare – Disease detection and medical diagnosis",
                "Education – Personalized learning",
                "Finance – Fraud detection",
                "Transportation – Autonomous vehicles"
            ]
        }
    ]
)

# 1. Print the Pydantic object
print("\n--- Pydantic Object ---")
print(presentation)

# 2. Convert to Python dictionary
print("\n--- Python Dictionary ---")
print(presentation.model_dump())

# 3. Convert to JSON
print("\n--- JSON Output ---")
print(presentation.model_dump_json(indent=2))
