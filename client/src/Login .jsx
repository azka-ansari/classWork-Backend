import React, { useRef } from 'react'
import axios from "axios"
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const email = useRef()
  const password = useRef()
  const navigate = useNavigate()
  const handleSubmit = async (event) => {
    event.preventDefault()

    const userData = {
      userEmail: email.current.value,
      userPassword: password.current.value
    }

    console.log(userData)

    try {
      const response = await axios.post(
        'http://localhost:5000/auth/login',
        JSON.stringify(userData),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      const data = response.data

      console.log(data)
      localStorage.setItem("token", data?.token)

    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      )
    }
  }

  return (
    <section>
      <div className="main-countainer">

        <Form onSubmit={handleSubmit} className="login-form">

          <h2 className="text-center mb-4">Welcome Back!</h2>

          <Form.Group className="mb-4">
            <Form.Label>User Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              ref={email}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>User Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              ref={password}
              required
            />
          </Form.Group>

          <Button type="submit" className="loginButton">
            Login
          </Button>

          <p className="text-center mt-3">
            Don't have an account?
            <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
              Signup
            </span>
          </p>

        </Form>

      </div>
    </section>
  )
}

export default Login