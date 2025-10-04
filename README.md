# 🎓 SENATI Educativo - Plataforma Web de Cursos Técnicos

Una aplicación web moderna desarrollada con React y Vite que simula una plataforma educativa para cursos técnicos profesionales. La aplicación presenta una interfaz completa para explorar cursos, obtener información detallada y contactar con la institución.

## 🚀 Características Principales

### 📱 Navegación y Estructura
- **Sistema de Rutas Completo**: Implementado con React Router DOM
- **Navegación Responsiva**: Navbar con menú colapsable para dispositivos móviles
- **Layout Consistente**: Header fijo, contenido principal y footer en todas las páginas
- **Diseño Responsivo**: Optimizado para desktop, tablet y móvil

### 🏠 Página de Inicio (Home)
- **Contador Interactivo**: Sistema de contador de visitas con useState y useEffect
- **Título Dinámico**: El título del documento se actualiza automáticamente
- **Diseño Atractivo**: Gradiente de fondo y cards informativos
- **Navegación Rápida**: Botones directos a cursos y contacto
- **Información Institucional**: Cards con beneficios y características

### 📚 Sistema de Cursos
- **Catálogo Completo**: 5 cursos técnicos especializados
- **Información Detallada**: Precio, duración, nivel y descripción
- **Navegación por Categorías**: Filtrado por nivel (Básico, Intermedio, Avanzado)
- **Diseño de Cards**: Presentación visual atractiva con iconos
- **Enlaces Dinámicos**: Navegación a páginas de detalle

### 🔍 Páginas de Detalle de Curso
- **Información Completa**: Contenido del curso, requisitos y objetivos
- **Diseño de Dos Columnas**: Información principal y sidebar con datos del curso
- **Navegación Intuitiva**: Botones de regreso y acciones
- **Contenido Específico**: Temas y requisitos únicos por curso
- **Call-to-Actions**: Botones de inscripción y contacto

### 📞 Sistema de Contacto
- **Formulario Validado**: Implementado con Formik y Yup
- **Validación en Tiempo Real**: Mensajes de error dinámicos
- **Campos Requeridos**: Nombre, email y mensaje con validaciones específicas
- **Feedback Visual**: Estados de carga y confirmación
- **Información de Contacto**: Dirección, teléfono y email institucional

### ℹ️ Página Acerca de
- **Misión y Visión**: Información institucional completa
- **Valores Corporativos**: Cards interactivos con efectos hover
- **Animaciones**: Transiciones suaves y efectos visuales
- **Diseño Interactivo**: Estados hover con transformaciones CSS

## 🛠️ Tecnologías Implementadas

### Frontend Framework
- **React 19.1.1**: Framework principal con hooks modernos
- **Vite 7.1.7**: Build tool y servidor de desarrollo
- **React Router DOM 7.9.3**: Enrutamiento y navegación

### UI y Estilos
- **Bootstrap 5.3.8**: Framework CSS para diseño responsivo
- **React Bootstrap 2.10.10**: Componentes React de Bootstrap
- **CSS Personalizado**: Estilos customizados y animaciones
- **React Icons 5.5.0**: Iconografía moderna

### Formularios y Validación
- **Formik 2.4.6**: Manejo de formularios
- **Yup 1.7.1**: Validación de esquemas
- **Validación en Tiempo Real**: Feedback inmediato al usuario

