import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Gallery = () => {
  const galleryItems = [
    { id: 1, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 2, gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 3, gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 4, gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { id: 5, gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
    { id: 6, gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
  ]

  return (
    <section id="gallery" className="gallery-section section-padding">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <div className="section-header">
              <span className="section-badge">Gallery</span>
              <h2 className="section-title mt-3 mb-4">
                Beautiful <span className="gradient-text">Showcase</span>
              </h2>
              <p className="section-description">
                Explore our collection of stunning designs and creative works.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="g-4">
          {galleryItems.map((item) => (
            <Col md={6} lg={4} key={item.id}>
              <div className="gallery-item">
                <div 
                  className="gallery-image"
                  style={{ background: item.gradient }}
                >
                  <div className="gallery-overlay">
                    <div className="gallery-content">
                      <h4>Project {item.id}</h4>
                      <p>Beautiful Design</p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Gallery

