import React, { useRef } from 'react'
import axios from 'axios'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
const navigate = useNavigate()
  const name = useRef()
  const email = useRef()
  const password = useRef()

  const handleSubmit = async (event) => {
    event.preventDefault()

    const userData = {
      userName: name.current.value,
      userEmail: email.current.value,
      userPassword: password.current.value
    }

    console.log(userData)

    try {
      const response = await axios.post(
        'http://localhost:5000/auth/signup',
        userData
      )

      console.log(response.data)

    } catch (error) {
      console.log(error.response?.data?.message || error.message)
    }
  }

  return (

    <section >
      <div
        className="main-countainer "
        style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <Form onSubmit={handleSubmit} className='signup-form'>

          <Form.Group className="mb-3">
            <Form.Label>User Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              ref={name}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              ref={email}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              ref={password}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="singupButton">
            Signup
          </Button>

          <p className="text-center mt-3">
            Already have an account?
            <span onClick={() => navigate('/login')} style={{ cursor: 'pointer' }}>
              Login
            </span>
          </p>

        </Form>
      </div>
    </section>

  )
}

export default Signup