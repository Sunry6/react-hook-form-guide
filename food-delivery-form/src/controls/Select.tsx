import React, { forwardRef } from 'react'
import type { FieldError } from 'react-hook-form'
import type { SelectOptionType } from '../types'

type SelectFieldProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  options: SelectOptionType[]
  error?: FieldError | undefined
}

const Select: React.FC<SelectFieldProps> = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, className, options, ...props }, ref) => {
    return (
      <div className='form-floating'>
        <select className={`form-select ${className}`} {...props} ref={ref}>
          {options.map(option => (
            <option key={option.value} value={typeof option.value === 'string' ? option.value : ''}>
              {typeof option.text === 'string' ? option.text : ''}
            </option>
          ))}
        </select>
        <label>{label}</label>
        {error && <div className='error-feedback'>{error.message}</div>}
      </div>
    )
  }
)

export default Select
