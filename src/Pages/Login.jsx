import React, { useState } from 'react'
import './CSS/Login.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const api_url = import.meta.env.VITE_API_URL

  const handleSubmit = async(e) => {
  e.preventDefault()

  const formData = {
    email: email,
    password: password
  }

  console.log(formData)

  try {
        const res = await axios.post(`${api_url}/api/user/admin-login`,formData)
        console.log("Login Successful",res.data);
        localStorage.setItem('token',res.data.token)
        navigate('/dashboard')

      } catch (error) {
          console.log(error);  
  }
}

  return (
    <>
    

      <div className="login-page">

        <div className="login-card">

          <h1>Welcome Back Admin!</h1>
          <p>Login to your account</p>

          <form onSubmit={handleSubmit}>

            <div className="login-input">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-input">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

          </form>

          <p className="signup-text">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>

        </div>

      </div>

    </>
  )
}

export default Login