import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import { useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [showAlert, setShowAlert] = useState(false)
  const [error, setError] = useState("")
  const [adminList, setAdminList] = useState([])
  let [isLoading, setisLoading] = useState(false) 
  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  })

  


  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/all")
      .then(response => setAdminList(response.data))
      .catch(err => console.error("Error fetching admin data:", err))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setLoginData({ ...loginData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const user = adminList.find(a => a.username === loginData.username)

    if (!user) {
      setError("No user found with this username")
      setTimeout(() => {
          setError("")
    }, 2000)
   
      return
    }

    if (user.password === loginData.password) {
      setShowAlert(true)
     setTimeout(() => {
      navigate('/admin')
    }, 1000)
    } else {
      setError("Invalid password")
    }
  }

  return (
    <div className="landing-container">

    <Paper elevation={20} className='paper' style={{ padding: '40px', maxWidth: '400px', margin: '50px auto' }}>
      <Typography variant='h4' align='center' gutterBottom>
        Admin Login
      </Typography>
      <Grid component="form" container spacing={2} direction="column" onSubmit={handleSubmit}>
        <TextField
          label="Username"
          name='username'
          variant="standard"
          value={loginData.username}
          onChange={handleChange}
          required
          
        />
        
        <TextField
          label="Password"
          name='password'
          type='password'
          variant="standard"
          value={loginData.password}
          onChange={handleChange}
          required
        />
        <Button variant="contained" type='submit'>
          Submit
        </Button>
      </Grid>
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
    </Paper>
    </div>
  )
}

export default AdminLogin
