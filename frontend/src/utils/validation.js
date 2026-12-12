/**
 * Form validation utilities aligned with Slider backend Pydantic schemas.
 */

export const SLIDE_COUNT_MIN = 5
export const SLIDE_COUNT_MAX = 15
export const SLIDE_COUNT_DEFAULT = 8

export const TONE_OPTIONS = [
  {
    id: 'Professional',
    label: 'Professional',
    description: 'Polished, structured, executive tone ideal for business and leadership',
  },
  {
    id: 'Educational',
    label: 'Educational',
    description: 'Clear, informative, breakdown of concepts for learning and workshops',
  },
  {
    id: 'Creative',
    label: 'Creative',
    description: 'Expressive, engaging narrative style suited for pitches and storytelling',
  },
  {
    id: 'Simple',
    label: 'Simple',
    description: 'Concise, high-clarity bullet points with minimal jargon',
  },
]

export function validatePresentationForm(formData) {
  const errors = {}

  // Topic validation
  if (!formData.topic || !formData.topic.trim()) {
    errors.topic = 'Please enter a presentation topic.'
  } else if (formData.topic.trim().length < 3) {
    errors.topic = 'Topic must be at least 3 characters long.'
  } else if (formData.topic.trim().length > 200) {
    errors.topic = 'Topic is too long (maximum 200 characters).'
  }

  // Slide count validation
  const count = Number(formData.slide_count)
  if (isNaN(count)) {
    errors.slide_count = 'Slide count must be a number.'
  } else if (count < SLIDE_COUNT_MIN || count > SLIDE_COUNT_MAX) {
    errors.slide_count = `Slide count must be between ${SLIDE_COUNT_MIN} and ${SLIDE_COUNT_MAX} slides.`
  }

  // Audience validation (optional, but if provided sanity check)
  if (formData.audience && formData.audience.length > 150) {
    errors.audience = 'Audience description is too long (maximum 150 characters).'
  }

  // Instructions validation
  if (formData.additional_instructions && formData.additional_instructions.length > 1000) {
    errors.additional_instructions = 'Instructions must be under 1,000 characters.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
