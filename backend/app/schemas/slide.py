from pydantic import BaseModel, ConfigDict, Field
from typing import Optional


class TextFormatting(BaseModel):
    model_config = ConfigDict(extra="ignore")

    bold: Optional[bool] = None
    italic: Optional[bool] = None
    fontSize: Optional[float] = None
    align: Optional[str] = None
    color: Optional[str] = None


class SlideFormatting(BaseModel):
    model_config = ConfigDict(extra="ignore")

    title: Optional[TextFormatting] = None
    subtitle: Optional[TextFormatting] = None
    content: Optional[list[Optional[TextFormatting]]] = None


class Slide(BaseModel):
    id: str = Field(...)
    layout: str = Field(...)
    title: str = Field(...)
    subtitle: Optional[str] = None
    content: list[str] = Field(default_factory=list)
    formatting: Optional[SlideFormatting] = None
