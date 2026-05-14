// Importamos React para poder crear componentes en React
// También importamos los Hooks useState y useEffect
// useState sirve para guardar datos dinámicos
// useEffect sirve para ejecutar código automáticamente
import React, { useState, useEffect } from "react";

// Importamos la configuración de la API
// Esto normalmente contiene Axios configurado para conectarse al backend
import api from "../services/api";

// Importamos iconos desde lucide-react
// Edit = editar
// Trash2 = eliminar
// Save = guardar
// X = cancelar/cerrar
// PawPrint = huella de mascota
import { Edit, Trash2, Save, X, PawPrint } from "lucide-react";

// Importamos el archivo CSS con los estilos visuales
import "./Mascotas.css";

// Creamos el componente funcional llamado Mascotas
const Mascotas = () => {
  // Estado donde guardaremos todas las mascotas
  // Inicia como arreglo vacío
  const [mascotas, setMascotas] = useState([]);

  // Estado para controlar si el modal está visible
  // false = oculto
  // true = visible
  const [showModal, setShowModal] = useState(false);

  // Estado para saber si estamos editando
  // false = nuevo registro
  // true = edición
  const [editMode, setEditMode] = useState(false);

  // Estado que guarda el ID de la mascota seleccionada
  const [selectedId, setSelectedId] = useState(null);

  // Estado para almacenar propietarios
  const [propietarios, setPropietarios] = useState([]);

  // Estado para almacenar especies
  const [especies, setEspecies] = useState([]);

  // Estado para almacenar razas
  const [razas, setRazas] = useState([]);

  // Objeto que contiene los valores iniciales del formulario
  const initialForm = {
    // Nombre de la mascota
    nombre: "",

    // Fecha de nacimiento
    fecha_nac: "",

    // Sexo por defecto
    sexo: "Macho",

    // Color de la mascota
    color: "",

    // URL de la foto
    foto_mascota: "",

    // ID del propietario
    id_propietario: "",

    // ID de la especie
    id_especie: "",

    // ID de la raza
    id_raza: "",
  };

  // Estado que almacena los datos escritos en el formulario
  const [nuevo, setNuevo] = useState(initialForm);

  // Función asíncrona para cargar datos desde el backend
  const cargarDatos = async () => {
    // try sirve para manejar errores
    try {
      // Promise.all ejecuta todas las peticiones al mismo tiempo
      const [resMas, resProp, resEsp] = await Promise.all([
        // Obtener mascotas
        api.get("/mascotas"),

        // Obtener propietarios
        api.get("/propietarios"),

        // Obtener especies
        api.get("/mascotas/especies"),
      ]);

      // Guardamos mascotas en el estado
      setMascotas(resMas.data);

      // Guardamos propietarios
      setPropietarios(resProp.data);

      // Guardamos especies
      setEspecies(resEsp.data);
    } catch (error) {
      // Si algo falla mostramos error en consola
      console.error("Error:", error);
    }
  };

  // useEffect se ejecuta automáticamente cuando carga el componente
  // Aquí sirve para cargar datos iniciales
  // [] significa que solo se ejecuta una vez
  useEffect(() => {
    cargarDatos();
  }, []);

  // Este useEffect se ejecuta cada vez que cambia id_especie
  // Sirve para cargar dinámicamente las razas según la especie seleccionada
  useEffect(() => {
    // Si existe una especie seleccionada
    if (nuevo.id_especie) {
      // Hacemos petición al backend para obtener razas de esa especie
      api
        .get(`/mascotas/razas/por-especie/${nuevo.id_especie}`)

        // Guardamos las razas obtenidas
        .then((res) => setRazas(res.data))

        // Capturamos errores
        .catch((err) => console.error(err));
    } else {
      // Si no hay especie seleccionada vaciamos razas
      setRazas([]);
    }

    // Dependencia
    // Este efecto depende de nuevo.id_especie
  }, [nuevo.id_especie]);

  // Función para editar mascota
  const handleEdit = (m) => {
    // Activamos modo edición
    setEditMode(true);

    // Guardamos el ID de la mascota seleccionada
    setSelectedId(m.id_mascota);

    // Cargamos datos de la mascota en el formulario
    setNuevo({
      // Nombre
      nombre: m.nombre,

      // Fecha nacimiento
      fecha_nac: m.fecha_nac,

      // Convertimos sexo de M/F a texto entendible
      sexo: m.sexo === "M" ? "Macho" : "Hembra",

      // Color
      color: m.color,

      // Foto
      foto_mascota: m.foto_mascota,

      // ID propietario
      id_propietario: m.propietario?.id_propietario,

      // ID especie
      id_especie: m.especie?.id_especie,

      // ID raza
      id_raza: m.raza?.id_raza,
    });

    // Mostramos modal
    setShowModal(true);
  };

  // Función para eliminar mascota
  const handleDelete = async (id) => {
    // Preguntamos confirmación
    if (window.confirm("¿Eliminar mascota permanentemente?")) {
      try {
        // Enviamos petición DELETE
        await api.delete(`/mascotas/${id}`);

        // Recargamos datos
        cargarDatos();
      } catch (error) {
        // Mostramos mensaje de error
        alert("Error al eliminar");
      }
    }
  };

  // Función para guardar o actualizar
  const handleSubmit = async (e) => {
    // Evita que el formulario recargue la página
    e.preventDefault();

    // Convertimos texto a formato que entiende la BD
    // Macho = M
    // Hembra = F
    const sexoM = nuevo.sexo === "Macho" ? "M" : "F";

    // Creamos objeto que enviaremos al backend
    const dataAEnviar = {
      // Nombre
      nombre: nuevo.nombre,

      // Fecha nacimiento
      fecha_nac: nuevo.fecha_nac,

      // Sexo convertido
      sexo: sexoM,

      // Color
      color: nuevo.color,

      // Foto
      // Si no existe foto usamos "sin-foto"
      foto_mascota: nuevo.foto_mascota || "sin-foto",

      // Relación especie
      especie: {
        // parseInt convierte string a entero
        id_especie: parseInt(nuevo.id_especie),
      },

      // Relación raza
      raza: {
        id_raza: parseInt(nuevo.id_raza),
      },

      // Relación propietario
      propietario: {
        id_propietario: parseInt(nuevo.id_propietario),
      },
    };

    try {
      // Si estamos editando
      if (editMode) {
        // Actualizamos usando PUT
        await api.put(`/mascotas/${selectedId}`, dataAEnviar);

        // Mensaje éxito
        alert("¡Mascota actualizada!");
      } else {
        // Creamos nueva mascota usando POST
        await api.post("/mascotas", dataAEnviar);

        // Mensaje éxito
        alert("¡Mascota registrada!");
      }

      // Cerramos modal
      cerrarModal();

      // Recargamos datos
      cargarDatos();
    } catch (error) {
      // Mensaje error
      alert("Error al guardar");
    }
  };

  // Función para cerrar modal
  const cerrarModal = () => {
    // Ocultamos modal
    setShowModal(false);

    // Desactivamos edición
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
        {/* Título */}
        <h2 style={{ color: "#ff00ff" }}>Gestión de Mascotas</h2>

        {/* Botón agregar */}
        <button
          className="btn-add"
          style={{ backgroundColor: "#ff00ff" }}
          // Evento click
          onClick={() => {
            // Quitamos modo edición
            setEditMode(false);

            // Mostramos modal
            setShowModal(true);
          }}
        >
          {/* Icono */}
          <PawPrint size={18} />
          {/* Texto */}
          Registrar Mascota
        </button>
      </div>

      {/* Contenedor responsive */}
      <div className="table-responsive">
        {/* Tabla */}
        <table className="custom-table">
          {/* Encabezado */}
          <thead>
            <tr>
              <th>Foto</th>
              <th>Nombre</th>
              <th>Dueño</th>
              <th>Especie - Raza</th>
              <th>Sexo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          {/* Cuerpo tabla */}
          <tbody>
            {/* map recorre mascotas */}
            {mascotas.map((m) => (
              // Cada fila representa una mascota
              <tr key={m.id_mascota}>
                {/* Foto */}
                <td>
                  {/* Marco imagen */}
                  <div
                    className="avatar-frame"
                    style={{ border: "2px solid #ff00ff" }}
                  >
                    {/* Imagen */}
                    <img
                      // Si la foto inicia con http usamos esa URL
                      // Si no mostramos imagen placeholder
                      src={
                        m.foto_mascota?.startsWith("http")
                          ? m.foto_mascota
                          : "https://via.placeholder.com/45"
                      }
                      alt="pet"
                    />
                  </div>
                </td>

                {/* Nombre */}
                <td
                  style={{
                    fontWeight: "bold",
                    color: "#00d4ff",
                  }}
                >
                  {m.nombre}
                </td>

                {/* Dueño */}
                <td>{m.propietario?.persona?.nombre}</td>

                {/* Especie y raza */}
                <td>
                  {`${m.especie?.nombre_especie} - ${m.raza?.nombre_raza}`}
                </td>

                {/* Sexo */}
                <td>{m.sexo === "M" ? "Macho" : "Hembra"}</td>

                {/* Acciones */}
                <td>
                  {/* Contenedor botones */}
                  <div style={{ display: "flex", gap: "8px" }}>
                    {/* Botón editar */}
                    <button className="btn-edit" onClick={() => handleEdit(m)}>
                      <Edit size={16} />
                    </button>

                    {/* Botón eliminar */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(m.id_mascota)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Si showModal es true mostramos modal */}
      {showModal && (
        // Fondo modal
        <div className="modal-overlay">
          {/* Contenido modal */}
          <div
            className="modal-content"
            style={{
              maxWidth: "800px",

              // Color dinámico según edición
              border: editMode ? "2px solid #fbff00" : "2px solid #ff00ff",
            }}
          >
            {/* Título modal */}
            <h3 style={{ color: editMode ? "#fbff00" : "#ff00ff" }}>
              {/* Texto dinámico */}
              {editMode ? "Editar Mascota" : "Nueva Mascota"}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>
              {/* Grid formulario */}
              <div
                className="form-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "10px",
                }}
              >
                {/* Input nombre */}
                <input
                  placeholder="Nombre"
                  value={nuevo.nombre}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      nombre: e.target.value,
                    })
                  }
                  required
                />

                {/* Fecha nacimiento */}
                <input
                  type="date"
                  value={nuevo.fecha_nac}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      fecha_nac: e.target.value,
                    })
                  }
                  required
                />

                {/* Select sexo */}
                <select
                  value={nuevo.sexo}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      sexo: e.target.value,
                    })
                  }
                >
                  <option value="Macho">Macho</option>
                  <option value="Hembra">Hembra</option>
                </select>

                {/* Color */}
                <input
                  placeholder="Color"
                  value={nuevo.color}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      color: e.target.value,
                    })
                  }
                  required
                />

                {/* URL foto */}
                <input
                  placeholder="URL Foto"
                  style={{ gridColumn: "span 2" }}
                  value={nuevo.foto_mascota}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      foto_mascota: e.target.value,
                    })
                  }
                />

                {/* Select propietario */}
                <select
                  value={nuevo.id_propietario}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      id_propietario: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Dueño</option>

                  {/* Recorremos propietarios */}
                  {propietarios.map((p) => (
                    <option key={p.id_propietario} value={p.id_propietario}>
                      {/* Nombre y apellido */}
                      {p.persona?.nombre} {p.persona?.apellidoP}
                    </option>
                  ))}
                </select>

                {/* Select especie */}
                <select
                  value={nuevo.id_especie}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      id_especie: e.target.value,

                      // Reiniciamos raza
                      id_raza: "",
                    })
                  }
                  required
                >
                  <option value="">Especie</option>

                  {/* Recorremos especies */}
                  {especies.map((esp) => (
                    <option key={esp.id_especie} value={esp.id_especie}>
                      {esp.nombre_especie}
                    </option>
                  ))}
                </select>

                {/* Select raza */}
                <select
                  value={nuevo.id_raza}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      id_raza: e.target.value,
                    })
                  }
                  // Se deshabilita si no hay especie
                  disabled={!nuevo.id_especie}
                  required
                >
                  <option value="">Raza</option>

                  {/* Recorremos razas */}
                  {razas.map((r) => (
                    <option key={r.id_raza} value={r.id_raza}>
                      {r.nombre_raza}
                    </option>
                  ))}
                </select>
              </div>

              {/* Acciones modal */}
              <div className="modal-actions" style={{ marginTop: "20px" }}>
                {/* Botón cancelar */}
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="btn-delete"
                >
                  <X size={16} /> Cancelar
                </button>

                {/* Botón guardar */}
                <button
                  type="submit"
                  className="btn-add"
                  style={{
                    backgroundColor: editMode ? "#fbff00" : "#ff00ff",
                    color: editMode ? "#000" : "#fff",
                  }}
                >
                  <Save size={16} />

                  {/* Texto dinámico */}
                  {editMode ? "Actualizar" : "Guardar"}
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
export default Mascotas;
