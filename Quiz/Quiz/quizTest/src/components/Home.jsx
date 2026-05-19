import React from 'react';
import { Carousel, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import img1 from '../assets/car1.png';
import img2 from '../assets/car2.png';
const Home= () => {
  return (
    <Container style={{ marginTop: '30px' , height:"500px"}}>
      <Row>
        <Col md={12} style={{ marginBottom: '50px' }}>
         
          <Carousel interval={5000} pause={false}>
            <Carousel.Item>
              <img className="d-block w-100" src={img1} alt="First slide" />
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src={img2} alt="Second slide" />
            </Carousel.Item>
           
          </Carousel>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
