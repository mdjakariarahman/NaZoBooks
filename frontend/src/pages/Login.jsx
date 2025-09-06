import React, { useState, useContext } from 'react'
import { ShopContext } from '../context/ShopContext'

const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const { loginUser, registerUser } = useContext(ShopContext)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    
    if (currentState === 'Sign Up') {
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match')
        return
      }
      await registerUser(formData.name, formData.email, formData.password)
    } else {
      await loginUser(formData.email, formData.password)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex gap-2 items-center mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      
      {currentState === "Login" ? "" : (
        <input 
          type="text" 
          name="name"
          value={formData.name}
          onChange={handleChange}
          className='w-full px-3 py-2 border border-gray-800' 
          placeholder='Name'
          required
        />
      )}
      
      <input 
        type="email" 
        name="email"
        value={formData.email}
        onChange={handleChange}
        className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Email Address'
        required
      />
      
      <input 
        type="password" 
        name="password"
        value={formData.password}
        onChange={handleChange}
        className='w-full px-3 py-2 border border-gray-800' 
        placeholder='Password'
        required
      />
      
      {currentState === "Login" ? "" : (
        <input 
          type="password" 
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className='w-full px-3 py-2 border border-gray-800' 
          placeholder='Confirm Password'
          required
        />
      )}

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forget Password?</p>
        {
          currentState === "Login" ? 
          <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer text-lg text-blue-700'>Create an Account</p> : 
          <p onClick={() => setCurrentState('Login')} className='cursor-pointer text-lg text-blue-700'>Already have an Account?</p>
        }
      </div>
      <button type='submit' className='bg-gray-900 text-white font-light px-8 py-2 mt-4'>
        {currentState === 'Login' ? 'Login' : 'Sign Up'}
      </button>
    </form>
  )
}

export default Login