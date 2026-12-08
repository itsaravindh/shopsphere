import { useState } from 'react'
import { validate } from '../utils/validation'

/** Small controlled-form helper shared by every form in the app. */
export function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => {
      setValues((current) => ({ ...current, [name]: event.target.value }))
      setErrors((current) => ({ ...current, [name]: '' }))
    },
  })

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault()
    const found = validate(values, schema)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) event.currentTarget.elements[firstInvalid]?.focus()
    else onValid(values)
  }

  return { values, setValues, field, handleSubmit }
}
