import React from 'react'
import TextField from '../../../controls/TextField'
import { useFormContext, useFormState } from 'react-hook-form'
import type { FoodDeliveryMasterFormType } from '../../../types'

const FoodDeliveryMaster: React.FC = () => {
  const { register } = useFormContext<FoodDeliveryMasterFormType>()
  const { errors } = useFormState<FoodDeliveryMasterFormType>({
    name: ['orderNo', 'customerName', 'mobile', 'email'],
    exact: true,
  })

  return (
    <>
      <div className='row mb-2'>
        <div className='col'>
          <TextField
            type='text'
            className='form-control'
            label='Order No.'
            disabled
            {...register('orderNo', { required: true })}
            error={errors.orderNo}
          />
        </div>
        <div className='col'>
          <TextField
            type='text'
            className='form-control'
            label='Mobile'
            {...register('mobile', {
              required: {
                value: true,
                message: 'Mobile number is required',
              },
              pattern: {
                value: /^\d{10}$/,
                message: 'Invalid mobile number',
              },
            })}
            error={errors.mobile}
          />
        </div>
      </div>

      <div className='row mb-2'>
        <div className='col'>
          <TextField
            type='text'
            className='form-control'
            label='Customer Name'
            {...register('customerName', {
              required: {
                value: true,
                message: 'Customer name is required',
              },
              minLength: {
                value: 3,
                message: 'Customer name must be at least 3 characters',
              },
            })}
            error={errors.customerName}
          />
        </div>

        <div className='col'>
          <TextField
            type='email'
            className='form-control'
            label='Email'
            {...register('email', {
              required: {
                value: true,
                message: 'Email is required',
              },
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
            error={errors.email}
          />
        </div>
      </div>
    </>
  )
}

export default FoodDeliveryMaster
