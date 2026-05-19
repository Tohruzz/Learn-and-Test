import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Container, Card, Button, Form } from 'react-bootstrap'

const MyAccount = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  const [scores, setScores] = useState([])
  const [editing, setEditing] = useState(false)
  const [fullName, setFullName] = useState(user.fullName)
  const [password, setPassword] = useState(user.password)

  useEffect(() => {
    axios.get(`http://localhost:8080/api/users/${user.id}/scores`)
      .then(res => setScores(res.data))
      .catch(err => console.error(err))
  }, [])

  const handleUpdate = () => {
    axios.put(`http://localhost:8080/api/users/${user.id}`, {
      fullName,
      password
    })
    .then(res => {
      alert("Account updated successfully")
      localStorage.setItem('user', JSON.stringify(res.data))
      setEditing(false)
    })
    .catch(err => console.error(err))
  }

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow cardmyaccount" >
        <h3>My Account</h3>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              disabled={!editing}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={!editing}
            />
          </Form.Group>
          <Button onClick={() => editing ? handleUpdate() : setEditing(true)}>
            {editing ? "Save" : "Edit Account"}
          </Button>
        </Form>

        <hr />

        <h4>Scores</h4>
        {scores.length === 0 ? <p>No tests taken yet</p> :
          scores.map((s,index) => (
            <p key={s.id}>
               {index+1} - Subject: {s.subjectName} — Score: {s.score}
            </p>
          ))
        }
      </Card>
    </Container>
  )
}

export default MyAccount
