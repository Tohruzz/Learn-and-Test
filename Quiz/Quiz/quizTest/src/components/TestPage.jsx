import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'

const TestPage = () => {
  const { standardId, subjectId } = useParams()
  const navigate = useNavigate()

  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [standardNumber, setStandardNumber] = useState('')
  const [subjectName, setSubjectName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get("http://localhost:8080/api/questions", {
      params: { standardId, subjectId }
    })
    .then(res => setQuestions(res.data))
    .catch(err => console.error(err))
  }, [standardId, subjectId])

  useEffect(() => {
    axios.get(`http://localhost:8080/api/admin/standards`)
      .then(res => {
        const std = res.data.find(s => s.id == standardId)
        if (std) setStandardNumber(std.standard)
      })

    axios.get(`http://localhost:8080/api/admin/subjects`)
      .then(res => {
        const sub = res.data.find(s => s.id == subjectId)
        if (sub) setSubjectName(sub.name)
      })
  }, [standardId, subjectId])

  const handleAnswerChange = (index, value) => {
    setAnswers({ ...answers, [index]: value })
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError('')

    let score = 0
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++
    })

    const user = JSON.parse(localStorage.getItem("user"))

    if (!user || !user.id) {
      setError("User not logged in properly")
      setIsLoading(false)
      return
    }

    try {
      await axios.post("http://localhost:8080/api/users/score", {
        score: score,
        subjectId: Number(subjectId),
        subjectName: subjectName,
        student: { id: user.id }
      })

      navigate("/myaccount")
    } catch (err) {
      console.error(err)
      setError("Failed to submit test. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }
  const preventCopyPaste = (e) => {
    e.preventDefault()
    alert("Copying, cutting, and pasting are disabled during the test!")
  }

return (
  <div
    style={{
      padding: 20,
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #ffffffff 0%, #fffffcff 100%)'
    }}
    onCopy={preventCopyPaste}
    onCut={preventCopyPaste}
    onPaste={preventCopyPaste}
   
  >
    {isLoading && (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(255,255,255,0.85)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}
      >
        <CircularProgress style={{ color: '#0b657e' }} />
        <p style={{ marginTop: 15, fontWeight: 600, color: '#0b657e' }}>
          Submitting your test... <br /> We are sending you an Email with your certificate !
        </p>
      </div>
    )}

    <h3 style={{ textAlign: 'center', marginBottom: 30, color: '#0b657e' }}>
      Test – Class {standardNumber}, Subject {subjectName}
    </h3>

      {error && (
        <Alert severity="error" style={{ maxWidth: 600, margin: '0 auto 20px' }}>
          {error}
        </Alert>
      )}

      {questions.map((q, i) => (
        <Paper
          key={q.id}
          className="paperclass"
        >
          <p style={{ fontWeight: 'bold', marginBottom: 15 }}>
            {i + 1}. {q.questionText}
          </p>

          {['A', 'B', 'C', 'D'].map(opt => (
            <label
              key={opt}
              className={`test-option ${answers[i] === opt ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name={`q${i}`}
                checked={answers[i] === opt}
                onChange={() => handleAnswerChange(i, opt)}
              />
              <span>{q[`option${opt}`]}</span>
            </label>
          ))}
        </Paper>
      ))}

      {questions.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: 30 }}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={
              Object.keys(answers).length !== questions.length || isLoading
            }
          >
            {isLoading ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
      )}
    </div>
  )
}

export default TestPage
