// src/pages/DetalleCurso.jsx
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, ListGroup } from 'react-bootstrap';
import { cursosData } from './Cursos';
import { RUTAS } from '../routes';

function DetalleCurso() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Filtrar el curso por ID
  const curso = cursosData.find(c => c.id === parseInt(id));

  // Si no se encuentra el curso
  if (!curso) {
    return (
      <Container className="py-5 text-center">
        <h2 className="text-danger mb-4">Curso no encontrado</h2>
        <p className="text-muted mb-4">El curso que buscas no existe o fue removido.</p>
        <Button variant="primary" onClick={() => navigate(RUTAS.CURSOS)}>
          Volver a Cursos
        </Button>
      </Container>
    );
  }

  const handleVolverCursos = () => {
    navigate(RUTAS.CURSOS);
  };

  const getNivelColor = (nivel) => {
    switch(nivel) {
      case 'Básico': return 'success';
      case 'Intermedio': return 'warning';
      case 'Avanzado': return 'danger';
      default: return 'secondary';
    }
  };

  // Contenido específico según el curso
  const contenidoCurso = {
    1: ['HTML, CSS y JavaScript', 'React y componentes', 'Node.js y Express', 'Bases de datos MongoDB', 'API REST', 'Despliegue en producción'],
    2: ['Sistemas de motor', 'Transmisión y embrague', 'Sistema eléctrico automotriz', 'Frenos y suspensión', 'Diagnóstico computarizado', 'Mantenimiento preventivo'],
    3: ['Circuitos eléctricos industriales', 'Motores eléctricos', 'Automatización con PLCs', 'Instalaciones de alta tensión', 'Seguridad eléctrica', 'Proyectos industriales'],
    4: ['Gestión de procesos', 'Control de calidad', 'Logística y cadena de suministro', 'Recursos humanos', 'Costos y presupuestos', 'Mejora continua'],
    5: ['Soldadura por arco eléctrico', 'Soldadura MIG y TIG', 'Corte y plegado de metales', 'Lectura de planos', 'Seguridad en taller', 'Proyectos metálicos']
  };

  const requisitos = {
    1: ['Conocimientos básicos de computación', 'Interés por la programación', 'Inglés básico (recomendado)'],
    2: ['Educación secundaria completa', 'Aptitud para trabajo manual', 'Ninguna experiencia previa necesaria'],
    3: ['Conocimientos básicos de electricidad', 'Matemáticas básicas', 'Secundaria completa'],
    4: ['Secundaria completa', 'Habilidades de comunicación', 'Interés por la gestión'],
    5: ['Educación secundaria', 'Buena condición física', 'Ninguna experiencia previa']
  };

  return (
    <Container className="py-5">
      <Button 
        variant="outline-primary" 
        onClick={handleVolverCursos}
        className="mb-4"
      >
        ← Volver a Cursos
      </Button>

      <Row>
        <Col lg={8}>
          <Card className="shadow-lg border-0 mb-4">
            <Card.Body className="p-5">
              <div className="text-center mb-4">
                <span style={{ fontSize: '5rem' }}>{curso.icono}</span>
              </div>
              
              <h1 className="display-5 text-primary text-center mb-4">
                {curso.nombre}
              </h1>
              
              <div className="text-center mb-4">
                <Badge bg={getNivelColor(curso.nivel)} className="fs-6 px-3 py-2">
                  Nivel: {curso.nivel}
                </Badge>
              </div>

              <p className="lead text-muted text-center mb-5">
                {curso.descripcion}
              </p>

              <h3 className="text-primary mb-3">📚 Contenido del Curso</h3>
              <ListGroup className="mb-4">
                {contenidoCurso[curso.id].map((tema, index) => (
                  <ListGroup.Item key={index} className="border-0 border-bottom">
                    <span className="text-primary fw-bold me-2">✓</span>
                    {tema}
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <h3 className="text-primary mb-3">📋 Requisitos</h3>
              <ListGroup className="mb-4">
                {requisitos[curso.id].map((requisito, index) => (
                  <ListGroup.Item key={index} className="border-0 border-bottom">
                    <span className="text-success fw-bold me-2">•</span>
                    {requisito}
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <h3 className="text-primary mb-3">🎯 Lo que aprenderás</h3>
              <Card className="bg-light border-0 mb-4">
                <Card.Body>
                  <p className="mb-2">Al completar este curso, serás capaz de:</p>
                  <ul className="text-muted">
                    <li>Aplicar conocimientos técnicos en situaciones reales</li>
                    <li>Trabajar de manera independiente y en equipo</li>
                    <li>Resolver problemas de forma creativa</li>
                    <li>Obtener certificación reconocida</li>
                  </ul>
                </Card.Body>
              </Card>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow-lg border-0 position-sticky" style={{ top: '100px' }}>
            <Card.Body className="p-4">
              <h4 className="text-center mb-4">Información del Curso</h4>
              
              <div className="mb-3 pb-3 border-bottom">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted">Duración</span>
                  <span className="fw-bold">{curso.duracion}</span>
                </div>
              </div>

              <div className="mb-3 pb-3 border-bottom">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted">Nivel</span>
                  <Badge bg={getNivelColor(curso.nivel)}>{curso.nivel}</Badge>
                </div>
              </div>

              <div className="mb-4 pb-3 border-bottom">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted">Precio</span>
                  <span className="text-primary fw-bold fs-4">{curso.precio}</span>
                </div>
              </div>

              <div className="d-grid gap-2 mb-3">
                <Button variant="success" size="lg">
                  Inscribirme Ahora
                </Button>
                <Button as={Link} to={RUTAS.CONTACTO} variant="outline-primary">
                  Solicitar Información
                </Button>
              </div>

              <Card className="bg-light border-0 mt-4">
                <Card.Body>
                  <h6 className="text-primary mb-3">✨ Beneficios incluidos:</h6>
                  <ul className="list-unstyled mb-0 small">
                    <li className="mb-2">✓ Certificado oficial</li>
                    <li className="mb-2">✓ Material didáctico</li>
                    <li className="mb-2">✓ Acceso a talleres</li>
                    <li className="mb-2">✓ Bolsa de trabajo</li>
                    <li>✓ Seguimiento personalizado</li>
                  </ul>
                </Card.Body>
              </Card>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default DetalleCurso;