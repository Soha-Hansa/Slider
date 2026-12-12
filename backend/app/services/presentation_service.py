from app.prompts.presentation_prompt import build_presentation_prompt,build_slide_regeneration_prompt
from app.services.ai_service import call_llm
from app.utils.json_parser import  parse_json_response
from app.schemas.presentation import Presentation
from app.schemas.slide import Slide

def generate_presentation(request):
    try:
        prompt=build_presentation_prompt(request)
        response=call_llm(prompt)
        result=parse_json_response(response)
        presentation=Presentation.model_validate(result)
        return presentation
    except Exception as e:
        raise RuntimeError(
            f"Presentation generation failed: {str(e)}"
            )from e
        
def regenerate_presentation(request):
    try:
        prompt=build_slide_regeneration_prompt(request)
        response=call_llm(prompt)
        result=parse_json_response(response)
        
        regenerated_slide={
            **request.slide.model_dump(),
            **result
        }
        
        return Slide.model_validate(regenerated_slide)
    except Exception as e:
        raise RuntimeError(
            f"Slide regeneration failed:{str(e)}"
        ) from e