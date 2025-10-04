// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { RUTAS } from '../routes';

function Home() {
  const [contador, setContador] = useState(0);

  // useEffect para actualizar el título del documento
  useEffect(() => {
    document.title = `SENATI - Visitas: ${contador}`;
    console.log('Componente Home montado o contador actualizado:', contador);
  }, [contador]);

  // useEffect que se ejecuta solo al montar
  useEffect(() => {
    console.log('Home montado por primera vez');
  }, []);

  const incrementarContador = () => {
    setContador(contador + 1);
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '80vh',
      paddingTop: '60px',
      paddingBottom: '60px'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="shadow-lg border-0">
              <Card.Body className="p-5 text-center">
                <h1 className="display-4 fw-bold text-primary mb-4">
                  Bienvenido a SENATI
                </h1>
                <p className="lead text-muted mb-4">
                  Tu futuro profesional comienza aquí. Ofrecemos cursos técnicos de alta calidad 
                  para impulsar tu carrera.
                </p>
                
                <div className="mb-4">
                  <Badge bg="success" className="fs-5 px-4 py-2">
                    Cursos Disponibles: 5
                  </Badge>
                </div>

                <div className="bg-light p-4 rounded mb-4">
                  <h4 className="mb-3">Contador de Visitas</h4>
                  <p className="display-6 text-primary fw-bold mb-3">
                    {contador}
                  </p>
                  <Button 
                    variant="primary" 
                    size="lg" 
                    onClick={incrementarContador}
                  >
                    Incrementar Visitas
                  </Button>
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                  <Button 
                    as={Link} 
                    to={RUTAS.CURSOS} 
                    variant="success" 
                    size="lg"
                    className="px-5"
                  >
                    Ver Cursos
                  </Button>
                  <Button 
                    as={Link} 
                    to={RUTAS.CONTACTO} 
                    variant="outline-primary" 
                    size="lg"
                    className="px-5"
                  >
                    Contáctanos
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Sidebar con información adicional */}
        <Row className="mt-5">
          <Col md={4} className="mb-3">
            <Card className="shadow border-0 h-100">
              <Card.Body>
                <Card.Title className="text-primary">💼 Formación Profesional</Card.Title>
                <Card.Text>
                  Programas técnicos certificados que te preparan para el mercado laboral.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card className="shadow border-0 h-100">
              <Card.Body>
                <Card.Title className="text-primary">👨‍🏫 Instructores Expertos</Card.Title>
                <Card.Text>
                  Aprende de profesionales con años de experiencia en la industria.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card className="shadow border-0 h-100">
              <Card.Body>
                <Card.Title className="text-primary">🏆 Certificación</Card.Title>
                <Card.Text>
                  Obtén certificados reconocidos nacionalmente al completar tus cursos.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;