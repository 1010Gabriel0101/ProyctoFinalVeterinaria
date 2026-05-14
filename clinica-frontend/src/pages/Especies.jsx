// Importamos React y los hooks useState y useEffect
// useState sirve para crear variables dinámicas que cambian en tiempo real
// useEffect sirve para ejecutar funciones automáticamente cuando el componente carga
import React, { useState, useEffect } from 'react';

// Importamos la configuración personalizada de axios
// esto nos permite hacer peticiones HTTP al backend fácilmente
import api from '../services/api';

// Importamos iconos desde lucide-react
// estos iconos se utilizan visualmente en botones y acciones
import { Edit, Trash2, Plus, Save, X } from 'lucide-react';

// Importamos el archivo CSS con los estilos visuales
import './Mascotas.css';

// Declaramos el componente funcional llamado Especies
const Especies = () => {

  // especies almacenará todas las especies obtenidas desde el backend
  // setEspecies sirve para actualizar esa lista
  const [especies, setEspecies] = useState([]);

  // nombre guarda el texto que el usuario escribe en el input
  // setNombre actualiza ese valor
  const [nombre, setNombre] = useState('');

  // editMode indica si estamos editando o registrando
  // false = registrar nueva especie
  // true = editar especie existente
  const [editMode, setEditMode] = useState(false);

  // selectedId guarda el id de la especie seleccionada para editar
  const [selectedId, setSelectedId] = useState(null);

  // Función asíncrona para cargar las especies desde el backend
  const cargarEspecies = async () => {

    // try intenta ejecutar código que podría fallar
    try {

      // GET obtiene todas las especies desde el endpoint
      const res = await api.get('/especies');

      // Guardamos los datos obtenidos en el estado
      setEspecies(res.data);

    // catch captura errores
    } catch (err) {

      // Mostramos error en consola
      console.error("Error al cargar especies", err);
    }
  };

  // useEffect se ejecuta automáticamente cuando el componente aparece
  // el arreglo vacío [] indica que solo se ejecutará una vez
  useEffect(() => { cargarEspecies(); }, []);

  // Función que se ejecuta al enviar el formulario
  const handleGuardar = async (e) => {

    // preventDefault evita que el formulario recargue la página
    e.preventDefault();

    try {

      // Si editMode es true actualizamos
      if (editMode) {

        // Comentario original del desarrollador
        // ACTUALIZAR

        // PUT se usa para actualizar registros existentes
        // enviamos el nuevo nombre de la especie
        await api.put(`/especies/${selectedId}`, {

          // nombre_especie es el atributo esperado por Spring Boot
          nombre_especie: nombre
        });

        // Mostramos mensaje
        alert("Especie actualizada");

      } else {

        // Comentario original del desarrollador
        // CREAR NUEVA

        // POST se usa para registrar nuevos datos
        await api.post('/especies', {

          // Enviamos el nombre escrito por el usuario
          nombre_especie: nombre
        });

        // Mostramos mensaje
        alert("Especie registrada");
      }

      // Reiniciamos formulario y salimos del modo edición
      cancelarEdicion();

      // Recargamos la tabla de especies
      cargarEspecies();

    } catch (err) {

      // Mostramos alerta si ocurre un error
      alert("Error al procesar la solicitud.");
    }
  };

  // Función para preparar la edición de una especie
  const prepararEdicion = (es) => {

    // Activamos modo edición
    setEditMode(true);

    // Guardamos el id de la especie seleccionada
    setSelectedId(es.id_especie);

    // Colocamos el nombre actual en el input
    setNombre(es.nombre_especie);
  };

  // Función para cancelar edición y limpiar formulario
  const cancelarEdicion = () => {

    // Desactivamos modo edición
    setEditMode(false);

    // Limpiamos id seleccionado
    setSelectedId(null);

    // Limpiamos input
    setNombre('');
  };

  // Función para eliminar una especie
  const handleEliminar = async (id) => {

    // confirm muestra una ventana de confirmación
    if (window.confirm("¿Estás seguro de eliminar esta especie? Verifica que ninguna mascota la esté usando.")) {

      try {

        // DELETE elimina el registro
        await api.delete(`/especies/${id}`);

        // Recargamos especies
        cargarEspecies();

      } catch (err) {

        // Mostramos error si la especie está relacionada con mascotas
        alert("No se pudo eliminar. Probablemente está en uso por alguna mascota.");
      }
    }
  };

  // return contiene todo lo que se renderiza visualmente
  return (

    // Contenedor principal
    <div className="mascotas-container">

      {/* Encabezado */}
      <div className="header-section">

        {/* Título dinámico */}
        <h2

          // style aplica estilos inline
          style={{

            // Si editMode es true usamos amarillo
            // si no usamos azul
            color: editMode ? '#fbff00' : '#00d4ff'
          }}
        >

          {/* Operador ternario */}
          {/* si editMode es true mostramos texto edición */}
          {/* si no mostramos texto configuración */}
          {editMode ? 'Editando Especie' : 'Configuración de Especies'}
        </h2>
      </div>

      {/* Formulario de Registro / Edición */}

      {/* Contenedor del formulario */}
      <div

        className="table-responsive"

        style={{

          // Separación inferior
          marginBottom: '20px',

          // Espaciado interno
          padding: '20px',

          // Si estamos editando mostramos borde amarillo sólido
          // si no mostramos borde gris punteado
          border: editMode ? '1px solid #fbff00' : '1px dashed #333'
        }}
      >

        {/* Formulario */}
        <form

          // onSubmit ejecuta handleGuardar al enviar
          onSubmit={handleGuardar}

          style={{

            // Flex organiza elementos horizontalmente
            display: 'flex',

            // Espacio entre elementos
            gap: '15px',

            // Alinea elementos hacia abajo
            alignItems: 'flex-end'
          }}
        >

          {/* Contenedor del input */}
          <div

            style={{

              // flexGrow hace que este div ocupe el espacio disponible
              flexGrow: 1
            }}
          >

            {/* Etiqueta */}
            <label

              style={{

                // Color gris
                color: '#888',

                // block hace que ocupe toda la línea
                display: 'block',

                // Separación inferior
                marginBottom: '8px'
              }}
            >

              {/* Texto dinámico */}
              {editMode
                ? 'Modificar nombre de especie'
                : 'Nueva Especie (ej. Perro, Gato, Reptil)'
              }
            </label>

            {/* Input */}
            <input 

              // Clase CSS
              className="form-control" 

              // Estilos inline
              style={{

                // Fondo oscuro
                background: '#111',

                // Texto blanco
                color: '#fff',

                // Borde gris
                border: '1px solid #333',

                // Espaciado interno
                padding: '10px',

                // Ancho completo
                width: '100%'
              }}

              // value conecta el input con el estado
              value={nombre}

              // onChange detecta cambios en el input
              onChange={(e) => setNombre(e.target.value)}

              // Texto guía
              placeholder="Nombre de la especie..."

              // required obliga al usuario a escribir algo
              required
            />
          </div>

          {/* Botón guardar */}
          <button

            // submit envía el formulario
            type="submit"

            // Clase CSS
            className="btn-add"

            // Estilos dinámicos
            style={{

              // Si editMode es true usamos amarillo
              // si no usamos morado
              borderColor: editMode ? '#fbff00' : '#9d50bb',

              color: editMode ? '#fbff00' : '#9d50bb'
            }}
          >

            {/* Operador ternario */}
            {editMode

              // Si editamos
              ? <>

                  {/* Icono */}
                  <Save size={16} />

                  {/* Texto */}
                  Actualizar
                </>

              // Si registramos
              : <>

                  {/* Icono */}
                  <Plus size={16} />

                  {/* Texto */}
                  Registrar
                </>
            }
          </button>

          {/* Renderizado condicional */}
          {/* El botón cancelar solo aparece en modo edición */}
          {editMode && (

            <button

              // type button evita enviar formulario
              type="button"

              // Clase CSS
              className="btn-delete"

              // Al hacer clic ejecuta cancelarEdicion
              onClick={cancelarEdicion}
            >

              {/* Icono */}
              <X size={16} />

              {/* Texto */}
              Cancelar
            </button>
          )}
        </form>
      </div>

      {/* Tabla de Especies */}

      {/* Contenedor responsive */}
      <div className="table-responsive">

        {/* Tabla */}
        <table className="custom-table">

          {/* Encabezado */}
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre de la Especie</th>

              {/* Encabezado centrado */}
              <th style={{ textAlign: 'center' }}>
                Acciones
              </th>
            </tr>
          </thead>

          {/* Cuerpo tabla */}
          <tbody>

            {/* map recorre todas las especies */}
            {especies.map(es => (

              // Cada especie genera una fila
              <tr key={es.id_especie}>

                {/* ID */}
                <td>{es.id_especie}</td>

                {/* Nombre especie */}
                <td

                  style={{

                    // Texto rosa
                    color: '#ff00ff',

                    // Texto en negritas
                    fontWeight: 'bold'
                  }}
                >
                  {es.nombre_especie}
                </td>

                {/* Acciones */}
                <td>

                  {/* Contenedor flex */}
                  <div

                    style={{

                      // Flex organiza horizontalmente
                      display: 'flex',

                      // Espaciado
                      gap: '10px',

                      // Centra botones
                      justifyContent: 'center'
                    }}
                  >

                    {/* Botón editar */}
                    <button

                      className="btn-edit"

                      // Ejecuta prepararEdicion
                      onClick={() => prepararEdicion(es)}

                      style={{

                        // Fondo transparente
                        background: 'none',

                        // Sin borde
                        border: 'none',

                        // Color azul
                        color: '#00d4ff',

                        // Cursor tipo mano
                        cursor: 'pointer'
                      }}
                    >

                      {/* Icono */}
                      <Edit size={18} />
                    </button>

                    {/* Botón eliminar */}
                    <button

                      className="btn-delete"

                      // Ejecuta eliminación
                      onClick={() => handleEliminar(es.id_especie)}

                      style={{

                        // Fondo transparente
                        background: 'none',

                        // Sin borde
                        border: 'none',

                        // Color rojo
                        color: '#ff4d4d',

                        // Cursor tipo mano
                        cursor: 'pointer'
                      }}
                    >

                      {/* Icono */}
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Exportamos el componente
// esto permite usarlo en otros archivos del proyecto
export default Especies;