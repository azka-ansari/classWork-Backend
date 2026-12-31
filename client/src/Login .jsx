import React, { useRef } from 'react'
import axios from "axios"

const Login = () => {

  const email = useRef()
  const password = useRef()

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
      localStorage.setItem("token",data?.token)

    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      )
    }
  }

  return (
    <div>
      <section>

        <div style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>

          <form action="" onSubmit={handleSubmit}>

            <label>
              User Email
              <input
                type="email"
                ref={email}
                required
              />
            </label>

            <br />
            <br />

            <label>
              User Password
              <input
                type="password"
                ref={password}
                required
              />
            </label>

            <br />
            <br />

            <button type="submit">
              Login
            </button>

          </form>

        </div>

      </section>
    </div>
  )
}

export default Login
