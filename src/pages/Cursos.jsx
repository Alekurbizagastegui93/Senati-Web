// src/pages/Cursos.jsx
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Array de cursos ficticios
export const cursosData = [
  {
    id: 1,
    nombre: 'Desarrollo Web Full Stack',
    descripcion: 'Aprende a crear aplicaciones web completas usando tecnologías modernas como React, Node.js y MongoDB.',
    precio: 'S/. 1,200',
    duracion: '6 meses',
    nivel: 'Intermedio',
    icono: '💻'
  },
  {
    id: 2,
    nombre: 'Mecánica Automotriz',
    descripcion: 'Domina el mantenimiento y reparación de vehículos modernos con tecnología de última generación.',
    precio: 'S/. 1,500',
    duracion: '8 meses',
    nivel: 'Básico',
    icono: '🔧'
  },
  {
    id: 3,
    nombre: 'Electricidad Industrial',
    descripcion: 'Especialízate en instalaciones eléctricas industriales, automatización y control de procesos.',
    precio: 'S/. 1,350',
    duracion: '7 meses',
    nivel: 'Intermedio',
    icono: '⚡'
  },
  {
    id: 4,
    nombre: 'Administración Industrial',
    descripcion: 'Aprende a gestionar procesos productivos, recursos humanos y optimización de la producción.',
    precio: 'S/. 1,100',
    duracion: '5 meses',
    nivel: 'Básico',
    icono: '📊'
  },
  {
    id: 5,
    nombre: 'Soldadura y Metalmecánica',
    descripcion: 'Conviértete en experto en técnicas de soldadura, corte y manufactura de estructuras metálicas.',
    precio: 'S/. 1,400',
    duracion: '6 meses',
    nivel: 'Básico',
    icono: '🔥'
  }
];

function Cursos() {
  const getNivelColor = (nivel) => {
    switch(nivel) {
      case 'Básico': return 'success';
      case 'Intermedio': return 'warning';
      case 'Avanzado': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-4 text-center text-primary mb-3">
            Nuestros Cursos
          </h1>
          <p className="lead text-center text-muted">
            Explora nuestra oferta educativa y encuentra el curso perfecto para tu desarrollo profesional
          </p>
        </Col>
      </Row>

      <Row>
        {cursosData.map((curso) => (
          <Col key={curso.id} md={6} lg={4} className="mb-4">
            <Card className="shadow-sm border-0 h-100 hover-card">
              <Card.Body className="d-flex flex-column">
                <div className="text-center mb-3">
                  <span style={{ fontSize: '3rem' }}>{curso.icono}</span>
                </div>
                
                <Card.Title className="text-primary text-center mb-3">
                  {curso.nombre}
                </Card.Title>
                
                <Card.Text className="text-muted flex-grow-1">
                  {curso.descripcion}
                </Card.Text>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">
                      <strong>Duración:</strong> {curso.duracion}
                    </span>
                    <Badge bg={getNivelColor(curso.nivel)}>
                      {curso.nivel}
                    </Badge>
                  </div>
                  <div className="text-primary fw-bold fs-5">
                    {curso.precio}
                  </div>
                </div>
                
                <Button 
                  as={Link} 
                  to={`/curso/${curso.id}`}
                  variant="primary" 
                  className="w-100"
                >
                  Ver Detalles
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-light border-0">
            <Card.Body className="text-center p-4">
              <h4 className="text-primary mb-3">¿No encuentras lo que buscas?</h4>
              <p className="text-muted mb-3">
                Contáctanos para más información sobre cursos especializados y programas personalizados
              </p>
              <Button as={Link} to="/contacto" variant="success" size="lg">
                Contáctanos Ahora
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Cursos;