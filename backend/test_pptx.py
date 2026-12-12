from app.services.pptx_service import create_pptx
from app.schemas.presentation import Presentation

# Temporary mock data for testing
mock_data = {
    "title": "Healthcare Technology",
    "theme": "modern",
    "slides": [
        {
            "id": "1",
            "layout": "cover",
            "title": "Healthcare Technology",
            "subtitle": "Testing PPTX Export"
        },
        {
            "id": "2",
            "layout": "content",
            "title": "Introduction",
            "content": [
                "Healthcare is evolving",
                "AI improves medical analysis",
                "Technology supports doctors"
            ]
        },
        {
            "id": "3",
            "layout": "cards",
            "title": "Key Benefits",
            "content": [
                "Faster Diagnosis",
                "Better Accuracy",
                "Personalized Care"
            ]
        },
        {
            "id": "4",
            "layout": "comparison",
            "title": "Traditional vs AI Healthcare",
            "subtitle": "Comparing approaches",
            "content": [
                "Traditional: Manual analysis | AI: Automated analysis",
                "Traditional: Reactive treatment | AI: Predictive analysis",
                "Traditional: General plans | AI: Personalized plans",
                "Traditional: Slow processing | AI: Rapid processing"
            ]
        },
        {
            "id": "5",
            "layout": "quote",
            "title": "A Thought",
            "content": [
                "Technology should empower people, not replace them."
            ]
        },
        {
            "id": "6",
            "layout": "conclusion",
            "title": "Conclusion",
            "content": [
                "AI improves healthcare efficiency",
                "Doctors remain essential",
                "The future is data-driven"
            ]
        }
    ]
}

presentation = Presentation.model_validate(mock_data)

pptx_file = create_pptx(presentation)

with open("test_presentation.pptx", "wb") as file:
    file.write(pptx_file.getvalue())

print("PPTX generated successfully!")