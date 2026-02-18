import imagesIg from '../assets/images/images-1.jpg'
import './Contact.css';
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
function Contact() {
  return (
    <>
    <div 
      className="contact-section"
      style={{ backgroundImage: `url(${imagesIg})` }}
    >
      <div className="contact-content m-5">
        
        <h1>Contact Us</h1>
        <div className='d-flex '>
           <p className='m-3'>Home</p>
         <p className='m-3'>Contact Us</p>
        </div>
      </div>
    </div>

    
  <div class="container px-4 py-5" id="hanging-icons">
    <div class="row g-5 py-3 row-cols-1 row-cols-lg-3 cont">
      <div class="col d-flex align-items-start">
        <div class="icon-square bg-light text-dark ">

        </div>

        <div>
          <h2>Office Location</h2>
          <p>WORK HQ, Civic Center, Bahria Town Phase 4, Islamabad</p>
          
        </div>
      </div>
      <div class="col d-flex align-items-start">
        <div class="icon-square bg-light text-dark">
        </div>
        <div>
          <h2>Office Location</h2>
          <p>+92 306 5147147</p>
        </div>
      </div>
      <div class="col d-flex align-items-start">
        <div class="icon-square bg-light text-dark">
        </div>
        <div>
          <h2>Email Address</h2>
          <p>workhr@w4work.net</p>
        </div>
      </div>
    </div>
  </div>

   <div className="container my-5">
      <h2>Contact Us</h2>

      <div
        className="map-container mt-4"
        style={{ position: "relative", height: "450px" }}
      >
        {/* Google Map Embed */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.925107347983!2d73.1250275!3d33.5493183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed7c31134b89%3A0xdb79dce176f88138!2sWORK%20HEADQUARTERS!5e0!3m2!1sen!2s!4v1697649850000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="WORK Headquarters"
        ></iframe>

        {/* Overlay Text on Map */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            background: "white",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            maxWidth: "280px",
          }}
        >
          <h6>WORK HEADQUARTERS</h6>
          <p>124 C, Civic Center Bahria Town Phase 4, Rawalpindi</p>
          <span>⭐ 4.6 (62 reviews)</span>
        </div>
      </div>
    </div>


    <section style={{ background: "#111", padding: "40px 0" }}>
      <Container>
        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <Row className="g-0">
            {/* LEFT FORM */}
            <Col md={6} style={{ background: "#f7f7f7", padding: "40px" }}>
              <Form>
                <Row className="mb-3">
                  <Col>
                    <Form.Label className="small fw-bold">NAME</Form.Label>
                    <Form.Control className="rounded-pill" placeholder="Name" />
                  </Col>
                  <Col>
                    <Form.Label className="small fw-bold">PHONE</Form.Label>
                    <Form.Control className="rounded-pill" placeholder="Phone" />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">EMAIL</Form.Label>
                  <Form.Control
                    type="email"
                    className="rounded-pill"
                    placeholder="Email"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold">SUBJECT</Form.Label>
                  <Form.Control
                    className="rounded-pill"
                    placeholder="Subject"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">MESSAGE</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    className="rounded-4"
                    placeholder="Message"
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100 rounded-pill"
                  style={{ background: "#000", border: "none" }}
                >
                  ✈ Send Message
                </Button>
              </Form>
            </Col>

            {/* RIGHT INFO */}
            <Col
              md={6}
              style={{
                padding: "50px",
                color: "#fff",
                background:
                  "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=1200&q=80') center/cover",
              }}
            >
              <h6 className="text-uppercase opacity-75">Get in touch</h6>
              <h2 className="fw-bold mb-3">Send Us A Message</h2>
              <p className="opacity-75 mb-4">
                Our expert support is available 24/7 to help you. Contact us now
                for a free consultation session.
              </p>

              <h6 className="text-uppercase mb-3">Follow Social Media :</h6>
              <div className="d-flex gap-3">
                {['F', 'I', 'X'].map((item) => (
                  <div
                    key={item}
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      background: "#fff",
                      color: "#000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </Container>

      {/* CTA BAR */}
      <Container fluid className="mt-5 px-4 px-md-5">
        <div
          style={{
            maxWidth: "1600px", // 🔥 increase width here
      margin: "0 auto",
      height:"220px",
            background: "linear-gradient(rgba(0,0,0,.85), rgba(0,0,0,.85)), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80') center/cover",
            borderRadius: "35px",
            padding: "55px 50px",
            color: "#fff",
            border: "3px solid #fff",
          }}
        >
          <Row className="align-items-center">
            <Col md={8}>
              <h2 className="fw-bold mb-2">Contact Us</h2>
              <p className="text-uppercase small opacity-75 mb-0">
                Work is focused on offering a wide range of services and back-office work with the leadership,
                specializing in managing business related to the industry.
              </p>
            </Col>
            <Col
              md={4}
              className="d-flex flex-column flex-md-column justify-content-md-end gap-3 mt-3 mt-md-0"
            >
              <Button
                className="rounded-pill px-4"
                style={{ background: "#fff", color: "#000", padding:"15px", border: "none"}}
              >
                Get Started
              </Button>
              <Button
                variant="outline-light"
                className="rounded-pill px-4" style={{ background: "black", color: "white", padding:"15px"}}
              >
                Get Consultation
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </section>




    </>
  )
}
export default Contact;
