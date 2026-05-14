// Importamos React y hooks necesarios: useState para estados y useEffect para efectos secundarios
import React, { useState, useEffect } from "react";

// Importamos la configuración del API (probablemente axios configurado)
import api from "../services/api";

// Importamos iconos desde lucide-react para la interfaz
import { Edit, Trash2, Plus, Syringe } from "lucide-react";

// Importamos estilos CSS del componente Vacunas
import "./Vacunas.css";

// Definimos el componente funcional Vacunas
const Vacunas = () => {
  // Estado que guarda la lista de vacunas (catálogo obtenido del backend)
  const [catalogo, setCatalogo] = useState([]);

  // Estado para controlar si el modal está visible
  const [showModal, setShowModal] = useState(false);

  // Estado para saber si estamos editando o creando una vacuna
  const [editMode, setEditMode] = useState(false);

  // Estado del formulario (datos de una vacuna)
  const [form, setForm] = useState({
    id_vacuna: null,
    nombre_vacuna: "",
    laboratorio: "",
  });

  // Función asíncrona para obtener vacunas desde el backend
  const cargarCatalogo = async () => {
    try {
      // Petición GET al backend para obtener todas las vacunas
      const res = await api.get("/vacunacion/catalogo");

      // Guardamos los datos en el estado catalogo
      setCatalogo(res.data);
    } catch (error) {
      // Manejo de errores en caso de falla en la petición
      console.error("Error al cargar catálogo", error);
    }
  };

  // useEffect: se ejecuta una sola vez al montar el componente
  useEffect(() => {
    cargarCatalogo();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita recarga de la página

    try {
      // Si estamos en modo edición
      if (editMode) {
        await api.put(`/vacunacion/catalogo/${form.id_vacuna}`, form);
      } else {
        // Si estamos creando una nueva vacuna
        await api.post("/vacunacion/catalogo", form);
      }

      // Cerramos modal y recargamos datos
      cerrarModal();
      cargarCatalogo();
    } catch (error) {
      // Mensaje de error si falla el guardado
      alert("Error al guardar la vacuna");
    }
  };

  // Función que activa modo edición y carga datos en el formulario
  const handleEdit = (v) => {
    setForm(v); // llenamos formulario con datos de la vacuna seleccionada
    setEditMode(true); // activamos modo edición
    setShowModal(true); // abrimos modal
  };

  const handleDelete = async (id) => {
    // Confirmación antes de eliminar
    if (window.confirm("¿Estás seguro de eliminar esta vacuna del catálogo?")) {
      try {
        // Petición DELETE al backend
        await api.delete(`/vacunacion/catalogo/${id}`);

        // Recargamos catálogo para actualizar tabla
        cargarCatalogo();
      } catch (error) {
        // Error si no se puede eliminar (por dependencias en historial)
        alert(
          "No se puede eliminar (probablemente está en el historial de alguna mascota)",
        );
      }
    }
  };

  const cerrarModal = () => {
    setShowModal(false); // cerramos modal
    setEditMode(false); // salimos del modo edición

    // Reiniciamos formulario a valores vacíos
    setForm({
      id_vacuna: null,
      nombre_vacuna: "",
      laboratorio: "",
    });
  };

  return (
    <div className="propietarios-container">
      {/* Encabezado */}
      <div className="header-section">
        {/* Título con icono de jeringa */}
        <h2
          style={{
            color: "#00d4ff",
            textShadow: "0 0 10px rgba(0,212,255,0.3)",
          }}
        >
          <Syringe size={30} style={{ marginRight: "10px" }} /> Catálogo de
          Vacunas
        </h2>

        {/* Botón para agregar nueva vacuna */}
        <button
          className="btn-add"
          style={{ backgroundColor: "#00d4ff", color: "#000" }}
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} /> Nueva Vacuna
        </button>
      </div>

      {/* Tabla de vacunas */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre de Vacuna</th>
              <th>Laboratorio</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {/* Recorremos el catálogo de vacunas */}
            {catalogo.map((v) => (
              <tr key={v.id_vacuna}>
                <td>{v.id_vacuna}</td>
                <td style={{ color: "#00d4ff", fontWeight: "bold" }}>
                  {v.nombre_vacuna}
                </td>
                <td>{v.laboratorio}</td>

                <td>
                  {/* Botón editar */}
                  <button
                    className="btn-icon edit"
                    onClick={() => handleEdit(v)}
                  >
                    <Edit size={18} />
                  </button>

                  {/* Botón eliminar */}
                  <button
                    className="btn-icon delete"
                    onClick={() => handleDelete(v.id_vacuna)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div
            className="modal-content"
            style={{ border: "2px solid #00d4ff" }}
          >
            {/* Título dinámico según modo */}
            <h3 style={{ color: "#00d4ff" }}>
              {editMode ? "Editar Vacuna" : "Añadir Vacuna"}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>
              {/* Campo: nombre vacuna */}
              <div className="input-group mb-3">
                <label>Nombre de la Vacuna</label>
                <input
                  value={form.nombre_vacuna}
                  onChange={(e) =>
                    setForm({ ...form, nombre_vacuna: e.target.value })
                  }
                  required
                  placeholder="Ej. Sextuple Canina"
                />
              </div>

              {/* Campo: laboratorio */}
              <div className="input-group mb-3">
                <label>Laboratorio</label>
                <input
                  value={form.laboratorio}
                  onChange={(e) =>
                    setForm({ ...form, laboratorio: e.target.value })
                  }
                  required
                  placeholder="Ej. Zoetis / MSD"
                />
              </div>

              {/* Botones del modal */}
              <div className="modal-actions">
                {/* Cancelar */}
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="btn-delete"
                >
                  Cancelar
                </button>

                {/* Guardar */}
                <button
                  type="submit"
                  className="btn-add"
                  style={{ backgroundColor: "#00d4ff", color: "#000" }}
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

// Exportamos el componente para poder usarlo en otras partes del sistema
export default Vacunas;
