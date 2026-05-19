import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import axios from 'axios';

const AddQuestion = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedStandard, setSelectedStandard] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const [questionText, setQuestionText] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('A');


  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/standards')
      .then(res => setStandards(res.data))
      .catch(err => console.error(err));
  }, []);


  useEffect(() => {
    if (selectedStandard) {
      axios.get('http://localhost:8080/api/admin/subjects/byStandard', {
        params: { standardId: selectedStandard }
      })
      .then(res => setSubjects(res.data))
      .catch(err => console.error(err));
    } else {
      setSubjects([]);
      setSelectedSubject('');
    }
  }, [selectedStandard]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStandard || !selectedSubject) {
      alert('Please select Standard and Subject');
      return;
    }

    const payload = {
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      standard: { id: Number(selectedStandard) },
      subject: { id: Number(selectedSubject) }
    };

    axios.post('http://localhost:8080/api/questions', payload)
      .then(() => {
        alert('Question added successfully');
      
        setQuestionText('');
        setOptionA('');
        setOptionB('');
        setOptionC('');
        setOptionD('');
        setCorrectAnswer('A');
      })
      .catch(err => {
        console.error(err);
        alert('Error adding question');
      });
  };

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow">
        <h3>Add Question</h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Standard</Form.Label>
            <Form.Select
              value={selectedStandard}
              onChange={e => setSelectedStandard(e.target.value)}
              required
            >
              <option value="">-- Select Standard --</option>
              {standards.map(s => (
                <option key={s.id} value={s.id}>
                  Class {s.standard}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Subject</Form.Label>
            <Form.Select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
              required
              disabled={!subjects.length}
            >
              <option value="">-- Select Subject --</option>
              {subjects.map(sub => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

      
          <Form.Group className="mb-3">
            <Form.Label>Question Text</Form.Label>
            <Form.Control
              type="text"
              value={questionText}
              onChange={e => setQuestionText(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Option A</Form.Label>
            <Form.Control
              type="text"
              value={optionA}
              onChange={e => setOptionA(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Option B</Form.Label>
            <Form.Control
              type="text"
              value={optionB}
              onChange={e => setOptionB(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Option C</Form.Label>
            <Form.Control
              type="text"
              value={optionC}
              onChange={e => setOptionC(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Option D</Form.Label>
            <Form.Control
              type="text"
              value={optionD}
              onChange={e => setOptionD(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Correct Answer</Form.Label>
            <Form.Select
              value={correctAnswer}
              onChange={e => setCorrectAnswer(e.target.value)}
              required
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit">Add Question</Button>
        </Form>
      </Card>
    </Container>
  );
};

export default AddQuestion;
