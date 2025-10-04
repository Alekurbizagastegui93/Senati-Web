// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Acerca from './pages/Acerca';
import Cursos from './pages/Cursos';
import DetalleCurso from './pages/DetalleCurso';
import Contacto from './pages/Contacto';
import { RUTAS } from './routes';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        {/* Navbar fijo en todas las páginas */}
        <Navbar />
        
        {/* Contenido principal */}
        <main className="flex-grow-1">
          <Routes>
            <Route path={RUTAS.INICIO} element={<Home />} />
            <Route path={RUTAS.ACERCA} element={<Acerca />} />
            <Route path={RUTAS.CURSOS} element={<Cursos />} />
            <Route path={RUTAS.CURSO} element={<DetalleCurso />} />
            <Route path={RUTAS.CONTACTO} element={<Contacto />} />
          </Routes>
        </main>
        
        {/* Footer fijo en todas las páginas */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;