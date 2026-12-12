from pydantic import BaseModel, Field 
from app.schemas.slide import Slide
class Presentation(BaseModel):
    title:str=Field(...)
    theme:str=Field(default="modern")
    slides:list[Slide]=Field(default_factory=list)
    
class SlideRegenerationRequest(BaseModel):
    presentation_title:str
    topic:str
    audience:str
    tone:str="professional"
    additional_instructions:str=""
    slide:Slide