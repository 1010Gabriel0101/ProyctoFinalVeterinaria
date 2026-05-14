// Importamos React para poder usar JSX
import React from 'react';

// Importamos herramientas de React Router para manejar rutas en la aplicación
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Cada componente representa una página distinta del sistema

import Login from './pages/Login'; // Página de inicio de sesión
import Dashboard from './pages/Dashboard'; // Layout principal después del login
import Mascotas from './pages/Mascotas'; // Gestión de mascotas
import Especies from './pages/Especies'; // Catálogo de especies
import Propietarios from './pages/Propietarios'; // Gestión de propietarios
import Medicos from './pages/Medicos'; // Gestión de médicos
import Expedientes from './pages/Expedientes'; // Expedientes clínicos
import Consultas from './pages/Consultas'; // Consultas médicas
import Medicinas from './pages/Medicinas'; // Catálogo de medicamentos
import Vacunas from './pages/Vacunas'; // Catálogo de vacunas
import ControlVacunas from './pages/ControlVacunas'; // Control de vacunas aplicadas
import Inicio from './pages/Inicio'; // Página de inicio dentro del dashboard

// Componente principal de la aplicación
function App() {

  return (

    // Router envuelve toda la aplicación para habilitar navegación
    <Router>

      {/* Definimos todas las rutas del sistema */}
      <Routes>

        {/* Ruta raíz: página de login */}
        <Route path="/" element={<Login />} />

        {/* Ruta base del dashboard (layout principal) */}
        <Route path="/dashboard" element={<Dashboard />}>

          {/* Ruta por defecto dentro del dashboard */}
          <Route index element={<Inicio />} />

          {/* Gestión de propietarios */}
          <Route path="propietarios" element={<Propietarios />} />

          {/* Gestión de mascotas */}
          <Route path="mascotas" element={<Mascotas />} />

          {/* Expedientes clínicos */}
          <Route path="expedientes" element={<Expedientes />} />

          {/* Médicos del sistema */}
          <Route path="medicos" element={<Medicos />} />

          {/* Consultas médicas */}
          <Route path="consultas" element={<Consultas />} />

          {/* Medicamentos */}
          <Route path="medicinas" element={<Medicinas />} />

          {/* Catálogo de vacunas */}
          <Route path="vacunas" element={<Vacunas />} />

          {/* Control de vacunas aplicadas (nuevo módulo agregado) */}
          <Route path="control-vacunas" element={<ControlVacunas />} />

          {/* Catálogo de especies */}
          <Route path="especies" element={<Especies />} />

        </Route>

        {/* Si la ruta no existe, redirige al login */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

    </Router>
  );
}

// Exportamos el componente principal de la aplicación
export default App;