import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./CtaSection.css";

function CtaSection() {
  return (
    <section className="prefooter-wrapper">
      <Container>
        <div className="prefooter-cta">
          <Row className="align-items-center">
            {/* Left Content */}
            <Col md={8}>
              <h2>Contact Us</h2>
              <p>
                Work is focused on offering a wide range of services and back-office
                work with the leadership, specializing in managing business
                related to the industry.
              </p>
            </Col>

            {/* Right Buttons */}
            <Col
              md={4}
              className="d-flex flex-column align-items-md-end gap-3 mt-4 mt-md-0"
            >
              <Button className="cta-btn-light">Get Started</Button>
              <Button variant="outline-light" className="cta-btn-outline">
                Get Consultation
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;
