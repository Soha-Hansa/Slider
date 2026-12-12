from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from app.schemas.request import PresentationRequest
from app.schemas.presentation import Presentation
from app.schemas.presentation import SlideRegenerationRequest
from app.services.presentation_service import generate_presentation,regenerate_presentation
from app.schemas.slide import Slide
from app.services.pptx_service import create_pptx
router=APIRouter()
@router.post("/generate",response_model=Presentation)

def generate(request:PresentationRequest):
    response=generate_presentation(request)
    return response

@router.post("/regenerate-slide",response_model=Slide)
def regenerate(request:SlideRegenerationRequest):
    response=regenerate_presentation(request)
    return response 

@router.post("/export")
def export_presentation(presentation:Presentation):
    pptx_file=create_pptx(presentation)
    return StreamingResponse(
        pptx_file,
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        headers={
            "Content-Disposition":'attachment; filename="slider_presentation.pptx"'
        }
    )