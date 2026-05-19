import React from 'react'
import { useNavigate } from 'react-router-dom'
import './LandingPage.css'


const LandingPage = () => {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h2 style={{color:"whitesmoke"}}>Online Test Platform</h2>

        <div className="button-group">
          <button onClick={() => navigate("/login")}>
            Login as Student
          </button>

          <button onClick={() => navigate("/adminlogin")}>
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
