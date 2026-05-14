// Importamos React
// React es la librería principal que nos permite crear componentes y trabajar con interfaces dinámicas
import React from 'react';

// Importamos varios iconos desde la librería lucide-react
// estos iconos se usan para mejorar visualmente el menú y la interfaz
import { 

  // Icono de tablero principal o dashboard
  LayoutDashboard, 

  // Icono relacionado con usuarios o propietarios
  Users, 

  // Icono relacionado con mascotas
  PawPrint, 

  // Icono para médicos veterinarios
  Stethoscope, 

  // Icono para consultas o registros
  ClipboardList, 

  // Icono para vacunas
  Syringe, 

  // Icono de cerrar sesión
  LogOut, 

  // Icono de perfil de usuario
  UserCircle,

  // Icono para expedientes médicos
  FolderHeart,

  // Icono para control de vacunas aplicadas
  ShieldCheck

// Cerramos importación de iconos
} from 'lucide-react';

// Importamos herramientas de react-router-dom
import { useNavigate, Link, Outlet } from 'react-router-dom';

// useNavigate sirve para redireccionar páginas mediante código
// Link sirve para navegar entre rutas sin recargar la página
// Outlet sirve para renderizar componentes hijos dependiendo de la ruta actual

// Importamos el archivo CSS con los estilos visuales del dashboard
import './Dashboard.css';

// Declaramos el componente funcional llamado Dashboard
const Dashboard = () => {

  // useNavigate crea una función que permite cambiar de página programáticamente
  const navigate = useNavigate();

  // Función para cerrar sesión
  const handleLogout = () => {

    // navigate('/') redirecciona al usuario hacia la ruta raíz "/"
    // normalmente esta ruta es el login o pantalla principal
    navigate('/');
  };

  // return contiene toda la interfaz visual del dashboard
  return (

    // Contenedor principal de todo el dashboard
    <div className="dashboard-layout">

      {/* Sidebar Izquierdo */}
      {/* aside representa una barra lateral */}
      <aside className="sidebar">

        {/* Encabezado del sidebar */}
        <div className="sidebar-header">

          {/* Icono de huella */}
          {/* color define el color del icono */}
          {/* size define el tamaño */}
          <PawPrint color="#00ff88" size={30} />

          {/* Nombre del sistema */}
          <span>VETERINARIA MAC</span>
        </div>

        {/* Menú lateral */}
        <nav className="sidebar-menu">

          {/* Link crea navegación sin recargar la página */}
          {/* to indica hacia qué ruta irá */}

          {/* Opción Inicio */}
          <Link to="/dashboard" className="menu-item">

            {/* Icono */}
            <LayoutDashboard size={20} />

            {/* Texto */}
            <span>Inicio</span>
          </Link>
          
          {/* Opción Propietarios */}
          <Link to="/dashboard/propietarios" className="menu-item">

            {/* Icono */}
            <Users size={20} />

            {/* Texto */}
            <span>Propietarios</span>
          </Link>

          {/* Opción Mascotas */}
          <Link to="/dashboard/mascotas" className="menu-item">

            {/* Icono */}
            <PawPrint size={20} />

            {/* Texto */}
            <span>Mascotas</span>
          </Link>

          {/* Comentario del desarrollador */}
          {/* NUEVO: Módulo de Expedientes */}

          {/* Opción Expedientes */}
          <Link to="/dashboard/expedientes" className="menu-item">

            {/* Icono */}
            <FolderHeart size={20} />

            {/* Texto */}
            <span>Expedientes</span>
          </Link>

          {/* Opción Médicos */}
          <Link to="/dashboard/medicos" className="menu-item">

            {/* Icono */}
            <Stethoscope size={20} />

            {/* Texto */}
            <span>Médicos</span>
          </Link>

          {/* Opción Consultas */}
          <Link to="/dashboard/consultas" className="menu-item">

            {/* Icono */}
            <ClipboardList size={20} />

            {/* Texto */}
            <span>Consultas</span>
          </Link>

          {/* Opción Catálogo de Vacunas */}
          <Link to="/dashboard/vacunas" className="menu-item">

            {/* Icono */}
            <Syringe size={20} />

            {/* Texto */}
            <span>Cat. Vacunas</span>
          </Link>

          {/* Opción Control Vacunas */}
          <Link to="/dashboard/control-vacunas" className="menu-item">

            {/* Icono */}
            <ShieldCheck size={20} />

            {/* Texto */}
            <span>Control Vacunas</span>
          </Link>

          {/* Opción Especies */}
          <Link to="/dashboard/especies" className="menu-item">

            {/* Icono */}
            <ClipboardList size={20} />

            {/* Texto */}
            <span>Especies</span>
          </Link>
          
          {/* Opción Medicinas */}
          <Link to="/dashboard/medicinas" className="menu-item">

            {/* Icono */}
            <ClipboardList size={20} />

            {/* Texto */}
            <span>Medicinas</span>
          </Link>
        </nav>

        {/* Botón de Salida */}

        {/* div usado como botón */}
        <div

          // Clases CSS
          className="menu-item logout-btn"

          // onClick ejecuta la función handleLogout cuando el usuario hace clic
          onClick={handleLogout}

          // style aplica estilos inline directamente
          style={{

            // marginTop auto empuja el botón hasta abajo del sidebar
            marginTop: 'auto',

            // Color rojo
            color: '#ff4d4d'
          }}
        >

          {/* Icono cerrar sesión */}
          <LogOut size={20} />

          {/* Texto */}
          <span>Cerrar Sesión</span>
        </div>
      </aside>

      {/* Área Principal de Contenido */}

      {/* main representa el contenido principal */}
      <main className="main-content">

        {/* Barra superior */}
        <header className="top-navbar">

          {/* Parte izquierda del navbar */}
          <div className="navbar-left">

            {/* Título principal */}
            <h4
              style={{

                // margin 0 elimina espacios externos
                margin: 0,

                // Color azul
                color: '#00d4ff'
              }}
            >

              PANEL DE CONTROL ADMINISTRATIVO
            </h4>
          </div>
          
          {/* Información del usuario */}
          <div className="user-info">

            {/* Texto bienvenida */}
            <span>

              Bienvenido,a

              {/* strong pone el texto en negritas */}
              <strong>VeterinariaMac</strong>
            </span>

            {/* Contenedor del avatar */}
            <div className="user-avatar">

              {/* Icono usuario */}
              <UserCircle

                // Tamaño del icono
                size={28}

                // Color morado
                color="#9d50bb"
              />
            </div>
          </div>
        </header>

        {/* Contenedor del contenido dinámico */}
        <section className="content-body">

          {/* Outlet renderiza los componentes hijos */}
          {/* dependiendo de la ruta configurada en App.jsx */}
          <Outlet />
        </section>
      </main>
    </div>
  );
};

// Exportamos el componente
// esto permite usar Dashboard en otros archivos
export default Dashboard;