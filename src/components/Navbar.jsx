// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';
import { RUTAS } from '../routes';

function Navbar() {
  return (
    <BSNavbar bg="primary" variant="dark" expand="lg" sticky="top">
      <Container>
        <BSNavbar.Brand as={Link} to={RUTAS.INICIO}>
          🎓 SENATI Educativo
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to={RUTAS.INICIO}>
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to={RUTAS.ACERCA}>
              Acerca de
            </Nav.Link>
            <Nav.Link as={Link} to={RUTAS.CURSOS}>
              Cursos
            </Nav.Link>
            <Nav.Link as={Link} to={RUTAS.CONTACTO}>
              Contacto
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;