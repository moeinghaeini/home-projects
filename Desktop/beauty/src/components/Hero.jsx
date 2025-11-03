import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { FiArrowRight, FiStar } from 'react-icons/fi'

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="animate-fade-in-up">
            <div className="hero-content">
              <div className="hero-badge mb-4">
                <FiStar className="me-2" />
                <span>Welcome to the Future</span>
              </div>
              <h1 className="hero-title mb-4">
                Create Something
                <br />
                <span className="gradient-text">Beautiful</span>
              </h1>
              <p className="hero-description mb-4">
                Experience the perfect blend of design and functionality. 
                A modern, responsive website that captivates your audience 
                from the first glance.
              </p>
              <div className="hero-buttons">
                <Button 
                  className="btn-primary-custom me-3 mb-3"
                  size="lg"
                  href="#contact"
                >
                  Get Started
                  <FiArrowRight className="ms-2" />
                </Button>
                <Button 
                  variant="outline-primary"
                  className="btn-outline-custom mb-3"
                  size="lg"
                  href="#features"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Col>
          <Col lg={6} className="animate-fade-in">
            <div className="hero-image">
              <div className="floating-card card-1">
                <div className="card-content"></div>
              </div>
              <div className="floating-card card-2">
                <div className="card-content"></div>
              </div>
              <div className="floating-card card-3">
                <div className="card-content"></div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Hero

