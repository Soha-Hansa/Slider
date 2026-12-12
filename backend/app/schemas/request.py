from pydantic import BaseModel,Field 
class PresentationRequest(BaseModel):
    topic:str=Field(...,min_length=3)
    audience:str
    slide_count:int=Field(...,ge=5,le=15)
    tone:str=Field(default="professional")
    additional_instructions:str=Field(default="")
    
