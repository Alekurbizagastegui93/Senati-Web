// src/pages/Acerca.jsx
import { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function Acerca() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleMouseEnter = (cardId) => {
    setHoveredCard(cardId);
    console.log('Mouse sobre card:', cardId);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  const cardStyle = (cardId) => ({
    transform: hoveredCard === cardId ? 'scale(1.05)' : 'scale(1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  });

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-4 text-center text-primary mb-4">
            Acerca de SENATI
          </h1>
          <p className="lead text-center text-muted">
            Formando profesionales técnicos de excelencia desde hace más de 50 años
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h3 className="text-primary mb-3">🎯 Nuestra Misión</h3>
              <p className="text-muted">
                Formar y capacitar profesionales técnicos altamente competitivos, 
                brindando servicios de formación profesional y capacitación para 
                el desarrollo de la industria nacional.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h3 className="text-primary mb-3">👁️ Nuestra Visión</h3>
              <p className="text-muted">
                Ser reconocidos como la mejor institución de formación profesional 
                técnica en el país, referente en innovación educativa y vinculación 
                con el sector productivo.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h2 className="text-center text-primary mb-4">Nuestros Valores</h2>
        </Col>
      </Row>

      <Row>
        <Col md={4} className="mb-4">
          <Card 
            className="shadow border-0 h-100"
            style={cardStyle('card1')}
            onMouseEnter={() => handleMouseEnter('card1')}
            onMouseLeave={handleMouseLeave}
          >
            <Card.Body className="text-center">
              <div className="display-4 mb-3">🎓</div>
              <Card.Title className="text-primary">Excelencia</Card.Title>
              <Card.Text className="text-muted">
                Buscamos la máxima calidad en todos nuestros procesos educativos 
                y servicios ofrecidos.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card 
            className="shadow border-0 h-100"
            style={cardStyle('card2')}
            onMouseEnter={() => handleMouseEnter('card2')}
            onMouseLeave={handleMouseLeave}
          >
            <Card.Body className="text-center">
              <div className="display-4 mb-3">🤝</div>
              <Card.Title className="text-primary">Integridad</Card.Title>
              <Card.Text className="text-muted">
                Actuamos con honestidad, transparencia y ética en todas 
                nuestras acciones.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card 
            className="shadow border-0 h-100"
            style={cardStyle('card3')}
            onMouseEnter={() => handleMouseEnter('card3')}
            onMouseLeave={handleMouseLeave}
          >
            <Card.Body className="text-center">
              <div className="display-4 mb-3">💡</div>
              <Card.Title className="text-primary">Innovación</Card.Title>
              <Card.Text className="text-muted">
                Incorporamos nuevas tecnologías y metodologías para mejorar 
                continuamente.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-primary text-white shadow-lg border-0">
            <Card.Body className="p-5 text-center">
              <h3 className="mb-3">¿Por qué elegirnos?</h3>
              <p className="lead mb-0">
                Contamos con moderna infraestructura, equipamiento de última generación, 
                instructores certificados y convenios con las principales empresas del país 
                para garantizar la inserción laboral de nuestros egresados.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Acerca;