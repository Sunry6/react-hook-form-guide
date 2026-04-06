import React from 'react'
import { useFormState, type Control } from 'react-hook-form'
import type { FoodDeliveryFormType } from '../types'

type SubmitButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isSubmitting?: boolean
  control?: Control<FoodDeliveryFormType, unknown>
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ control, ...props }) => {
  const { isSubmitting } = useFormState({ control })

  return (
    <div className='d-flex justify-content-center'>
      <button type='submit' className='btn btn-primary' disabled={isSubmitting} {...props}>
        {!isSubmitting || (
          <span className='spinner-border spinner-border-sm' aria-hidden='true'></span>
        )}
        <span role='status'>Submit</span>
      </button>
    </div>
  )
}

export default SubmitButton
