// Importamos React para poder crear el componente funcional
// useState = para manejar estados (datos que cambian)
// useEffect = para ejecutar código automáticamente al cargar el componente
import React, { useState, useEffect } from "react";

// Importamos la configuración de la API (normalmente Axios)
// Esto permite conectar con el backend (GET, POST, PUT, DELETE)
import api from "../services/api";

// Importamos iconos de lucide-react
// Edit = editar
// Trash2 = eliminar
// Plus = agregar/nuevo
import { Edit, Trash2, Plus } from "lucide-react";

// Importamos los estilos CSS del módulo
import "./Medicinas.css";

// Definimos el componente funcional llamado Medicinas
const Medicinas = () => {
  // Estado que almacena todas las medicinas obtenidas del backend
  const [medicinas, setMedicinas] = useState([]);

  // Estado para mostrar u ocultar el modal (ventana emergente)
  const [showModal, setShowModal] = useState(false);

  // Estado para saber si estamos editando o creando una medicina nueva
  const [editMode, setEditMode] = useState(false);

  // Estado que guarda el ID de la medicina seleccionada (cuando editamos o eliminamos)
  const [currentId, setCurrentId] = useState(null);

  // Estado del formulario (datos que escribe el usuario)
  const [form, setForm] = useState({
    // Principio activo del medicamento
    principio_activo: "",

    // Presentación (tabletas, jarabe, etc.)
    presentacion: "",

    // Marca o laboratorio
    marca: "",
  });

  // Función asíncrona para obtener todas las medicinas del backend
  const cargarMedicinas = async () => {
    // try para intentar ejecutar la petición
    try {
      // Hacemos petición GET al endpoint /medicinas
      const res = await api.get("/medicinas");

      // Guardamos la respuesta en el estado medicinas
      setMedicinas(res.data);
    } catch (error) {
      // Si hay error lo mostramos en consola
      console.error(error);
    }
  };

  // useEffect se ejecuta automáticamente cuando el componente carga
  // [] significa que solo se ejecuta una vez al iniciar
  useEffect(() => {
    cargarMedicinas();
  }, []);

  // Función para enviar el formulario (crear o actualizar)
  const handleSubmit = async (e) => {
    // Evita que la página se recargue al enviar formulario
    e.preventDefault();

    try {
      // Si estamos en modo edición
      if (editMode) {
        // Hacemos petición PUT para actualizar medicina existente
        await api.put(`/medicinas/${currentId}`, form);
      } else {
        // Si no estamos editando, creamos una nueva medicina con POST
        await api.post("/medicinas", form);
      }

      // Cerramos el modal después de guardar
      setShowModal(false);

      // Reiniciamos el formulario
      resetForm();

      // Recargamos la lista de medicinas actualizada
      cargarMedicinas();
    } catch (error) {
      // Mostramos mensaje de error si algo falla
      alert("Error al procesar la medicina");
    }
  };

  // Función para reiniciar el formulario a valores vacíos
  const resetForm = () => {
    setForm({
      principio_activo: "",
      presentacion: "",
      marca: "",
    });

    // Salimos del modo edición
    setEditMode(false);

    // Limpiamos el ID seleccionado
    setCurrentId(null);
  };

  // Función para preparar datos al editar una medicina
  const handleEdit = (med) => {
    // Cargamos los datos de la medicina en el formulario
    setForm({
      principio_activo: med.principio_activo,
      presentacion: med.presentacion,
      marca: med.marca,
    });

    // Guardamos el ID de la medicina que se está editando
    setCurrentId(med.id_medicina);

    // Activamos modo edición
    setEditMode(true);

    // Mostramos el modal
    setShowModal(true);
  };

  // Función para eliminar una medicina
  const handleDelete = async (id) => {
    // Confirmación antes de eliminar
    if (window.confirm("¿Estás seguro de eliminar esta medicina?")) {
      try {
        // Petición DELETE al backend
        await api.delete(`/medicinas/${id}`);

        // Recargamos lista de medicinas
        cargarMedicinas();
      } catch (error) {
        // Mensaje si no se puede eliminar
        alert("No se puede eliminar (posiblemente está en uso)");
      }
    }
  };

  // Renderizado del componente (lo que se muestra en pantalla)
  return (
    // Contenedor principal
    <div className="propietarios-container">
      {/* Encabezado */}
      <div className="header-section">
        {/* Título del módulo */}
        <h2 style={{ color: "#fbff00", textShadow: "0 0 10px #fbff00" }}>
          Catálogo de Medicinas
        </h2>

        {/* Botón para abrir modal de nueva medicina */}
        <button
          className="btn-add"
          style={{ backgroundColor: "#fbff00", color: "#000" }}
          onClick={() => {
            // Reiniciamos formulario antes de crear nueva medicina
            resetForm();

            // Mostramos modal
            setShowModal(true);
          }}
        >
          <Plus size={18} /> Nueva Medicina
        </button>
      </div>

      {/* Contenedor de tabla */}
      <div className="table-responsive">
        {/* Tabla de medicinas */}
        <table className="custom-table">
          {/* Encabezado de tabla */}
          <thead>
            <tr>
              <th>ID</th>
              <th>Principio Activo</th>
              <th>Presentación</th>
              <th>Marca</th>
              <th>Acciones</th>
            </tr>
          </thead>

          {/* Cuerpo de tabla */}
          <tbody>
            {/* Recorremos todas las medicinas */}
            {medicinas.map((m) => (
              // Cada fila representa una medicina
              <tr key={m.id_medicina}>
                {/* ID de medicina */}
                <td>{m.id_medicina}</td>

                {/* Principio activo */}
                <td style={{ fontWeight: "bold" }}>{m.principio_activo}</td>

                {/* Presentación */}
                <td>{m.presentacion}</td>

                {/* Marca */}
                <td>{m.marca}</td>

                {/* Botones de acción */}
                <td>
                  {/* Editar */}
                  <button
                    className="btn-icon edit"
                    onClick={() => handleEdit(m)}
                  >
                    <Edit size={18} />
                  </button>

                  {/* Eliminar */}
                  <button
                    className="btn-icon delete"
                    onClick={() => handleDelete(m.id_medicina)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal (solo se muestra si showModal es true) */}
      {showModal && (
        // Fondo oscuro del modal
        <div className="modal-overlay">
          {/* Contenido del modal */}
          <div
            className="modal-content"
            style={{ border: "2px solid #fbff00" }}
          >
            {/* Título dinámico */}
            <h3 style={{ color: "#fbff00" }}>
              {editMode ? "Editar Medicina" : "Nueva Medicina"}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>
              {/* Campo principio activo */}
              <div className="input-group mb-3">
                <label>Principio Activo</label>

                <input
                  value={form.principio_activo}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      principio_activo: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* Campo presentación */}
              <div className="input-group mb-3">
                <label>Presentación</label>

                <input
                  placeholder="Ej. Suspensión 50ml, Tabletas"
                  value={form.presentacion}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      presentacion: e.target.value,
                    })
                  }
                />
              </div>

              {/* Campo marca */}
              <div className="input-group mb-3">
                <label>Marca / Laboratorio</label>

                <input
                  value={form.marca}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      marca: e.target.value,
                    })
                  }
                />
              </div>

              {/* Botones del modal */}
              <div className="modal-actions">
                {/* Cancelar */}
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-delete"
                >
                  Cancelar
                </button>

                {/* Guardar */}
                <button
                  type="submit"
                  className="btn-add"
                  style={{
                    backgroundColor: "#fbff00",
                    color: "#000",
                  }}
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Exportamos el componente para poder usarlo en otras partes del proyecto
export default Medicinas;
