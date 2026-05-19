import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import axios from 'axios';
import AddQuestion from './AddQuestion';
import { Link, useNavigate } from 'react-router-dom';

const Admin = () => {
  let navigate = useNavigate()
  const [standardValue, setStandardValue] = useState(''); 
  const [description, setDescription] = useState('');

  const [standards, setStandards] = useState([]); 
  const [selectedStandardId, setSelectedStandardId] = useState(''); 

  const [numSubjects, setNumSubjects] = useState(1);
  const [subjectInputs, setSubjectInputs] = useState(['']);

  useEffect(() => {
    fetchStandards();
  }, []);

  const fetchStandards = () => {
    axios.get("http://localhost:8080/api/admin/standards")
      .then(res => setStandards(res.data))
      .catch(err => console.error("Error fetching standards", err));
  };


  const handleAddStandard = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/api/admin/standards", {
      standard: standardValue,
      description: description
    })
    .then(() => {
      alert("Standard added successfully");
      setStandardValue('');
      setDescription('');
      fetchStandards(); 
    })
    .catch(err => console.error("Error adding standard", err));
  };


  const handleNumSubjectsChange = (e) => {
    const count = parseInt(e.target.value) || 1;
    setNumSubjects(count);
    setSubjectInputs(Array(count).fill(''));
  };

  const handleSubjectChange = (index, value) => {
    const updated = [...subjectInputs];
    updated[index] = value;
    setSubjectInputs(updated);
  };


  const handleAddSubjects = (e) => {
    e.preventDefault();

    if (!selectedStandardId) {
      alert("Please select a standard");
      return;
    }

    const requests = subjectInputs.map(name =>
      axios.post("http://localhost:8080/api/admin/subjects", {
        name: name,
        standardId: Number(selectedStandardId)
      })
    );

    Promise.all(requests)
      .then(() => {
        alert("Subjects added successfully");
        setSubjectInputs(Array(numSubjects).fill(''));
      })
      .catch(err => {
        console.error("Error adding subjects", err);
        alert("Error adding subjects");
      });
  };


  return (
    <Container className="mt-4">
      <center>

     <div className="d-flex gap-3 mb-4 flex-wrap">
  <Link to="/usersmanage" className="btn btn-warning">
    View all users
  </Link>

  <Link to="/" className="btn btn-outline-warning">
    Go to home page
  </Link>
</div>
      </center>

  
      <Card className="p-4 mb-4 shadow">
        <h3>Add Standard</h3>

        <Form onSubmit={handleAddStandard}>
          <Form.Group className="mb-3">
            <Form.Label>Standard (Class)</Form.Label>
            <Form.Control
              type="number"
              value={standardValue}
              onChange={e => setStandardValue(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </Form.Group>

          <Button type="submit">Add Standard</Button>
        </Form>
      </Card>

      <Card className="p-4 shadow">
        <h3>Add Subjects</h3>

        <Form onSubmit={handleAddSubjects}>

          <Form.Group className="mb-3">
            <Form.Label>Select Standard</Form.Label>
            <Form.Select
              value={selectedStandardId}
              onChange={e => setSelectedStandardId(e.target.value)}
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
            <Form.Label>Number of Subjects</Form.Label>
            <Form.Control
              type="number"
              min="1"
              value={numSubjects}
              onChange={handleNumSubjectsChange}
            />
          </Form.Group>

          {subjectInputs.map((sub, index) => (
            <Form.Group key={index} className="mb-2">
              <Form.Label>Subject {index + 1}</Form.Label>
              <Form.Control
                type="text"
                value={sub}
                onChange={e => handleSubjectChange(index, e.target.value)}
                required
              />
            </Form.Group>
          ))}

          <Button type="submit" variant="success">
            Add Subjects
          </Button>

        </Form>
      </Card>
       <Card className="p-4 shadow">
         <h3>Add Questions</h3>
         <Button type="submit" onClick={()=>navigate("/addquestions")}>Add Questions</Button>
       </Card>
    </Container>
  );
};

export default Admin;
