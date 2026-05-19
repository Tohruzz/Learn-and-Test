import React from 'react'
import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { FaWhatsapp } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";

const NavBar = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user')) 

  const handleLogout = () => {
    localStorage.removeItem('user')
    alert('Logged out successfully')
    navigate('/') 
  }

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src={logo}
            alt="MR Online Test"
            style={{ height: '40px', marginRight: '10px', borderRadius:"50%" }}
          />
        </Navbar.Brand>
        <Navbar.Brand>MR Online Test</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" style={{ alignItems: 'center', gap: '10px' }}>
            {!user && (
              <>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
                <Nav.Link as="a" href="https://chat.whatsapp.com/BXjgTBuLUvn5Ffg3xyPsGK" target="_blank">
                  <FaWhatsapp style={{ fontSize: "25px" }} />
                </Nav.Link>
                <Nav.Link href="mailto:sakura.uchihxx.com@gmail.com" target="_blank" rel="noopener noreferrer">
                  <MdMailOutline style={{ fontSize: "25px" }}/>
                </Nav.Link>
                <Nav.Link as="a" href="https://www.instagram.com/mr.international.pvt.lmt?igsh=MW9ybnZ1YmxoZDlpdw==" target="_blank">
                  <FaInstagram style={{ fontSize: "25px" }} />
                </Nav.Link>
              </>
            )}
            {user && (
              <>
                <Nav.Link as={Link} to="/home">Home</Nav.Link>
                <Nav.Link as={Link} to="/test">Take Test</Nav.Link>
                <Nav.Link as={Link} to="/myaccount">My Account</Nav.Link>
                <Nav.Link as="a" href="https://chat.whatsapp.com/BXjgTBuLUvn5Ffg3xyPsGK" target="_blank">
                  <FaWhatsapp style={{ fontSize: "25px" }} />
                </Nav.Link>
                <Nav.Link href="mailto:sakura.uchihxx.com@gmail.com" target="_blank" rel="noopener noreferrer">
                  <MdMailOutline style={{ fontSize: "25px" }}/>
                </Nav.Link>
                <Nav.Link as="a" href="https://www.instagram.com/mr.international.pvt.lmt?igsh=MW9ybnZ1YmxoZDlpdw==" target="_blank">
                  <FaInstagram style={{ fontSize: "25px" }} />
                </Nav.Link>
                {window.location.pathname.includes('adminlogin') && (
                  <Nav.Link as={Link} to="/admin">Admin</Nav.Link>
                )}
              </>
            )}
          </Nav>
         
          {user && (
            <Button 
              variant="outline-danger" 
              style={{ border: "1px solid transparent", marginLeft: 'auto' }} 
              onClick={handleLogout}
            >
              Logout
            </Button>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar
