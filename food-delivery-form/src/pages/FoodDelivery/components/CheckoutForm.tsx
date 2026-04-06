import React from 'react'
import type { CheckoutFormType, SelectOptionType } from '../../../types'
import Select from '../../../controls/Select'
import { useFormContext, useFormState } from 'react-hook-form'

const paymentOptions: SelectOptionType[] = [
  { value: '', text: 'Select payment method' },
  { value: 'online', text: 'Online' },
  { value: 'cod', text: 'Cash On Delivery' },
]

const deliveryInOptions: SelectOptionType[] = [
  { value: '', text: 'Select delivery time' },
  { value: '30', text: '30 minutes' },
  { value: '60', text: '1 hour' },
  { value: '120', text: '2 hours' },
]

const CheckoutForm: React.FC = () => {
  const { register } = useFormContext<CheckoutFormType>()

  const { errors } = useFormState<CheckoutFormType>({
    name: ['paymentMethod', 'deliveryIn'],
    exact: true,
  })

  return (
    <>
      <div className='text-start fw-bold mt-4 mb-2'>Checkout Details</div>
      <div className='row mb-2'>
        <div className='col'>
          <Select
            label='Payment Method'
            {...register('paymentMethod', {
              required: {
                value: true,
                message: 'Payment method is required',
              },
            })}
            error={errors.paymentMethod}
            options={paymentOptions}
          />
        </div>
        <div className='col'>
          <Select
            label='Delivery Time'
            {...register('deliveryIn', {
              required: {
                value: true,
                message: 'Delivery time is required',
              },
            })}
            error={errors.deliveryIn}
            options={deliveryInOptions}
          />
        </div>
      </div>
    </>
  )
}

export default CheckoutForm
