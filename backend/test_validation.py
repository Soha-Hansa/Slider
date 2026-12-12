
from pydantic import ValidationError
from app.schemas.request import PresentationRequest

try:
    request = PresentationRequest(
        topic="AI",
        audience="College students",
        slide_count=2
    )
    
    print(request)

except ValidationError as e:
    print("Validation failed!")
    print(e)
