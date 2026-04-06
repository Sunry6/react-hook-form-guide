import { FormProvider, useForm, type FieldErrors, type UseFormReturn } from 'react-hook-form'
import React, { useState } from 'react'
import RenderCount from '../../hooks/useRenderCount'
import CheckoutForm from './components/CheckoutForm'
import type { FoodDeliveryFormType } from '../../types'
import DeliveryAddressForm from './components/DeliveryAddressForm'
import FoodDeliveryMaster from './components/FoodDeliveryMaster'
import SubmitButton from '../../controls/SubmitButton'

const FoodDeliveryForm: React.FC = () => {
  const [orderNo] = useState(() => Date.now())

  const methods: UseFormReturn<FoodDeliveryFormType> = useForm<FoodDeliveryFormType>({
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      orderNo: orderNo,
      customerName: '',
      mobile: '',
      email: '',
      paymentMethod: '',
      deliveryIn: '',
      address: {
        streetAddress: '',
        landmark: '',
        city: '',
        state: '',
      },
    },
  })

  const onSubmit = async (data: FoodDeliveryFormType) => {
    return await new Promise(resolve => {
      setTimeout(() => {
        resolve(data)
      }, 3000)
    }).then(data => {
      console.log('Form submitted successfully:', data)
    })
  }

  const onError = (errors: FieldErrors<FoodDeliveryFormType>) => {
    console.log(errors)
  }

  const { handleSubmit, control } = methods

  return (
    <form autoComplete='off' noValidate onSubmit={handleSubmit(onSubmit, onError)}>
      <RenderCount />
      <div>
        <FormProvider {...methods}>
          <FoodDeliveryMaster />
          <div>list of ordered food items</div>
          <CheckoutForm />
          <DeliveryAddressForm />
          <SubmitButton value='Submit' control={control} />
        </FormProvider>
      </div>
    </form>
  )
}

export default FoodDeliveryForm
