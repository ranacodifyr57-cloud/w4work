import React from 'react'
import { Container, Row, Col, Button, ListGroup, Card } from "react-bootstrap";
import hall from '../../assets/images/hall.jpeg'
import './Jumboo.css';
function Jumboo() {
  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="align-items-center">
          {/* LEFT CONTENT */}
          <Col lg={6} className="mb-4 mb-lg-0">
            <h2 className="fw-bold mb-3">
              TELEMARKETING SOLUTIONS TAILORED FOR <br /> EACH BUSINESS
            </h2>

            <p className="text-muted">
              A leadership team with a collective experience of 120 years in the
              industry, managing big businesses, building large teams, and
              establishing relationships. Work has taken the lead in contact
              centers, supporting customer interactions across a range of
              channels, including web collaboration, web chat, and the emerging
              adoption of social media interactions, making it matchless.
            </p>

            <Row className="mb-4">
  <Col sm={6}>
    <ListGroup variant="flush">
      <ListGroup.Item className="border-0 px-0">
        <span
          className="d-inline-flex align-items-center justify-content-center bg-white border border-dark color-dark rounded-circle me-2"
          style={{ width: "22px", height: "22px", fontSize: "13px" }}
        >
          ✔
        </span>
        Lead generation
      </ListGroup.Item>

      <ListGroup.Item className="border-0 px-0">
        <span
          className="d-inline-flex align-items-center justify-content-center bg-white border border-dark rounded-circle me-2"
          style={{ width: "22px", height: "22px", fontSize: "13px" }}
        >
          ✔
        </span>
        Life Insurance Sales
      </ListGroup.Item>
    </ListGroup>
  </Col>

  <Col sm={6}>
    <ListGroup variant="flush">
      <ListGroup.Item className="border-0 px-0">
        <span
          className="d-inline-flex align-items-center justify-content-center bg-white border border-dark rounded-circle me-2"
          style={{ width: "22px", height: "22px", fontSize: "13px" }}
        >
          ✔
        </span>
        Inbound and Customer Services
      </ListGroup.Item>

      <ListGroup.Item className="border-0 px-0">
        <span
          className="d-inline-flex align-items-center justify-content-center bg-white border border-dark rounded-circle me-2"
          style={{ width: "22px", height: "22px", fontSize: "13px" }}
        >
          ✔
        </span>
        Transcriptions
      </ListGroup.Item>
    </ListGroup>
  </Col>
</Row>

            <Button variant="dark" size="lg" className="rounded-pill px-4">
              Get Free Consultation
            </Button>
          </Col>

          {/* RIGHT IMAGE + CARD */}
          <Col lg={6} className="position-relative">
  {/* BLACK BACKGROUND BOX */}
  <div
    className="position-absolute bg-dark rounded-4"
    style={{
      width: "30%",
      height: "90%",
      top: "-10px",
      left: "0",
      zIndex: 1,
    }}
  />

  {/* IMAGE */}
  <img
    src={hall}
    alt="Call Center"
    className="img-fluid rounded-4 shadow position-relative"
    style={{ zIndex: 2, width:1200, height:450 }}
  />

  {/* INFO CARD */}
  <Card
    className="shadow position-absolute p-2"
    style={{
      maxWidth: "400px",
      maxHeight: "150px",
      bottom: "-20px",
      right: "-10px",
      zIndex: 3,
    }}
  >
    <Card.Body>
      <Card.Text className="small text-muted mb-0 fw-bold">
        THERE ARE OVER <strong>850 SEATS</strong> PRESENTLY OPERATIONAL ACROSS
        MULTIPLE LOCATIONS, GENERATING OVER{" "}
        <strong>40,000 TRANSFERS</strong> PER MONTH.
      </Card.Text>
    </Card.Body>
  </Card>
</Col>
        </Row>
      </Container>
    </section>
  )
}

export default Jumboo
