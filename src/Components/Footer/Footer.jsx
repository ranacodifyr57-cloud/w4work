import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer-section">
            <Container>
                <Row className="gy-4">

                    {/* Left Column */}
                    <Col md={6}>
                        <img src="logo.png" alt="Logo" className="footer-logo"/>
                        <p className="footer-text">
                            We deliver revenue-generating Telemarketing services.
                        </p>

                        <div className="social-icons">
                            <a href="#"><i className="bi bi-facebook"></i></a>
                            <a href="#"><i className="bi bi-instagram"></i></a>
                        </div>
                    </Col>

                    {/* Right Column */}
                    <Col md={6}>
                        <Row>

                            {/* Useful Links */}
                            <Col md={4}>
                                <h5>Useful Links</h5>
                                <ul className="footer-links">
                                    <li><a href="#">About Us</a></li>
                                    <li><a href="#">Contact Us</a></li>
                                    <li><a href="#">Services</a></li>
                                    <li><a href="#">Careers</a></li>
                                    <li><a href="#">Vendors</a></li>
                                </ul>
                            </Col>

                            {/* Services */}
                            <Col md={4}>
                                <h5>Services</h5>
                                <ul className="footer-links">
                                    <li><a href="#">Final Expense</a></li>
                                    <li><a href="#">Business Solutions</a></li>
                                    <li><a href="#">Auto & Health</a></li>
                                    <li><a href="#">Insurance Agency</a></li>
                                    <li><a href="#">Inbound Customer</a></li>
                                </ul>
                            </Col>

                            {/* Contact Info */}
                            <Col md={4}>
                                <h5>Contact Info</h5>
                                <ul className="footer-links">
                                    <li>WORK HQ, Civic Center, Bahria Town Phase 4, Islamabad</li>
                                    <li>+92 3247352486</li>
                                    <li>workhr@w4work.net</li>
                                </ul>
                            </Col>

                        </Row>
                    </Col>

                </Row>
            </Container>
        </footer>
    );
}

export default Footer;
