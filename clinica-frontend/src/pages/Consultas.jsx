// Importamos React y dos hooks:
// useState sirve para crear variables de estado que pueden cambiar durante la ejecución
// useEffect sirve para ejecutar código automáticamente cuando el componente carga o cambia algo
import React, { useState, useEffect } from 'react';

// Importamos la configuración de axios que está en services/api
// esto sirve para hacer peticiones HTTP al backend fácilmente
import api from '../services/api';

// Importamos iconos desde la librería lucide-react
// cada icono se usa visualmente en botones y títulos
import { Plus, Trash2, Edit, Save, X, Eye, ClipboardList, Thermometer, Weight } from 'lucide-react';

// Importamos el archivo CSS donde están los estilos del componente
import './Consultas.css';

// Declaramos el componente funcional llamado Consultas
const Consultas = () => {

  // consultas almacena todas las consultas médicas obtenidas del backend
  // setConsultas sirve para actualizar esa lista
  const [consultas, setConsultas] = useState([]);

  // Variable que controla si el modal de registro/edición está visible
  const [showModal, setShowModal] = useState(false);

  // Variable que controla si el modal de vista previa está visible
  const [showViewModal, setShowViewModal] = useState(false);

  // Esta variable nos dice si estamos editando o creando una consulta nueva
  // false = nueva consulta
  // true = editar consulta
  const [editMode, setEditMode] = useState(false);

  // Guarda la consulta seleccionada para mostrar sus detalles
  const [consultaSeleccionada, setConsultaSeleccionada] = useState(null);
  
  // Lista de mascotas obtenidas desde el backend
  const [mascotas, setMascotas] = useState([]);

  // Lista de médicos obtenidos desde el backend
  const [medicos, setMedicos] = useState([]);

  // Objeto base del formulario
  // aquí definimos los valores iniciales de cada campo
  const initialForm = {

    // id de la consulta
    // inicia en null porque todavía no existe una consulta creada
    id_consulta: null,

    // id de la mascota seleccionada
    // inicia vacío porque el usuario aún no selecciona una mascota
    id_mascota: '', 

    // id del médico seleccionado
    id_medico: '',

    // Fecha actual
    // new Date() obtiene la fecha actual
    // toISOString convierte la fecha en formato estándar
    // split('T')[0] extrae únicamente la parte de la fecha y elimina la hora
    fecha_hora: new Date().toISOString().split('T')[0],

    // Motivo de la consulta
    motivo: '', 

    // Peso de la mascota
    peso_kg: '', 

    // Temperatura de la mascota
    temperatura_c: '', 

    // Diagnóstico médico
    diagnostico: ''
  };

  // nueva contiene todos los datos del formulario
  // setNueva actualiza esos datos conforme el usuario escribe
  const [nueva, setNueva] = useState(initialForm);

  // Función asíncrona para cargar información desde el backend
  const cargarDatos = async () => {

    // try sirve para intentar ejecutar código que podría fallar
    try {

      // Promise.all ejecuta varias peticiones al mismo tiempo
      // esto hace más rápido el proceso porque no espera una por una
      const [resCon, resMas, resMed] = await Promise.all([

        // Obtiene todas las consultas
        api.get('/consultas'),

        // Obtiene todas las mascotas
        api.get('/mascotas'),

        // Obtiene todos los médicos
        api.get('/medicos')
      ]);

      // Guardamos las consultas en el estado
      setConsultas(resCon.data);

      // Guardamos las mascotas en el estado
      setMascotas(resMas.data);

      // Guardamos los médicos en el estado
      setMedicos(resMed.data);

    // catch captura cualquier error que ocurra
    } catch (error) {

      // console.error imprime errores en la consola del navegador
      console.error("Error al cargar datos:", error);
    }
  };

  // useEffect se ejecuta automáticamente cuando el componente aparece en pantalla
  // el arreglo vacío [] significa que solo se ejecutará una vez
  useEffect(() => { cargarDatos(); }, []);

  // Función para mostrar los detalles de una consulta
  const handleVerDetalles = (c) => {

    // Guardamos la consulta seleccionada
    setConsultaSeleccionada(c);

    // Mostramos el modal de vista previa
    setShowViewModal(true);
  };

  // Función para editar una consulta existente
  const handleEdit = (c) => {

    // Activamos el modo edición
    setEditMode(true);

    // Cargamos los datos de la consulta seleccionada al formulario
    setNueva({

      // Guardamos el id de la consulta
      id_consulta: c.id_consulta,

      // Optional chaining ?.
      // sirve para evitar errores si algún objeto viene null
      id_mascota: c.expediente?.mascota?.id_mascota,

      // Obtenemos el id del médico
      id_medico: c.medico?.id_medico,

      // Fecha de la consulta
      fecha_hora: c.fecha_hora,

      // Motivo
      motivo: c.motivo,

      // Peso
      peso_kg: c.peso_kg,

      // Temperatura
      temperatura_c: c.temperatura_c,

      // Diagnóstico
      diagnostico: c.diagnostico
    });

    // Abrimos el modal
    setShowModal(true);
  };

  // Función para eliminar una consulta
  const handleDelete = async (id) => {

    // window.confirm muestra una alerta de confirmación
    if (window.confirm("¿Estás seguro de eliminar esta consulta?")) {

      try {

        // Enviamos petición DELETE al backend
        await api.delete(`/consultas/${id}`);

        // Recargamos la tabla
        cargarDatos();

      } catch (error) {

        // Mostramos alerta si ocurre un error
        alert("Error 500: No se puede eliminar. Verifica si existen recetas ligadas a esta consulta.");
      }
    }
  };

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {

    // preventDefault evita que el formulario recargue la página
    e.preventDefault();

    try {

      // Paso 1:
      // buscamos el expediente asociado a la mascota seleccionada
      const resExp = await api.get(`/consultas/expediente/mascota/${nueva.id_mascota}`);
      
      // Creamos el objeto exactamente con la estructura que espera Spring Boot
      const dataAEnviar = {

        // Fecha
        fecha_hora: nueva.fecha_hora,

        // Motivo
        motivo: nueva.motivo,

        // parseFloat convierte texto a decimal
        // esto es importante porque los input siempre mandan texto
        peso_kg: parseFloat(nueva.peso_kg),

        // Convertimos temperatura a decimal
        temperatura_c: parseFloat(nueva.temperatura_c),

        // Diagnóstico
        diagnostico: nueva.diagnostico,

        // Creamos objeto medico
        medico: {

          // parseInt convierte texto a entero
          id_medico: parseInt(nueva.id_medico)
        },

        // Enviamos el expediente completo
        expediente: resExp.data
      };

      // Si editMode es true actualizamos
      if (editMode) {

        // PUT se usa para actualizar
        await api.put(`/consultas/${nueva.id_consulta}`, dataAEnviar);

      } else {

        // POST se usa para crear nuevos registros
        await api.post('/consultas', dataAEnviar);
      }

      // Cerramos el modal
      setShowModal(false);

      // Reiniciamos el formulario
      setNueva(initialForm);

      // Recargamos los datos
      cargarDatos();

      // Operador ternario
      // si editMode es true muestra "Consulta actualizada"
      // si no muestra "Consulta registrada"
      alert(editMode ? "Consulta actualizada" : "Consulta registrada");

    } catch (error) {

      // Error si la mascota no tiene expediente
      alert("Error: Asegúrate de que la mascota tenga un expediente creado.");
    }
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
          <ClipboardList />

          {/* Texto */}
          Historial de Consultas
        </h2>

        {/* Botón para abrir el modal */}
        <button 
          className="btn-add"

          // onClick ejecuta código al hacer clic
          onClick={() => {

            // Desactivamos modo edición
            setEditMode(false);

            // Reiniciamos formulario
            setNueva(initialForm);

            // Abrimos modal
            setShowModal(true);
          }}
        >

          {/* Icono */}
          <Plus size={18}/>

          {/* Texto */}
          Nueva Consulta
        </button>
      </div>

      {/* Tabla responsive */}
      <div className="table-responsive">

        {/* Tabla */}
        <table className="custom-table">

          {/* Encabezado de tabla */}
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Mascota</th>
              <th>Motivo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          {/* Cuerpo de tabla */}
          <tbody>

            {/* map recorre todas las consultas */}
            {consultas.map((c) => (

              // Cada consulta genera una fila
              <tr key={c.id_consulta}>

                {/* Fecha */}
                <td>{c.fecha_hora}</td>

                {/* Nombre de mascota */}
                <td style={{ color: '#ff00ff', fontWeight: 'bold' }}>
                  {c.expediente?.mascota?.nombre}
                </td>

                {/* Motivo */}
                <td
                  // Al hacer clic se muestran detalles
                  onClick={() => handleVerDetalles(c)}

                  // Estilos inline
                  style={{
                    cursor: 'pointer',
                    color: '#00d4ff',
                    textDecoration: 'underline'
                  }}
                >
                  {c.motivo}
                </td>

                {/* Botones */}
                <td>

                  {/* Contenedor flex */}
                  <div style={{ display: 'flex', gap: '8px' }}>

                    {/* Botón ver */}
                    <button className="btn-edit" onClick={() => handleVerDetalles(c)}>
                      <Eye size={16}/>
                    </button>

                    {/* Botón editar */}
                    <button
                      className="btn-edit"
                      style={{borderColor: '#fbff00', color: '#fbff00'}}
                      onClick={() => handleEdit(c)}
                    >
                      <Edit size={16}/>
                    </button>

                    {/* Botón eliminar */}
                    <button className="btn-delete" onClick={() => handleDelete(c.id_consulta)}>
                      <Trash2 size={16}/>
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de formulario */}
      {showModal && (

        // Fondo oscuro del modal
        <div className="modal-overlay">

          {/* Caja principal */}
          <div
            className="modal-content"

            // Estilos dinámicos
            style={{
              maxWidth: '700px',

              // Si editMode es true usa amarillo
              // si no usa azul
              border: editMode ? '2px solid #fbff00' : '2px solid #00d4ff'
            }}
          >

            {/* Título dinámico */}
            <h3>{editMode ? 'Editar Consulta' : 'Nueva Consulta'}</h3>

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

                {/* Select de mascotas */}
                <select
                  value={nueva.id_mascota}

                  // Actualizamos el estado
                  onChange={e => setNueva({...nueva, id_mascota: e.target.value})}

                  required

                  // Si estamos editando no dejamos cambiar mascota
                  disabled={editMode}
                >

                  <option value="">Seleccionar Mascota</option>

                  {/* Recorremos mascotas */}
                  {mascotas.map(m =>

                    // Creamos opciones dinámicamente
                    <option key={m.id_mascota} value={m.id_mascota}>
                      {m.nombre}
                    </option>
                  )}
                </select>

                {/* Select médicos */}
                <select
                  value={nueva.id_medico}
                  onChange={e => setNueva({...nueva, id_medico: e.target.value})}
                  required
                >

                  <option value="">Seleccionar Médico</option>

                  {/* Recorremos médicos */}
                  {medicos.map(med =>

                    <option key={med.id_medico} value={med.id_medico}>
                      {med.persona?.nombre}
                    </option>
                  )}
                </select>

                {/* Input fecha */}
                <input
                  type="date"
                  value={nueva.fecha_hora}
                  onChange={e => setNueva({...nueva, fecha_hora: e.target.value})}
                  required
                />

                {/* Contenedor peso y temperatura */}
                <div style={{display: 'flex', gap: '10px'}}>

                  {/* Peso */}
                  <input
                    placeholder="Peso (kg)"
                    type="number"
                    step="0.1"
                    value={nueva.peso_kg}
                    onChange={e => setNueva({...nueva, peso_kg: e.target.value})}
                    required
                  />

                  {/* Temperatura */}
                  <input
                    placeholder="Temp (°C)"
                    type="number"
                    step="0.1"
                    value={nueva.temperatura_c}
                    onChange={e => setNueva({...nueva, temperatura_c: e.target.value})}
                    required
                  />
                </div>

                {/* Input motivo */}
                <input
                  style={{gridColumn: 'span 2'}}
                  placeholder="Motivo de la consulta"
                  value={nueva.motivo}
                  onChange={e => setNueva({...nueva, motivo: e.target.value})}
                  required
                />

                {/* Textarea diagnóstico */}
                <textarea
                  style={{gridColumn: 'span 2', minHeight: '100px'}}
                  placeholder="Diagnóstico detallado"
                  value={nueva.diagnostico}
                  onChange={e => setNueva({...nueva, diagnostico: e.target.value})}
                  required
                />
              </div>

              {/* Botones del modal */}
              <div className="modal-actions" style={{marginTop: '20px'}}>

                {/* Botón cancelar */}
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-delete"
                >
                  <X size={16}/>
                  Cancelar
                </button>

                {/* Botón guardar */}
                <button type="submit" className="btn-add">
                  <Save size={16}/>
                  Guardar
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal vista previa */}
      {showViewModal && consultaSeleccionada && (

        // Overlay
        <div
          className="modal-overlay"

          // Cierra modal al hacer clic fuera
          onClick={() => setShowViewModal(false)}
        >

          {/* Caja del modal */}
          <div
            className="modal-content"

            style={{
              maxWidth: '600px',
              border: '2px solid #00d4ff'
            }}

            // stopPropagation evita que el clic interno cierre el modal
            onClick={e => e.stopPropagation()}
          >

            {/* Encabezado */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}
            >

              {/* Título */}
              <h3 style={{ color: '#00d4ff', margin: 0 }}>
                Ficha de Consulta
              </h3>

              {/* Botón cerrar */}
              <button
                onClick={() => setShowViewModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                <X />
              </button>
            </div>

            {/* Datos */}
            <p>
              <strong>Mascota:</strong>

              <span style={{color: '#ff00ff'}}>
                {consultaSeleccionada.expediente?.mascota?.nombre}
              </span>
            </p>

            <p>
              <strong>Médico:</strong>
              {consultaSeleccionada.medico?.persona?.nombre}
            </p>

            <p>
              <strong>Fecha:</strong>
              {consultaSeleccionada.fecha_hora}
            </p>

            <p>
              <strong>Peso:</strong>
              {consultaSeleccionada.peso_kg} kg |

              <strong>Temp:</strong>
              {consultaSeleccionada.temperatura_c} °C
            </p>

            {/* Línea separadora */}
            <hr style={{borderColor: '#333'}}/>

            {/* Motivo */}
            <h4>Motivo:</h4>
            <p>{consultaSeleccionada.motivo}</p>

            {/* Diagnóstico */}
            <h4>Diagnóstico:</h4>
            <p>{consultaSeleccionada.diagnostico}</p>

            {/* Botón cerrar */}
            <div className="modal-actions">
              <button
                onClick={() => setShowViewModal(false)}
                className="btn-add"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

// Exportamos el componente
// esto permite usarlo en otros archivos
export default Consultas;