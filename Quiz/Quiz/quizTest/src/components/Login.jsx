import React, { useState, useEffect } from 'react'
import { Container, Form,  Card } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import "./LandingPage.css"
import Button from '@mui/material/Button'
const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [users, setUsers] = useState([])
  const navigate = useNavigate()
  const [showAlert, setShowAlert] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    axios.get('http://localhost:8080/api/users/all')
      .then(res => setUsers(res.data))
      .catch(err => setError('Error fetching users:', err))
  }, [])

const handleSubmit = (e) => {
  e.preventDefault()
  setError("")
  setShowAlert(false)

  const user = users.find(u => u.email === email)

  if (!user) {
    setError('No user found with this email. Re-check or Resgister')
    return
  }

  if (user.password === password) {
    setShowAlert(true)
    localStorage.setItem('user', JSON.stringify(user))

    setTimeout(() => {
      navigate('/home')
    }, 2000)
  } else {
    setError('Invalid password. Try again')
  }
}



  return (
    <div className="landing-container">

    <Container className="mt-4 ">
      

      <Card className="p-4 shadow">
        <h3 className="mb-3">Student Login</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type='submit' style={{marginTop:"20px"}} variant="contained" fullWidth>Login</Button>
        </Form>
       {showAlert && (
  <div style={{ margin: "auto", textAlign: "center", marginTop: "10px" }}>
    <Alert variant="outlined" severity="success" sx={{ mx: "auto" }}>
      Logged in successfully
    </Alert>
  </div>
)}

{error && (
  <div style={{ margin: "auto", textAlign: "center", marginTop: "10px" }}>
    <Alert variant="outlined" severity="error">
      {error}
    </Alert>
  </div>
)}

 
        

      </Card>
    </Container>
    </div>

  )
}

export default Login
