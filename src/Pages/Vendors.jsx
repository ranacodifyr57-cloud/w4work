import backdropImg from "../assets/images/backdrop33.jpg";
import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import '../Pages/Vendor.css'
function Vendors() {
  return (
    <>
  <div
    className="about-section"
    style={{
      backgroundImage: `url(${backdropImg})`,
      backgroundSize: "cover",     
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      width: "100%",                
      height: "250px",             
    }}
  > 
  </div>

  <Container className="mt-5">
      <Row>
        <Col md={6}>
          <h6 className="fw-bold">
            The WORK Premier Call Center Partner Program
          </h6>

          <p className="text-danger fw-bold">
            SIGN UP to view current opportunities and start making money today
          </p>

          <h3 className="mt-4">Login</h3>
          <p>Enter your email address and password to login.</p>

          <Form>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="" />
            </Form.Group>

            <Form.Group className="mb-2" controlId="password">
              <Form.Label>
                Password{" "}
                <a href="#" className="ms-1 text-decoration-none">
                  (forgot?)
                </a>
              </Form.Label>
              <Form.Control type="password" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="remember">
              <Form.Check type="checkbox" label="Remember me" />
            </Form.Group>

            <Button variant="dark" className="px-4">
              Sign In
            </Button>
          </Form>

          <div className="mt-4">
            <p className="mb-2">Need an account?</p>
            <Button variant="light" className="border">
              Sign up as a Center
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
    </>
  )
}
export default Vendors;

