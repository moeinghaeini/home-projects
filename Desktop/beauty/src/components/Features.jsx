import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FiZap, FiShield, FiTrendingUp, FiUsers, FiAward, FiHeart } from 'react-icons/fi'

const Features = () => {
  const features = [
    {
      icon: <FiZap />,
      title: 'Lightning Fast',
      description: 'Optimized for speed with cutting-edge technology and best practices.',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: <FiShield />,
      title: 'Secure & Safe',
      description: 'Built with security in mind, protecting your data and privacy.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Scalable',
      description: 'Grows with your business, handling any scale effortlessly.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: <FiUsers />,
      title: 'User Friendly',
      description: 'Intuitive design that makes everything feel natural and easy.',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      icon: <FiAward />,
      title: 'Premium Quality',
      description: 'Crafted with attention to detail and excellence in every pixel.',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
    {
      icon: <FiHeart />,
      title: 'Made with Love',
      description: 'Every feature designed with passion and care for the best experience.',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  ]

  return (
    <section id="features" className="features-section section-padding">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <div className="section-header">
              <span className="section-badge">Features</span>
              <h2 className="section-title mt-3 mb-4">
                Everything You Need to <span className="gradient-text">Succeed</span>
              </h2>
              <p className="section-description">
                Discover the powerful features that make this website stand out 
                from the crowd. Built for modern needs.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col md={6} lg={4} key={index}>
              <div className="feature-card">
                <div 
                  className="feature-icon"
                  style={{ background: feature.gradient }}
                >
                  {feature.icon}
                </div>
                <h4 className="feature-title mt-4 mb-3">{feature.title}</h4>
                <p className="feature-description">{feature.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Features

