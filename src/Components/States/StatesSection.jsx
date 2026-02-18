import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import CountUp from "react-countup";
import './StatesSection.css';

function StatesSection() {
  return (
    <section className="py-5 bg-light my-5">
      <Container>
        <Row className="text-center row-border">
          
          <Col md={3}>
            <div className="counter-box">
              <h2>
                <CountUp end={800} duration={2} />
              </h2>
              <h5>Headcount</h5>
            </div>
          </Col>

          <Col md={3}>
            <div className="counter-box">
              
              <h2>
                <CountUp end={20} duration={2} />+
              </h2>
              <h5>Experience</h5>
            </div>
          </Col>

          <Col md={3}>
            <div className="counter-box">
              
              <h2>
                <CountUp end={9000} duration={2} separator="," />+
              </h2>
              <h5>Insurance Sales per month</h5>
            </div>
          </Col>

          <Col md={3}>
            <div className="counter-box">
              
              <h2>
                <CountUp end={65000} duration={2} separator="," />+
              </h2>
              <h5>Leads per month</h5>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default StatesSection;