### Herramientas de Desarrollo
- **ESLint**: Linting y calidad de código
- **Dotenv 17.2.2**: Manejo de variables de entorno

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Navbar.jsx     # Barra de navegación principal
│   └── Footer.jsx     # Pie de página con redes sociales
├── pages/              # Páginas principales de la aplicación
│   ├── Home.jsx       # Página de inicio con contador
│   ├── Acerca.jsx     # Información institucional
│   ├── Cursos.jsx     # Catálogo de cursos
│   ├── DetalleCurso.jsx # Detalle individual de curso
│   └── Contacto.jsx  # Formulario de contacto
├── routes.js          # Configuración de rutas
├── App.jsx            # Componente principal
├── main.jsx          # Punto de entrada
└── index.css         # Estilos globales
```

## 🎨 Características de Diseño

### Responsive Design
- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: Adaptación a diferentes tamaños de pantalla
- **Navegación Móvil**: Menú colapsable para dispositivos pequeños

### Interactividad
- **Efectos Hover**: Animaciones en cards y botones
- **Transiciones Suaves**: CSS transitions para mejor UX
- **Estados Visuales**: Feedback visual en formularios
- **Animaciones**: Efectos de entrada y salida

### Accesibilidad
- **Navegación por Teclado**: Soporte completo para navegación
- **Contraste**: Colores con buen contraste
- **Semántica HTML**: Estructura semántica correcta
- **Labels**: Etiquetas descriptivas en formularios

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

### Scripts Disponibles
- `npm run dev`: Servidor de desarrollo con hot reload
- `npm run build`: Construcción para producción
- `npm run preview`: Previsualización del build
- `npm run lint`: Verificación de código con ESLint

## 📊 Funcionalidades Técnicas

### Gestión de Estado
- **useState**: Manejo de estado local en componentes
- **useEffect**: Efectos secundarios y ciclo de vida
- **Hooks Personalizados**: Lógica reutilizable

### Navegación
- **React Router**: Enrutamiento declarativo
- **Navegación Programática**: useNavigate para navegación dinámica
- **Parámetros de URL**: useParams para datos dinámicos

### Validación de Formularios
- **Formik**: Manejo de estado de formularios
- **Yup**: Esquemas de validación
- **Validación en Tiempo Real**: Feedback inmediato

### Optimización
- **Lazy Loading**: Carga diferida de componentes
- **CSS Optimizado**: Estilos eficientes
- **Build Optimizado**: Vite para builds rápidos

## 🎯 Cursos Disponibles

1. **Desarrollo Web Full Stack** 💻
   - Precio: S/. 1,200
   - Duración: 6 meses
   - Nivel: Intermedio

2. **Mecánica Automotriz** 🔧
   - Precio: S/. 1,500
   - Duración: 8 meses
   - Nivel: Básico

3. **Electricidad Industrial** ⚡
   - Precio: S/. 1,350
   - Duración: 7 meses
   - Nivel: Intermedio

4. **Administración Industrial** 📊
   - Precio: S/. 1,100
   - Duración: 5 meses
   - Nivel: Básico

5. **Soldadura y Metalmecánica** 🔥
   - Precio: S/. 1,400
   - Duración: 6 meses
   - Nivel: Básico

## 📞 Información de Contacto

- **Dirección**: Av. 2 s/n - Urbanización Aproviser II, Talara - Perú
- **Teléfono**: +51 929015248
- **Email**: Urbi-Dioses@senati.edu.pe
- **Horario**: Lun - Vie: 8:00 AM - 6:00 PM

## 🔧 Configuración de Desarrollo

### Variables de Entorno
El proyecto está configurado para manejar variables de entorno con dotenv.

### ESLint
Configuración de ESLint para mantener calidad de código:
- Reglas de React Hooks
- Reglas de React Refresh
- Configuración global de JavaScript

### Vite
Configuración optimizada de Vite para:
- Hot Module Replacement (HMR)
- Build optimizado
- Servidor de desarrollo rápido

## 📈 Próximas Mejoras

- [ ] Integración con backend real
- [ ] Sistema de autenticación
- [ ] Panel de administración
- [ ] Sistema de pagos
- [ ] Notificaciones en tiempo real
- [ ] PWA (Progressive Web App)
- [ ] Internacionalización (i18n)

## 🤝 Contribución

Este proyecto fue desarrollado como una demostración de habilidades en React, mostrando:
- Manejo de estado con hooks
- Enrutamiento con React Router
- Formularios con validación
- Diseño responsivo
- Componentes reutilizables
- Mejores prácticas de React

## 📄 Licencia

Este proyecto es una demostración educativa desarrollada para fines de aprendizaje y portafolio.

---

**Desarrollado con ❤️ usando React, Vite y Bootstrap**
