"use client";

import 'bootstrap/dist/css/bootstrap.min.css';
import '../style.css';
import { Container, Navbar, Nav, Row, Col } from 'react-bootstrap';

const TopMenu = () => (
  <Navbar expand="lg" bg="light" className="fixed-top">
    <Container>
      <Navbar.Brand href="#">
        <img src="/wod-banyans-logo.png" width="220" alt="Banyans Kailua Logo" />
      </Navbar.Brand>
      
      <Navbar.Toggle aria-controls="navbarContent" />
      
      <Navbar.Collapse id="navbarContent">
        <Nav className="ms-auto flex-row flex-wrap justify-content-center align-items-center w-100">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">Banyans Menu</Nav.Link>
          <Nav.Link href="#">Reservations</Nav.Link>
          <Nav.Link href="#">Events</Nav.Link>
          <Nav.Link href="#">Gift Cards</Nav.Link>
          <Nav.Link href="#"><i className="bi bi-instagram"></i></Nav.Link>
          <Nav.Link href="#"><i className="bi bi-facebook"></i></Nav.Link>
          <Nav.Link href="#"><i className="bi bi-twitter-x"></i></Nav.Link>
          <Nav.Link href="#"><i className="bi bi-tiktok"></i></Nav.Link>
          <Nav.Link href="#"><i className="bi bi-globe"></i></Nav.Link>
          <span className="ms-2">
            <button className="btn btn-sm dropdown-toggle" type="button">
              English
            </button>
          </span>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);
const CenterText = () => (
  <div className="center-content">
    <div className="text-center">
      <h1 className="display-3 fw-bold mb-3">GLOBALLY INSPIRED, LOCALLY SOURCED</h1>
      <h2 className="mb-2">KAILUA&apos;S CRAFT KITCHEN AND LOUNGE</h2>
      <p className="lead">Live Music Fridays and Saturdays</p>
    </div>
  </div>
);

const BottomFooter = () => (
  <footer className="mt-auto py-3">
    <Container>
      <Row>
        <Col md={3}>
          <h3>LOCATION</h3>
          <p className="mb-1"><strong>KAILUA</strong></p>
          <p className="mb-1">32 Malinu Ave,</p>
          <p className="mb-1">Kailua, HI 96734</p>
          <p>(808) 261-6733</p>
        </Col>
        
        <Col md={1}></Col>
        
        <Col md={4}>
          <h3>BUSINESS HOURS</h3>
          <Row>
            <Col md={6}>
              <p className="mb-1"><strong>Mondays, Wednesdays, Thursdays</strong></p>
              <p className="mb-1">OPEN 4pm - 10pm</p>
              <p className="mb-1">Happy Hour 4pm - 6pm</p>
              <p className="mb-3">Dinner 4pm - 9pm</p>
              
              <p className="mb-1"><strong>Fridays</strong></p>
              <p className="mb-1">OPEN 4pm - 11pm</p>
              <p className="mb-1">Happy Hour 4pm - 6pm</p>
              <p>Dinner 4pm - 10pm</p>
            </Col>
            <Col md={6}>
              <p className="mb-1"><strong>Saturdays</strong></p>
              <p className="mb-1">OPEN 9am - 11pm</p>
              <p className="mb-1">Brunch 9am - 1pm</p>
              <p className="mb-1">Happy Hour 4pm - 6pm</p>
              <p>Dinner 4pm - 10pm</p>
            </Col>
          </Row>
        </Col>
        
        <Col md={1}></Col>
        
        <Col md={3}>
          <h3>SUBSCRIBE</h3>
          <input type="text" className="form-control mb-2" placeholder="First Name" />
          <input type="text" className="form-control mb-2" placeholder="Last Name" />
          <input type="text" className="form-control mb-3" placeholder="Email Address" />
          <button className="btn btn-light">Sign Up</button>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default function Home() {
  return (
    <main className='d-flex flex-column min-vh-100'>
      <TopMenu />
      <CenterText />
      <BottomFooter />
    </main>
  );
}