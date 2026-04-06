import React, { useState, type ChangeEvent } from 'react'
import getRenderCount from './hooks/useRenderCount'

type TypicalFormType = {
  customerName: string
  mobile: string
}

type TypicalFormErrorsType = Partial<TypicalFormType>

const count = getRenderCount()

const TypicalForm: React.FC = () => {
  const [values, setValues] = useState<TypicalFormType>({
    customerName: '',
    mobile: '',
  })

  const [, setErrors] = useState<TypicalFormErrorsType>({
    customerName: '',
    mobile: '',
  })

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target
    setValues({ ...values, [name]: value })
  }

  const validateFormData = () => {
    const errors: TypicalFormErrorsType = {
      customerName: '',
      mobile: '',
    }

    if (values.customerName === '') {
      errors.customerName = 'Customer name is required'
    }

    if (values.mobile === '') {
      errors.mobile = 'Mobile is required'
    }

    setErrors(errors)

    Object.values(errors).every(error => {
      if (error) {
        throw new Error('Form validation failed')
      }
      return true
    })
  }

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    validateFormData()
    console.log(values)
  }

  return (
    <form onSubmit={onSubmit}>
      {count()}
      <div className='form-floating mb-3'>
        <input
          type='text'
          name='customerName'
          className='form-control'
          placeholder='Customer Name'
          value={values.customerName}
          onChange={handleInputChange}
        />
        <label>Customer Name</label>
      </div>
      <div className='form-floating mb-3'>
        <input
          type='text'
          name='mobile'
          className='form-control'
          placeholder='Mobile'
          value={values.mobile}
          onChange={handleInputChange}
        />
        <label>Mobile</label>
      </div>
      <button type='submit' className='btn btn-primary'>
        Submit
      </button>
    </form>
  )
}

export default TypicalForm
