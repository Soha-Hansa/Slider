from app.utils.json_parser import parse_json_response
import json

# ----------------------------
# Test 1: Valid JSON response
# ----------------------------

valid_response = """
{
    "title": "Introduction to AI",
    "theme": "modern",
    "slides": [
        {
            "id": "slide-1",
            "layout": "cover",
            "title": "Introduction to AI",
            "subtitle": "Understanding Artificial Intelligence",
            "content": []
        }
    ]
}
"""

print("---- Test 1: Valid JSON ----")

result = parse_json_response(valid_response)

print("Parsed result:")
print(result)

print("\nResult type:", type(result))
print("Title:", result["title"])
print("Number of slides:", len(result["slides"]))


# ----------------------------
# Test 2: Invalid JSON response
# ----------------------------

invalid_response = """
{
    "title": "Introduction to AI",
    "theme": "modern",
    "slides": [
        {
            "id": "slide-1",
            "layout": "cover",
            "title": "Introduction to AI",
            "content": []
        }
    ]
"""

print("\n---- Test 2: Invalid JSON ----")

try:
    result = parse_json_response(invalid_response)
    print(result)

except json.JSONDecodeError as e:
    print("JSON parsing failed!")
    print("Error:", e)