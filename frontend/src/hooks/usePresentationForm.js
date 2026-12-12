import { useState, useCallback } from 'react'
import {
  validatePresentationForm,
  SLIDE_COUNT_DEFAULT,
} from '@/utils/validation'

const INITIAL_VALUES = {
  topic: '',
  audience: '',
  slide_count: SLIDE_COUNT_DEFAULT,
  tone: 'Professional',
  additional_instructions: '',
}

export function usePresentationForm(onSubmit) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = useCallback((field, value) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value }
      return next
    })

    // Clear error for field once edited if touched
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }, [])

  const handleBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }))
      const { errors: newErrors } = validatePresentationForm(values)
      if (newErrors[field]) {
        setErrors((prev) => ({ ...prev, [field]: newErrors[field] }))
      }
    },
    [values]
  )

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setTouched({})
  }, [])

  const applyPreset = useCallback((preset) => {
    setValues((prev) => ({
      ...prev,
      ...preset,
    }))
    setErrors({})
  }, [])

  const handleSubmit = useCallback(
    (e) => {
      if (e) e.preventDefault()

      // Mark all fields as touched
      setTouched({
        topic: true,
        audience: true,
        slide_count: true,
        tone: true,
        additional_instructions: true,
      })

      const { isValid, errors: validationErrors } = validatePresentationForm(values)
      setErrors(validationErrors)

      if (isValid && onSubmit) {
        onSubmit({
          topic: values.topic.trim(),
          audience: values.audience.trim(),
          slide_count: Number(values.slide_count),
          tone: values.tone,
          additional_instructions: values.additional_instructions.trim(),
        })
      }

      return isValid
    },
    [values, onSubmit]
  )

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    applyPreset,
    isValid: Object.keys(errors).length === 0 && values.topic.trim().length >= 3,
  }
}
