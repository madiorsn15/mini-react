import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

function App() {
  // Chemins des images
  const bgImage = "fonds.png"; 

  const skills = [
    { id: 1, title: "compétence 1", tech: "HTML." },
    { id: 2, title: "compétence 2", tech: "CSS." },
    { id: 3, title: "compétence 3", tech: "BOOTSTRAPP." },
    { id: 4, title: "compétence 4", tech: "TAILWIND CSS." },
    { id: 5, title: "compétence 5", tech: "JAVASCRIPT." },
    { id: 6, title: "compétence 6", tech: "REACT JS." },
  ];

  const projects = [1, 2, 3, 4, 5, 6];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      
      {/* 1. LIGNE DÉCORATIVE & NAVBAR */}
      <div style={{ height: '5px', backgroundColor: '#c19a83', width: '100%' }}></div>
      <Navbar bg="white" expand="lg" className="py-3 sticky-top shadow-sm">
        <Container>
          <Navbar.Brand href="/" style={{ fontWeight: '800', fontSize: '1.8rem', color: '#001d3d' }}>
            Madior <span style={{ textTransform: 'uppercase' }}>sane</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav style={{ gap: '2rem' }}>
              <Nav.Link href="#accueil" className="text-secondary fw-medium">Accueil</Nav.Link>
              <Nav.Link href="#projets" className="text-secondary fw-medium">Projets</Nav.Link>
              <Nav.Link href="#contact" className="text-secondary fw-medium">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* 2. SECTION HERO (Titre et fond sombre) */}
      <div id="accueil" style={{ 
        position: 'relative', 
        backgroundImage: `url(${bgImage})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        height: '75vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        color: 'white' 
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 10, 30, 0.85)', zIndex: 1 }}></div>
        <Container className="text-center" style={{ zIndex: 2 }}>
          <h1 style={{ fontSize: '4.5rem', fontWeight: '700', marginBottom: '10px' }}>Mon Portfolio</h1>
          <p style={{ fontSize: '1.5rem', opacity: '0.9' }}>Découvrez mes projets</p>
        </Container>
      </div>

      {/* 3. SECTION COMPÉTENCES (Cartes grises) */}
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5 mt-4" style={{ color: '#001d3d' }}>Mes compétences</h2>
        <Row className="g-4">
          {skills.map((skill) => (
            <Col key={skill.id} xs={12} md={6} lg={4}>
              <Card className="border-0 shadow-sm text-center py-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '10px' }}>
                <Card.Body>
                  <Card.Title className="fw-bold mb-3">{skill.title}</Card.Title>
                  <Card.Text className="text-muted small">{skill.tech}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* 4. SECTION PROJETS (Cartes avec image de code) */}
      <div id="projets" className="py-5" style={{ backgroundColor: '#f0f4f8' }}>
        <Container>
          <h2 className="text-center fw-bold mb-5">Mes projets</h2>
          <Row className="g-4">
            {projects.map((p) => (
              <Col key={p} xs={12} md={6} lg={4}>
                <Card className="border-0 shadow-sm overflow-hidden" style={{ borderRadius: '10px' }}>
                  <Card.Img variant="top" src={bgImage} style={{ height: '220px', objectFit: 'cover' }} />
                  <Card.Body className="py-4">
                    <Card.Title className="fw-bold">Projet {p}</Card.Title>
                    <Card.Text className="text-muted small">Description du projet {p}.</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* 5. SECTION CONTACT (Formulaire épuré) */}
      <Container id="contact" className="py-5 mb-5">
        <h2 className="text-center fw-bold mb-5">Contacter moi</h2>
        <Row className="justify-content-center">
          <Col md={6}>
            <Form>
              <Form.Group className="mb-3">
                <Form.Control type="text" placeholder="Nom:" className="py-2" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="email" placeholder="Email:" className="py-2" />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Control as="textarea" rows={4} placeholder="Message:" />
              </Form.Group>
              <Button variant="primary" className="w-100 py-2 fw-bold shadow-sm" style={{ backgroundColor: '#4285f4', border: 'none' }}>
                Envoyer Message
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>

      {/* 6. FOOTER (Bandeau noir) */}
      <footer style={{ backgroundColor: '#0f172a', color: '#94a3b8', padding: '30px 0' }}>
        <Container className="d-flex justify-content-between align-items-center flex-wrap">
          <p className="mb-0">© 2024 Elhadji Malick Faye. Tous les droits sont réservés.</p>
          <div className="d-flex gap-4">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-reset text-decoration-none">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-reset text-decoration-none">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-reset text-decoration-none">GitHub</a>
          </div>
        </Container>
      </footer>

    </div>
  );
}

export default App;