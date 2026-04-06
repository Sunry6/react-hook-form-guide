import React, { forwardRef } from 'react'
import type { FieldError } from 'react-hook-form'

type TextFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: FieldError | undefined
}

const TextField: React.FC<TextFieldProps> = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className='form-floating mb-3'>
        <input
          type='text'
          className={`form-control ${className}`}
          placeholder={label}
          {...props}
          ref={ref}
        />
        <label>{label}</label>
        {error && <div className='error-feedback'>{error.message}</div>}
      </div>
    )
  }
)

export default TextField
