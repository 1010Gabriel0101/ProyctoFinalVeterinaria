// Importamos React y los hooks useState y useEffect
// useState sirve para crear variables dinámicas que cambian en tiempo real
// useEffect sirve para ejecutar funciones automáticamente cuando el componente carga
import React, { useState, useEffect } from 'react';

// Importamos la configuración personalizada de axios
// esto nos permite hacer peticiones al backend de manera más sencilla
import api from '../services/api';

// Importamos iconos desde lucide-react
// estos iconos se utilizan visualmente en botones, títulos y formularios
import { Syringe, Calendar, User, PawPrint, Edit, Trash2, Save, X } from 'lucide-react';

// Importamos el archivo CSS donde están los estilos visuales
import './Vacunas.css'; 

// Declaramos el componente funcional llamado ControlVacunas
const ControlVacunas = () => {

  // historial almacena todas las vacunas aplicadas
  // setHistorial actualiza esa información
  const [historial, setHistorial] = useState([]);

  // expedientes almacena todos los expedientes de mascotas
  const [expedientes, setExpedientes] = useState([]);

  // medicos almacena todos los médicos disponibles
  const [medicos, setMedicos] = useState([]);

  // catalogo almacena las vacunas disponibles
  const [catalogo, setCatalogo] = useState([]);

  // Variable que controla si el modal está abierto o cerrado
  const [showModal, setShowModal] = useState(false);

  // Variable que indica si estamos editando un registro
  // false = nuevo registro
  // true = edición
  const [editMode, setEditMode] = useState(false);

  // Guarda el id del registro seleccionado para editar
  const [selectedId, setSelectedId] = useState(null);

  // Objeto con los valores iniciales del formulario
  const initialForm = {

    // id del expediente
    // inicia vacío porque aún no se selecciona una mascota
    id_expediente: '',

    // id de la vacuna
    id_vacuna: '',

    // id del médico
    id_medico: '',

    // Fecha actual
    // new Date obtiene la fecha actual
    // toISOString convierte a formato estándar
    // split('T')[0] elimina la hora y deja solo la fecha
    fecha_aplicacion: new Date().toISOString().split('T')[0],

    // Fecha de próxima dosis
    fecha_proxima_dosis: ''
  };

  // nuevaApp almacena los datos que el usuario escribe en el formulario
  // setNuevaApp actualiza esos datos
  const [nuevaApp, setNuevaApp] = useState(initialForm);

  // Función asíncrona para cargar toda la información del backend
  const cargarDatos = async () => {

    // try intenta ejecutar código que podría fallar
    try {

      // Promise.all ejecuta todas las peticiones al mismo tiempo
      // esto hace más eficiente la carga de datos
      const [resHis, resExp, resMed, resCat] = await Promise.all([

        // Obtiene historial de vacunación
        api.get('/vacunacion/historial'),

        // Obtiene expedientes
        api.get('/expedientes'),

        // Obtiene médicos
        api.get('/medicos'),

        // Obtiene catálogo de vacunas
        api.get('/vacunacion/catalogo')
      ]);

      // Guardamos historial en el estado
      setHistorial(resHis.data);

      // Guardamos expedientes
      setExpedientes(resExp.data);

      // Guardamos médicos
      setMedicos(resMed.data);

      // Guardamos catálogo de vacunas
      setCatalogo(resCat.data);

    // catch captura errores
    } catch (error) {

      // Mostramos error en consola
      console.error("Error:", error);
    }
  };

  // useEffect se ejecuta automáticamente cuando el componente aparece
  // el arreglo vacío [] indica que solo se ejecutará una vez
  useEffect(() => { cargarDatos(); }, []);

  // Función para editar un registro existente
  const handleEdit = (h) => {

    // Activamos modo edición
    setEditMode(true);

    // Guardamos el id del registro que se editará
    setSelectedId(h.id_vacuna_aplicada);

    // Cargamos los datos del registro al formulario
    setNuevaApp({

      // Optional chaining ?. evita errores si algún objeto es null
      id_expediente: h.expediente?.id_expediente,

      // Obtenemos id de vacuna
      id_vacuna: h.vacuna?.id_vacuna,

      // Obtenemos id del médico
      id_medico: h.medico?.id_medico,

      // Fecha aplicación
      fecha_aplicacion: h.fecha_aplicacion,

      // Si no existe fecha próxima dosis usamos cadena vacía
      fecha_proxima_dosis: h.fecha_proxima_dosis || ''
    });

    // Abrimos el modal
    setShowModal(true);
  };

  // Función para eliminar un registro
  const handleDelete = async (id) => {

    // confirm muestra una ventana de confirmación
    if (window.confirm("¿Estás seguro de eliminar este registro de vacuna?")) {

      try {

        // DELETE elimina el registro
        await api.delete(`/vacunacion/aplicar/${id}`);

        // Recargamos datos
        cargarDatos();

      } catch (error) {

        // Mostramos alerta si hay error
        alert("Error al eliminar");
      }
    }
  };

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {

    // Evita que la página se recargue
    e.preventDefault();

    // Creamos el objeto que se enviará al backend
    const dataAEnviar = {

      // Creamos objeto expediente
      expediente: {

        // parseInt convierte texto a entero
        id_expediente: parseInt(nuevaApp.id_expediente)
      },

      // Creamos objeto vacuna
      vacuna: {

        // Convertimos a entero
        id_vacuna: parseInt(nuevaApp.id_vacuna)
      },

      // Creamos objeto médico
      medico: {

        // Convertimos a entero
        id_medico: parseInt(nuevaApp.id_medico)
      },

      // Fecha aplicación
      fecha_aplicacion: nuevaApp.fecha_aplicacion,

      // Si no hay fecha próxima dosis mandamos null
      // esto es importante para Java y la base de datos
      fecha_proxima_dosis: nuevaApp.fecha_proxima_dosis || null
    };

    try {

      // Si editMode es true actualizamos
      if (editMode) {

        // PUT se usa para actualizar
        await api.put(`/vacunacion/aplicar/${selectedId}`, dataAEnviar);

        // Mostramos mensaje
        alert("Registro actualizado correctamente.");

      } else {

        // POST se usa para crear nuevos registros
        await api.post('/vacunacion/aplicar', dataAEnviar);

        // Mostramos mensaje
        alert("¡Vacuna aplicada con éxito!");
      }

      // Cerramos modal
      cerrarModal();

      // Recargamos información
      cargarDatos();

    } catch (error) {

      // Mostramos error
      alert("Error en la operación.");
    }
  };

  // Función para cerrar modal y limpiar formulario
  const cerrarModal = () => {

    // Cerramos modal
    setShowModal(false);

    // Desactivamos modo edición
    setEditMode(false);

    // Reiniciamos formulario
    setNuevaApp(initialForm);
  };

  // return contiene todo lo que se renderiza en pantalla
  return (

    // Contenedor principal
    <div className="propietarios-container">

      {/* Encabezado */}
      <div className="header-section">

        {/* Título */}
        <h2 style={{ color: '#00d4ff' }}>

          {/* Icono */}
          <Syringe size={30} />

          {/* Texto */}
          Registro de Inmunización
        </h2>

        {/* Botón para abrir modal */}
        <button

          className="btn-add"

          // Estilos inline
          style={{backgroundColor: '#00d4ff', color: '#000'}}

          // Al hacer clic abrimos modal
          onClick={() => setShowModal(true)}
        >

          + Registrar Aplicación
        </button>
      </div>

      {/* Contenedor responsive para la tabla */}
      <div className="table-responsive">

        {/* Tabla */}
        <table className="custom-table">

          {/* Encabezado */}
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Mascota</th>
              <th>Vacuna</th>
              <th>Médico</th>
              <th>Próxima Dosis</th>
              <th>Acciones</th>
            </tr>
          </thead>

          {/* Cuerpo tabla */}
          <tbody>

            {/* map recorre todos los registros */}
            {historial.map((h) => (

              // Cada registro genera una fila
              <tr key={h.id_vacuna_aplicada}>

                {/* Fecha */}
                <td>{h.fecha_aplicacion}</td>

                {/* Nombre mascota */}
                <td style={{ color: '#ff00ff', fontWeight: 'bold' }}>
                  {h.expediente?.mascota?.nombre}
                </td>

                {/* Nombre vacuna */}
                <td style={{ color: '#00d4ff' }}>
                  {h.vacuna?.nombre_vacuna}
                </td>

                {/* Nombre médico */}
                <td>{h.medico?.persona?.nombre}</td>

                {/* Próxima dosis */}
                <td

                  // Si existe fecha se pinta amarillo
                  // si no existe se pinta gris
                  style={{
                    color: h.fecha_proxima_dosis ? '#fbff00' : '#888'
                  }}
                >

                  {/* Si no hay fecha mostramos "Única dosis" */}
                  {h.fecha_proxima_dosis || 'Única dosis'}
                </td>

                {/* Acciones */}
                <td>

                  {/* Contenedor flex */}
                  <div style={{ display: 'flex', gap: '10px' }}>

                    {/* Botón editar */}
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(h)}
                    >
                      <Edit size={16}/>
                    </button>

                    {/* Botón eliminar */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(h.id_vacuna_aplicada)}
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

      {/* Renderizado condicional del modal */}
      {showModal && (

        // Fondo oscuro
        <div className="modal-overlay">

          {/* Caja principal */}
          <div
            className="modal-content"

            style={{

              // Si estamos editando usamos borde amarillo
              // si no usamos azul
              border: editMode ? '2px solid #fbff00' : '2px solid #00d4ff',

              // Tamaño máximo
              maxWidth: '600px'
            }}
          >

            {/* Título dinámico */}
            <h3
              style={{
                color: editMode ? '#fbff00' : '#00d4ff'
              }}
            >

              {/* Operador ternario */}
              {editMode ? 'Editar Aplicación' : 'Nueva Aplicación de Vacuna'}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>
              
              {/* Grupo expediente */}
              <div className="input-group mb-3">

                {/* Label */}
                <label>
                  <PawPrint size={14}/>
                  Mascota
                </label>

                {/* Select */}
                <select 
                  value={nuevaApp.id_expediente} 

                  // Actualizamos estado
                  onChange={e => setNuevaApp({...nuevaApp, id_expediente: e.target.value})} 

                  required
                >

                  <option value="">Seleccionar...</option>

                  {/* Recorremos expedientes */}
                  {expedientes.map(exp => (

                    <option
                      key={exp.id_expediente}
                      value={exp.id_expediente}
                    >

                      {/* Mostramos nombre y número expediente */}
                      {exp.mascota?.nombre} (Exp: #{exp.id_expediente})
                    </option>
                  ))}
                </select>
              </div>

              {/* Grupo vacuna */}
              <div className="input-group mb-3">

                <label>
                  <Syringe size={14}/>
                  Vacuna
                </label>

                <select
                  value={nuevaApp.id_vacuna}

                  onChange={e => setNuevaApp({...nuevaApp, id_vacuna: e.target.value})}

                  required
                >

                  <option value="">Seleccionar...</option>

                  {/* Recorremos catálogo */}
                  {catalogo.map(v =>

                    <option key={v.id_vacuna} value={v.id_vacuna}>
                      {v.nombre_vacuna}
                    </option>
                  )}
                </select>
              </div>

              {/* Grupo médico */}
              <div className="input-group mb-3">

                <label>
                  <User size={14}/>
                  Médico
                </label>

                <select
                  value={nuevaApp.id_medico}

                  onChange={e => setNuevaApp({...nuevaApp, id_medico: e.target.value})}

                  required
                >

                  <option value="">Seleccionar...</option>

                  {/* Recorremos médicos */}
                  {medicos.map(med =>

                    <option key={med.id_medico} value={med.id_medico}>
                      {med.persona?.nombre}
                    </option>
                  )}
                </select>
              </div>

              {/* Grid de fechas */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '15px'
                }}
              >

                {/* Fecha aplicación */}
                <div className="input-group mb-3">

                  <label>
                    <Calendar size={14}/>
                    Fecha Aplicación
                  </label>

                  <input
                    type="date"

                    value={nuevaApp.fecha_aplicacion}

                    onChange={e => setNuevaApp({...nuevaApp, fecha_aplicacion: e.target.value})}

                    required
                  />
                </div>

                {/* Próxima dosis */}
                <div className="input-group mb-3">

                  <label>
                    <Calendar size={14}/>
                    Próxima Dosis
                  </label>

                  <input
                    type="date"

                    value={nuevaApp.fecha_proxima_dosis}

                    onChange={e => setNuevaApp({...nuevaApp, fecha_proxima_dosis: e.target.value})}
                  />
                </div>
              </div>

              {/* Botones modal */}
              <div className="modal-actions">

                {/* Botón cancelar */}
                <button
                  type="button"

                  onClick={cerrarModal}

                  className="btn-delete"
                >

                  <X size={16}/>
                  Cancelar
                </button>

                {/* Botón guardar */}
                <button
                  type="submit"

                  className="btn-add"

                  style={{
                    backgroundColor: editMode ? '#fbff00' : '#00d4ff',
                    color: '#000'
                  }}
                >

                  <Save size={16}/>

                  {/* Texto dinámico */}
                  {editMode ? 'Actualizar' : 'Registrar'}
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
// esto permite usarlo en otros archivos del proyecto
export default ControlVacunas;