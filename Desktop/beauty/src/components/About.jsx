import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FiCheckCircle } from 'react-icons/fi'

const About = () => {
  const benefits = [
    'Modern and responsive design',
    'Fast loading times',
    'SEO optimized',
    'Mobile-first approach',
    'Cross-browser compatible',
    'Accessibility standards'
  ]

  return (
    <section id="about" className="about-section section-padding">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="about-image-wrapper">
              <div className="about-image">
                <div className="image-placeholder">
                  <div className="placeholder-content">
                    <div className="placeholder-circle"></div>
                    <div className="placeholder-circle"></div>
                    <div className="placeholder-circle"></div>
                  </div>
                </div>
              </div>
              <div className="about-badge">
                <strong>100%</strong>
                <span>Customizable</span>
              </div>
            </div>
          </Col>
          <Col lg={6}>
            <div className="about-content">
              <span className="section-badge">About</span>
              <h2 className="section-title mt-3 mb-4">
                Built for <span className="gradient-text">Excellence</span>
              </h2>
              <p className="about-description mb-4">
                This beautiful website is crafted with the latest technologies 
                and best practices. Every detail is carefully considered to 
                provide an exceptional user experience.
              </p>
              <p className="about-description mb-4">
                We combine modern design principles with cutting-edge 
                development techniques to create something truly special.
              </p>
              <div className="benefits-list">
                {benefits.map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <FiCheckCircle className="benefit-icon" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default About

