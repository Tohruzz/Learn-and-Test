import React, { useEffect, useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate, useParams, useLocation } from 'react-router-dom'

const Subjects = () => {
  const { standardId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const query = new URLSearchParams(location.search)
  const classNumber = query.get("class")

  const [subjects, setSubjects] = useState([])
  const [subjectId, setSubjectId] = useState("")

  useEffect(() => {
    axios.get("http://localhost:8080/api/admin/subjects/byStandard", {
      params: { standardId }
    })
    .then(res => setSubjects(res.data))
    .catch(err => console.error(err))
  }, [standardId])

  const startTest = () => {
    if (!subjectId) {
      alert("Please select a subject")
      return
    }
    navigate(`/testpage/${standardId}/${subjectId}?class=${classNumber}`)
  }

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow cardmyaccount">
        <h3>Select Subject for Class {classNumber}</h3>

        <Form.Group className="mb-3">
          <Form.Label>Subjects</Form.Label>
          <Form.Select
            value={subjectId}
            onChange={e => setSubjectId(e.target.value)}
          >
            <option value="">-- Select Subject --</option>
            {subjects.map(sub => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button variant="success" onClick={startTest}>
          Start Test
        </Button>
      </Card>
    </Container>
  )
}

export default Subjects