import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form onSubmit={submitHandler} className='flex flex-col gap-4'>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-6 rounded-full'
            type="email"
            placeholder='Enter your email'
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='outline-none bg-transparent border-2 border-emerald-600 text-lg py-2 px-6 rounded-full'
            type="password"
            placeholder='Enter password'
          />

          <button className='mt-4 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-full'>
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
