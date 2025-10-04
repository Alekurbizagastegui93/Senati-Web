// src/pages/Contacto.jsx
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

// Esquema de validación con Yup
const validationSchema = Yup.object({
  nombre: Yup.string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .required('El nombre es requerido'),
  email: Yup.string()
    .email('Email inválido')
    .required('El email es requerido'),
  mensaje: Yup.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .required('El mensaje es requerido')
});

function Contacto() {
  // Valores iniciales del formulario
  const initialValues = {
    nombre: '',
    email: '',
    mensaje: ''
  };

  // Manejador del submit
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Datos del formulario:', values);
    
    // Simular envío
    setTimeout(() => {
      alert(`¡Gracias ${values.nombre}! Tu mensaje ha sido enviado exitosamente. Te contactaremos pronto al correo: ${values.email}`);
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-4 text-center text-primary mb-3">
            Contáctanos
          </h1>
          <p className="lead text-center text-muted">
            ¿Tienes alguna duda? Estamos aquí para ayudarte
          </p>
        </Col>
      </Row>

      <Row>
        <Col lg={8} className="mx-auto">
          <Card className="shadow-lg border-0">
            <Card.Body className="p-5">
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, errors, touched }) => (
                  <Form>
                    {/* Campo Nombre */}
                    <div className="mb-4">
                      <label htmlFor="nombre" className="form-label fw-bold">
                        Nombre Completo <span className="text-danger">*</span>
                      </label>
                      <Field
                        type="text"
                        name="nombre"
                        id="nombre"
                        className={`form-control form-control-lg ${
                          errors.nombre && touched.nombre ? 'is-invalid' : ''
                        }`}
                        placeholder="Ingresa tu nombre completo"
                      />
                      <ErrorMessage 
                        name="nombre" 
                        component="div" 
                        className="text-danger mt-2 small"
                      />
                    </div>

                    {/* Campo Email */}
                    <div className="mb-4">
                      <label htmlFor="email" className="form-label fw-bold">
                        Correo Electrónico <span className="text-danger">*</span>
                      </label>
                      <Field
                        type="email"
                        name="email"
                        id="email"
                        className={`form-control form-control-lg ${
                          errors.email && touched.email ? 'is-invalid' : ''
                        }`}
                        placeholder="tu@email.com"
                      />
                      <ErrorMessage 
                        name="email" 
                        component="div" 
                        className="text-danger mt-2 small"
                      />
                    </div>

                    {/* Campo Mensaje */}
                    <div className="mb-4">
                      <label htmlFor="mensaje" className="form-label fw-bold">
                        Mensaje <span className="text-danger">*</span>
                      </label>
                      <Field
                        as="textarea"
                        name="mensaje"
                        id="mensaje"
                        rows="5"
                        className={`form-control form-control-lg ${
                          errors.mensaje && touched.mensaje ? 'is-invalid' : ''
                        }`}
                        placeholder="Escribe tu consulta aquí..."
                      />
                      <ErrorMessage 
                        name="mensaje" 
                        component="div" 
                        className="text-danger mt-2 small"
                      />
                    </div>

                    {/* Botón Submit */}
                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Información de contacto adicional */}
      <Row className="mt-5">
        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm h-100">
            <Card.Body>
              <div className="display-4 text-primary mb-3">📍</div>
              <Card.Title className="text-primary">Dirección</Card.Title>
              <Card.Text className="text-muted">
                Av. 2 s/n - Urbanización Aproviser II<br />
                Talara - Perú
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm h-100">
            <Card.Body>
              <div className="display-4 text-primary mb-3">📞</div>
              <Card.Title className="text-primary">Teléfono</Card.Title>
              <Card.Text className="text-muted">
                +51 929015248<br />
                Lun - Vie: 8:00 AM - 6:00 PM
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-4">
          <Card className="text-center border-0 shadow-sm h-100">
            <Card.Body>
              <div className="display-4 text-primary mb-3">📧</div>
              <Card.Title className="text-primary">Email</Card.Title>
              <Card.Text className="text-muted">
                Urbi-Dioses@senati.edu.pe<br />
                Respuesta en 24 horas
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Contacto;