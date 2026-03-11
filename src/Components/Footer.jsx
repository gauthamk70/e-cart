import React from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-5">
      <Container>
        <Row className="gy-4">
          {/* Brand/About Section */}
          <Col lg={3} md={6}>
            <h5 className="text-uppercase fw-bold mb-4 text-warning">
              <i className="fa-solid fa-cart-shopping me-2"></i>E-Cart
            </h5>
            <p className="small text-secondary">
              Your premier destination for high-quality electronics and fashion. 
              Experience seamless shopping with E-Cart.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-white"><i className="fa-brands fa-facebook fa-lg"></i></a>
              <a href="#" className="text-white"><i className="fa-brands fa-instagram fa-lg"></i></a>
              <a href="#" className="text-white"><i className="fa-brands fa-twitter fa-lg"></i></a>
              <a href="#" className="text-white"><i className="fa-brands fa-linkedin fa-lg"></i></a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={3} md={6}>
            <h6 className="text-uppercase fw-bold mb-4">Customer Service</h6>
            <ul className="list-unstyled mb-0 small">
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Contact Us</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Shipping Policy</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Returns & Refunds</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">FAQ</a></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={6}>
            <h6 className="text-uppercase fw-bold mb-4">Contact Info</h6>
            <div className="small text-secondary">
              <p><i className="fa-solid fa-location-dot me-2 text-warning"></i> 123 Fashion Ave, NY 10001</p>
              <p><i className="fa-solid fa-phone me-2 text-warning"></i> +1 (555) 000-1234</p>
              <p><i className="fa-solid fa-envelope me-2 text-warning"></i> support@e-cart.com</p>
            </div>
          </Col>

          {/* Newsletter */}
          <Col lg={3} md={6}>
            <h6 className="text-uppercase fw-bold mb-4">Newsletter</h6>
            <p className="small text-secondary">Subscribe for the latest deals!</p>
            <Form className="d-flex flex-column gap-2">
              <Form.Control 
                type="email" 
                placeholder="Your Email" 
                className="bg-secondary border-0 text-white placeholder-white shadow-none"
              />
              <Button variant="warning" className="fw-bold">Subscribe</Button>
            </Form>
          </Col>
        </Row>

        <hr className="my-4 border-secondary" />

        <Row className="text-center">
          <Col>
            <p className="small text-secondary mb-0">
              © {new Date().getFullYear()} E-Cart E-Commerce. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer