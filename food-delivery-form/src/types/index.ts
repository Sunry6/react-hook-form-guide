export type SelectOptionType = { value: string; text: string }

export type FoodDeliveryFormType = {
  orderNo: number
  customerName: string
  mobile: string
  email: string
  address: DeliveryAddressFormType
} & CheckoutFormType

export type DeliveryAddressFormType = {
  streetAddress: string
  landmark: string
  city: string
  state: string
}

export type CheckoutFormType = {
  paymentMethod: string
  deliveryIn: string
}

export type FoodDeliveryMasterFormType = Pick<
  FoodDeliveryFormType,
  'orderNo' | 'customerName' | 'mobile' | 'email'
>
