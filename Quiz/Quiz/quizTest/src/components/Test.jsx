import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import MyAccount from './MyAccount'

const Test = () => {
  const navigate = useNavigate()
  const [standards, setStandards] = useState([])

  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/standards")
      .then(res => setStandards(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      
      <h2 style={{ textAlign: "center", marginBottom: '40px', color: '#333' }}>
        Select your Standard
      </h2>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '20px'
        }}
      >
        {standards.map(s => (
          <Paper
            key={s.id}
            elevation={3}
            style={{
              padding: '20px',
              width: '250px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              backgroundColor: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <h3 style={{ marginBottom: '10px' }}>Class {s.standard}</h3>
            <p style={{ flexGrow: 1, marginBottom: '20px', color: '#555' }}>{s.description}</p>

            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate(`/subjects/${s.id}?class=${s.standard}`)}
            >
              Take Test
            </Button>
          </Paper>
        ))}
      </div>
    </div>
  )
}

export default Test
