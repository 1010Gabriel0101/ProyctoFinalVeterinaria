// Importamos React para poder crear componentes en React
// También importamos useState y useEffect, que son Hooks
// useState sirve para guardar datos dinámicos
// useEffect sirve para ejecutar código automáticamente cuando el componente carga o cambia algo
import React, { useState, useEffect } from 'react';

// Importamos la configuración de la API
// Esto normalmente contiene la conexión hacia el backend usando Axios
import api from '../services/api';

// Importamos iconos de la librería lucide-react
// Edit = icono de editar
// Trash2 = icono de eliminar
// Save = icono de guardar
// X = icono de cancelar/cerrar
// FolderOpen = icono de carpeta abierta
import { Edit, Trash2, Save, X, FolderOpen } from 'lucide-react';

// Importamos el archivo CSS que contiene los estilos visuales de este componente
import './Expedientes.css';

// Creamos el componente funcional llamado Expedientes
const Expedientes = () => {

  // Creamos un estado llamado expedientes
  // Aquí guardaremos todos los expedientes obtenidos desde el backend
  // useState([]) significa que inicia como un arreglo vacío
  const [expedientes, setExpedientes] = useState([]);

  // Estado para guardar las mascotas disponibles
  // Es decir, mascotas que todavía no tienen expediente
  const [mascotasDisponibles, setMascotasDisponibles] = useState([]);

  // Estado que controla si el modal aparece o no
  // false = oculto
  // true = visible
  const [showModal, setShowModal] = useState(false);

  // Estado para saber si estamos editando o creando
  // false = crear nuevo
  // true = editar existente
  const [editMode, setEditMode] = useState(false);

  // Estado para guardar el ID del expediente seleccionado
  // Esto sirve cuando editamos o eliminamos
  const [selectedId, setSelectedId] = useState(null);

  // Creamos un objeto con los valores iniciales del formulario
  // Esto ayuda a reutilizar los mismos datos cuando limpiamos el formulario
  const initialForm = {

    // ID de la mascota seleccionada
    id_mascota: '',

    // Fecha actual en formato YYYY-MM-DD
    // new Date() obtiene la fecha actual
    // toISOString() convierte a formato internacional
    // split('T')[0] separa la fecha de la hora y toma solo la fecha
    fecha_apertura: new Date().toISOString().split('T')[0],

    // Campo para alergias
    alergias_conocidas: '',

    // Por defecto el expediente inicia como activo
    activo: true
  };

  // Estado que almacena los datos del formulario
  // Aquí se guardan temporalmente los datos escritos por el usuario
  const [nuevo, setNuevo] = useState(initialForm);

  // Función asíncrona para cargar datos desde el backend
  const cargarDatos = async () => {

    // try sirve para intentar ejecutar código que puede fallar
    try {

      // Promise.all ejecuta varias peticiones al mismo tiempo
      // Esto hace más eficiente la carga de datos
      const [resExp, resMas] = await Promise.all([

        // Petición para obtener todos los expedientes
        api.get('/expedientes'),

        // Petición para obtener mascotas sin expediente
        api.get('/expedientes/mascotas-sin-expediente')
      ]);

      // Guardamos los expedientes obtenidos en el estado
      setExpedientes(resExp.data);

      // Guardamos las mascotas disponibles
      setMascotasDisponibles(resMas.data);

    } catch (error) {

      // Si ocurre un error, lo mostramos en consola
      console.error("Error al cargar datos:", error);
    }
  };

  // useEffect ejecuta código automáticamente cuando el componente carga
  // Aquí lo usamos para cargar los datos al abrir la pantalla
  // [] significa que solo se ejecuta una vez
  useEffect(() => { cargarDatos(); }, []);

  // Función para activar la edición
  const handleEdit = (exp) => {

    // Mostramos en consola qué expediente se está editando
    // Esto sirve para depuración
    console.log("Editando expediente:", exp.id_expediente);

    // Activamos el modo edición
    setEditMode(true);

    // Guardamos el ID del expediente seleccionado
    setSelectedId(exp.id_expediente);

    // Cargamos los datos del expediente en el formulario
    setNuevo({

      // Obtenemos el ID de la mascota
      // ?. evita errores si mascota viene null
      id_mascota: exp.mascota?.id_mascota,

      // Fecha del expediente
      fecha_apertura: exp.fecha_apertura,

      // Alergias
      alergias_conocidas: exp.alergias_conocidas,

      // Estado activo/inactivo
      activo: exp.activo
    });

    // Mostramos el modal
    setShowModal(true);
  };

  // Función para eliminar expediente
  const handleDelete = async (id) => {

    // confirm muestra una ventana preguntando si el usuario está seguro
    if (window.confirm("¿Estás seguro de eliminar este expediente?")) {

      try {

        // Enviamos petición DELETE al backend
        await api.delete(`/expedientes/${id}`);

        // Recargamos los datos después de eliminar
        cargarDatos();

      } catch (error) {

        // Mostramos mensaje de error
        alert("Error al eliminar el expediente.");
      }
    }
  };

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {

    // preventDefault evita que el formulario recargue la página
    e.preventDefault();

    try {

      // Creamos el objeto que enviaremos al backend
      const dataAEnviar = {

        // Fecha de apertura
        fecha_apertura: nuevo.fecha_apertura,

        // Alergias
        alergias_conocidas: nuevo.alergias_conocidas,

        // Estado activo
        activo: nuevo.activo,

        // Mascota asociada
        mascota: {

          // parseInt convierte el valor a entero
          // Esto es importante porque los select normalmente regresan texto
          id_mascota: parseInt(nuevo.id_mascota)
        }
      };

      // Si estamos editando
      if (editMode) {

        // Enviamos PUT para actualizar
        await api.put(`/expedientes/${selectedId}`, dataAEnviar);

        // Mostramos mensaje
        alert("Expediente actualizado.");

      } else {

        // Si no estamos editando, creamos nuevo expediente
        await api.post('/expedientes', dataAEnviar);

        // Mensaje de éxito
        alert("Expediente abierto con éxito.");
      }

      // Cerramos modal
      cerrarModal();

      // Recargamos datos
      cargarDatos();

    } catch (error) {

      // Error general
      alert("Error en la operación.");
    }
  };

  // Función para cerrar el modal
  const cerrarModal = () => {

    // Ocultamos modal
    setShowModal(false);

    // Quitamos modo edición
    setEditMode(false);

    // Reiniciamos formulario
    setNuevo(initialForm);
  };

  // return contiene todo lo que se mostrará en pantalla
  return (

    // Contenedor principal
    <div className="propietarios-container">

      {/* Encabezado */}
      <div className="header-section">

        {/* Título principal */}
        <h2 style={{ color: '#00ffcc', textShadow: '0 0 10px #00ffcc' }}>

            {/* Icono */}
            <FolderOpen style={{marginRight: '10px'}}/>

            {/* Texto */}
            Expedientes Clínicos
        </h2>

        {/* Botón para abrir modal */}
        <button
          className="btn-add"
          style={{ backgroundColor: '#00ffcc', color: '#000' }}

          // onClick ejecuta funciones al dar clic
          onClick={() => {

            // Quitamos modo edición
            setEditMode(false);

            // Mostramos modal
            setShowModal(true);
          }}
        >
          + Abrir Expediente
        </button>
      </div>

      {/* Contenedor responsive para tabla */}
      <div className="table-responsive">

        {/* Tabla */}
        <table className="custom-table">

          {/* Encabezado de tabla */}
          <thead>
            <tr>
              <th>ID</th>
              <th>Mascota</th>
              <th>Apertura</th>
              <th>Alergias</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          {/* Cuerpo de tabla */}
          <tbody>

            {/* map recorre todos los expedientes */}
            {expedientes.map((exp) => (

              // Cada fila representa un expediente
              <tr key={exp.id_expediente}>

                {/* ID */}
                <td>{exp.id_expediente}</td>

                {/* Nombre mascota */}
                <td
                  style={{
                    color: '#ff00ff',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}

                  // Al dar clic editamos
                  onClick={() => handleEdit(exp)}
                >

                  {/* Nombre mascota */}
                  {exp.mascota?.nombre}
                </td>

                {/* Fecha */}
                <td>{exp.fecha_apertura}</td>

                {/* Alergias */}
                <td>{exp.alergias_conocidas || 'Ninguna'}</td>

                {/* Estado */}
                <td>

                  {/* Clase dinámica */}
                  <span className={exp.activo ? "status-active" : "status-inactive"}>

                    {/* Texto dinámico */}
                    {exp.activo ? 'ACTIVO' : 'INACTIVO'}
                  </span>
                </td>

                {/* Acciones */}
                <td>

                  {/* Contenedor botones */}
                  <div style={{ display: 'flex', gap: '10px' }}>

                    {/* Botón editar */}
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(exp)}
                      title="Editar"
                    >
                      <Edit size={16}/>
                    </button>

                    {/* Botón eliminar */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(exp.id_expediente)}
                      title="Eliminar"
                    >
                      <Trash2 size={16}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Si showModal es true mostramos el modal */}
      {showModal && (

        // Fondo oscuro del modal
        <div className="modal-overlay">

          {/* Contenido del modal */}
          <div
            className="modal-content"

            // Color dinámico dependiendo si editamos o creamos
            style={{
              border: editMode
                ? '2px solid #fbff00'
                : '2px solid #00ffcc'
            }}
          >

            {/* Título modal */}
            <h3 style={{ color: editMode ? '#fbff00' : '#00ffcc' }}>

              {/* Texto dinámico */}
              {editMode ? 'Editar Expediente' : 'Nuevo Expediente'}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>

              {/* Grid de formulario */}
              <div
                className="form-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '15px'
                }}
              >

                {/* Grupo mascota */}
                <div className="input-group">

                  <label>Mascota</label>

                  {/* Select */}
                  <select
                    value={nuevo.id_mascota}

                    // Actualizamos estado al cambiar
                    onChange={e =>
                      setNuevo({
                        ...nuevo,
                        id_mascota: e.target.value
                      })
                    }

                    required

                    // Si editamos, bloqueamos el select
                    disabled={editMode}
                  >

                    {/* Si estamos editando */}
                    {editMode ? (

                        <option value={nuevo.id_mascota}>
                            {expedientes.find(e => e.id_expediente === selectedId)?.mascota?.nombre}
                        </option>

                    ) : (

                        <>
                            <option value="">Selecciona...</option>

                            {/* Recorremos mascotas disponibles */}
                            {mascotasDisponibles.map(m => (

                                <option
                                  key={m.id_mascota}
                                  value={m.id_mascota}
                                >
                                  {m.nombre}
                                </option>
                            ))}
                        </>
                    )}
                  </select>
                </div>

                {/* Fecha apertura */}
                <div className="input-group">

                  <label>Fecha Apertura</label>

                  <input
                    type="date"
                    value={nuevo.fecha_apertura}

                    // Actualizamos estado
                    onChange={e =>
                      setNuevo({
                        ...nuevo,
                        fecha_apertura: e.target.value
                      })
                    }

                    required
                  />
                </div>

                {/* Estado */}
                <div className="input-group">

                  <label>Estado</label>

                  <select
                    value={nuevo.activo}

                    // Convertimos texto a booleano
                    onChange={e =>
                      setNuevo({
                        ...nuevo,
                        activo: e.target.value === 'true'
                      })
                    }
                  >
                    <option value="true">ACTIVO</option>
                    <option value="false">INACTIVO</option>
                  </select>
                </div>

                {/* Alergias */}
                <div
                  className="input-group"
                  style={{ gridColumn: 'span 2' }}
                >

                  <label>Alergias Conocidas</label>

                  <textarea
                    value={nuevo.alergias_conocidas}

                    // Actualizamos textarea
                    onChange={e =>
                      setNuevo({
                        ...nuevo,
                        alergias_conocidas: e.target.value
                      })
                    }

                    // Estilos
                    style={{
                      width: '100%',
                      background: '#111',
                      color: '#fff',
                      border: '1px solid #333',
                      padding: '10px',
                      borderRadius: '8px'
                    }}

                    rows="3"
                  />
                </div>
              </div>

              {/* Botones modal */}
              <div
                className="modal-actions"
                style={{
                  marginTop: '20px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '10px'
                }}
              >

                {/* Botón cancelar */}
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="btn-delete"
                  style={{padding: '10px 20px'}}
                >
                  <X size={16}/> Cancelar
                </button>

                {/* Botón guardar */}
                <button
                  type="submit"
                  className="btn-add"

                  style={{
                    backgroundColor: editMode ? '#fbff00' : '#00ffcc',
                    color: '#000',
                    padding: '10px 20px'
                  }}
                >
                    <Save size={16}/>

                    {/* Texto dinámico */}
                    {editMode ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Exportamos el componente
// Esto permite usarlo en otras partes del proyecto
export default Expedientes;