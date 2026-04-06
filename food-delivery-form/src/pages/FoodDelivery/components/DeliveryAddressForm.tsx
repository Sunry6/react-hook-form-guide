import type React from 'react'
import TextField from '../../../controls/TextField'
import { useFormContext, useFormState } from 'react-hook-form'
import type { DeliveryAddressFormType } from '../../../types'

const DeliveryAddressForm: React.FC = () => {
  const { register } = useFormContext<{ address: DeliveryAddressFormType }>()

  const { errors } = useFormState<{ address: DeliveryAddressFormType }>({
    name: ['address.streetAddress', 'address.city', 'address.landmark', 'address.state'],
    exact: true,
  })

  return (
    <>
      <div className='text-start fw-bold mt-4 mb-2'>Delivery Address</div>
      <div className='row mb-3'>
        <div className='col'>
          <TextField
            label='Street Address'
            {...register('address.streetAddress', {
              required: {
                value: true,
                message: 'Street address is required',
              },
            })}
            error={errors.address?.streetAddress}
          />
        </div>
        <div className='col'>
          <TextField
            label='City'
            {...register('address.city', {
              required: {
                value: true,
                message: 'City is required',
              },
            })}
            error={errors.address?.city}
          />
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col'>
          <TextField
            label='Landmark'
            {...register('address.landmark', {
              required: {
                value: true,
                message: 'Landmark is required',
              },
            })}
            error={errors.address?.landmark}
          />
        </div>
        <div className='col'>
          <TextField
            label='State'
            {...register('address.state', {
              required: {
                value: true,
                message: 'State is required',
              },
            })}
            error={errors.address?.state}
          />
        </div>
      </div>
    </>
  )
}

export default DeliveryAddressForm
