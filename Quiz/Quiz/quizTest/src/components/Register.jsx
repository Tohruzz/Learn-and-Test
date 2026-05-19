import React, { useEffect, useState } from 'react'
import { Container, Form, Card } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import './LandingPage.css'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField'
import ButtonBase from '@mui/material/ButtonBase'
const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [standard, setStandard] = useState('')
  const [standards, setStandards] = useState([])
  const [showAlert, setShowAlert] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()


  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/standards")
      .then(res => setStandards(res.data))
      .catch(err => setError("Error loading standards", err))
  }, [])

 
  const handleSubmit = (e) => {
    e.preventDefault()

    const userData = {
      fullName: name,            
      email,
      mobile,
      password,
      standard: Number(standard) 
    }

    axios.post('http://localhost:8080/api/users/register', userData)
      .then(() => {
        setShowAlert(true)
        setTimeout(() => {
      navigate('/login')
    }, 2000)
      })
      .catch(() => setError('Error registering user'))
  }

  return (
    <div className="landing-container">
      

    <Container className="mt-4 ">
     <Card
  className="p-4 shadow"
  style={{
    width: "50vw",
    padding: "50px",
    marginTop: "10px"
  }}
>

        <h3 style={{color:'black'}}>Register</h3>

        <Form onSubmit={handleSubmit}>
          
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            
            <Form.Control value={name} onChange={e => setName(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Mobile</Form.Label>
            <Form.Control type="text" maxLength={10} value={mobile} onChange={e => setMobile(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Standard</Form.Label>
            <Form.Select value={standard} onChange={e => setStandard(e.target.value)} required>
              <option value="">-- Select Standard --</option>
              {standards.map(s => (
                <option key={s.id} value={s.standard}>
                  Class {s.standard}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Button type='submit' variant="contained" fullWidth>Register</Button>
        </Form>
             {showAlert && (
          <div style={{ margin: "auto", textAlign: "center", marginTop: "10px" }}>
            <Alert variant="outlined" severity="success" sx={{  mx: "auto" }}>
              Registered successfully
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

export default Register
