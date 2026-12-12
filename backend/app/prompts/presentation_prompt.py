
def build_presentation_prompt(request):
    topic=request.topic
    audience=request.audience
    slide_count=request.slide_count
    tone=request.tone
    instructions=request.additional_instructions
    
    prompt=f"""
    Role: Act as an expert presentation designer and content strategist
    Use this information 
    topic:{topic}
    audience:{audience}
    slide_count:{slide_count}
    tone:{tone}
    instructions:{instructions}
    
    Instructions:
    create a logical flow consisting of: Introduction - main content- conclusion 
    
    Choose layouts based on the content 
    cover -> opening slide 
    content-> normal information slide 
    cards-> grouped concepts or categories 
    comparison-> compare two things 
    quote-> important quotation or key statement 
    conclusion-> final summary or takeaway 
    
    Whose what is appropriate for the content not every layout on every ppt
    supported layout names are:
        cover, content, cards, comparison, quote, conclusion
    content rules:
    Concise, informative , presentation-ready bullet points
    
    Things to keep in mind while content generation:
    avoid unnecessary long paragraphs 
    make slides presentation friendly not document like 
    use appropriate layout based on the content 
    generate content that matches the specified audience and tone 
    return structured JSON data not normal text.
    
    expected ourput format strictly in json :
    Return exactly one JSON object.
    Follow the presentation structure:
    {{
        "title": "Presentation Title",
        "theme": "modern",
        "slides": []
    }}
    Every slide must follow the Slide structure :
    {{
        "id": "slide-1",
        "layout": "cover",
        "title": "Introduction to Artificial Intelligence",
        "subtitle": "Understanding the technology shaping our future",
        "content": []
    }}
     
    
    Content must be an array of strings.
    layout must use only the layouts we support.
    Do not add Markdown code fences around JSON.
    Generate exactly the requested number of slides.
    """
    return prompt

def build_slide_regeneration_prompt(request):
    slide = request.slide

    prompt = f"""
    Role: Act as an expert presentation designer and content strategist.

    Presentation context:
    Title: {request.presentation_title}
    Topic: {request.topic}
    Audience: {request.audience}
    Tone: {request.tone}
    Additional instructions: {request.additional_instructions}

    Existing slide:
    Layout: {slide.layout}
    Title: {slide.title}
    Subtitle: {slide.subtitle}
    Content: {slide.content}

    Instructions:
    1. Regenerate only the provided slide.
    2. Preserve its original layout: {slide.layout}.
    3. Improve clarity, accuracy, engagement and presentation quality.
    4. Keep content concise and presentation-friendly.
    5. Maintain consistency with the presentation topic and audience.
    6. Do not repeat the same information unnecessarily.
    7. Return exactly one JSON object.

    Expected JSON format:
    {{
        "title": "Regenerated slide title",
        "subtitle": "Relevant subtitle",
        "content": ["Point 1", "Point 2", "Point 3"]
    }}

    Content must be an array of strings.
    Do not include Markdown code fences.
    Do not return any explanation outside JSON.
    """

    return prompt