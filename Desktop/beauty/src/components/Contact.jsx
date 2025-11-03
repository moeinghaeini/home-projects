import React, { useState } from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import { FiSend, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact-section section-padding">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <div className="section-header">
              <span className="section-badge">Contact</span>
              <h2 className="section-title mt-3 mb-4">
                Get In <span className="gradient-text">Touch</span>
              </h2>
              <p className="section-description">
                Have a question or want to work together? We'd love to hear from you.
              </p>
            </div>
          </Col>
        </Row>
        <Row>
          <Col lg={8} className="mx-auto">
            <Row className="g-4">
              <Col md={4}>
                <div className="contact-info-card">
                  <div className="contact-icon">
                    <FiMail />
                  </div>
                  <h5>Email</h5>
                  <p>hello@beautiful.com</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="contact-info-card">
                  <div className="contact-icon">
                    <FiPhone />
                  </div>
                  <h5>Phone</h5>
                  <p>+1 (555) 123-4567</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="contact-info-card">
                  <div className="contact-icon">
                    <FiMapPin />
                  </div>
                  <h5>Location</h5>
                  <p>San Francisco, CA</p>
                </div>
              </Col>
            </Row>
            <div className="contact-form-wrapper mt-5">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-4">
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-control-custom"
                    />
                  </Col>
                  <Col md={6} className="mb-4">
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-control-custom"
                    />
                  </Col>
                  <Col xs={12} className="mb-4">
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="form-control-custom"
                    />
                  </Col>
                  <Col xs={12} className="text-center">
                    <Button 
                      type="submit"
                      className="btn-primary-custom"
                      size="lg"
                    >
                      Send Message
                      <FiSend className="ms-2" />
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact

