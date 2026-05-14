// Importamos React y hooks necesarios: useState (estado) y useEffect (efectos secundarios)
import React, { useState, useEffect } from "react";

// Importamos configuración de API (axios o servicio personalizado)
import api from "../services/api";

// Importamos iconos desde lucide-react para la interfaz gráfica
import { Edit, Trash2, UserPlus, Save, X } from "lucide-react";

// Importamos estilos CSS del componente Propietarios
import "./Propietarios.css";

// Definimos el componente funcional principal
const Propietarios = () => {
  // Estado que almacena la lista de propietarios obtenida del backend
  const [propietarios, setPropietarios] = useState([]);

  // Controla si el modal está visible o no
  const [showModal, setShowModal] = useState(false);

  // Indica si estamos en modo edición o creación
  const [editMode, setEditMode] = useState(false);

  // Guarda el ID del propietario que se está editando
  const [selectedId, setSelectedId] = useState(null);

  // Estados para catálogos de ubicación
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [colonias, setColonias] = useState([]);

  // Objeto base del formulario para crear/editar propietario
  const initialForm = {
    nombre: "",
    apellidoP: "",
    apellidoM: "",
    fecha_nac: "",
    sexo: "Masculino",
    num_telefono: "",
    correo: "",
    calle: "",
    numero_ext: "",
    numero_int: "",
    id_estado: "",
    id_municipio: "",
    id_colonia: "",
  };

  // Estado del formulario (datos del propietario actual)
  const [nuevo, setNuevo] = useState(initialForm);

  // Función para obtener propietarios y estados desde backend
  const cargarDatos = async () => {
    try {
      // Ejecutamos dos peticiones en paralelo para optimizar tiempo
      const [resProp, resEst] = await Promise.all([
        api.get("/propietarios"),
        api.get("/catalogos/ubicacion/estados"),
      ]);

      // Guardamos resultados en estados
      setPropietarios(resProp.data);
      setEstados(resEst.data);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  // useEffect: se ejecuta una sola vez al cargar el componente
  useEffect(() => {
    cargarDatos();
  }, []);

  // Cuando cambia el estado seleccionado, cargamos municipios
  useEffect(() => {
    if (nuevo.id_estado) {
      api
        .get(`/catalogos/ubicacion/municipios/por-estado/${nuevo.id_estado}`)
        .then((res) => setMunicipios(res.data))
        .catch((err) => console.error(err));
    }
  }, [nuevo.id_estado]);

  // Cuando cambia el municipio, cargamos colonias
  useEffect(() => {
    if (nuevo.id_municipio) {
      api
        .get(
          `/catalogos/ubicacion/colonias/por-municipio/${nuevo.id_municipio}`,
        )
        .then((res) => setColonias(res.data))
        .catch((err) => console.error(err));
    }
  }, [nuevo.id_municipio]);

  // Función para cargar datos del propietario seleccionado en el formulario
  const handleEdit = (p) => {
    setEditMode(true); // activar modo edición
    setSelectedId(p.id_propietario); // guardar ID

    // Rellenar formulario con datos del propietario
    setNuevo({
      nombre: p.persona?.nombre,
      apellidoP: p.persona?.apellidoP,
      apellidoM: p.persona?.apellidoM,
      fecha_nac: p.persona?.fecha_nac,

      // Convertimos M/F de BD a texto para el select
      sexo: p.persona?.sexo === "M" ? "Masculino" : "Femenino",

      num_telefono: p.persona?.num_telefono,
      correo: p.persona?.correo,

      // Dirección anidada
      calle: p.persona?.direccion?.calle,
      numero_ext: p.persona?.direccion?.numero_ext,
      numero_int: p.persona?.direccion?.numero_int,

      // Ubicación jerárquica (estado → municipio → colonia)
      id_estado: p.persona?.direccion?.colonia?.municipio?.estado?.id_estado,
      id_municipio: p.persona?.direccion?.colonia?.municipio?.id_municipio,
      id_colonia: p.persona?.direccion?.colonia?.id_colonia,
    });

    // Abrimos modal
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    // Confirmación antes de eliminar
    if (
      window.confirm(
        "¿Estás seguro de eliminar este propietario? Se borrarán sus datos permanentemente.",
      )
    ) {
      try {
        // Petición DELETE al backend
        await api.delete(`/propietarios/${id}`);

        // Recargar datos actualizados
        cargarDatos();
      } catch (error) {
        alert("Error al eliminar");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita recarga de página

    // Conversión de sexo a formato de base de datos
    const generoMapeado = nuevo.sexo === "Masculino" ? "M" : "F";

    // Construimos objeto según estructura del backend
    const dataAEnviar = {
      persona: {
        nombre: nuevo.nombre,
        apellidoP: nuevo.apellidoP,
        apellidoM: nuevo.apellidoM,
        fecha_nac: nuevo.fecha_nac,
        sexo: generoMapeado,
        num_telefono: nuevo.num_telefono,
        correo: nuevo.correo,

        direccion: {
          calle: nuevo.calle,
          numero_ext: nuevo.numero_ext,
          numero_int: nuevo.numero_int,

          // Solo se envía referencia de colonia
          colonia: { id_colonia: parseInt(nuevo.id_colonia) },
        },
      },
    };

    try {
      // Si estamos editando
      if (editMode) {
        await api.put(`/propietarios/${selectedId}`, dataAEnviar);
        alert("Propietario actualizado.");
      } else {
        // Si estamos creando
        await api.post("/propietarios", dataAEnviar);
        alert("Propietario registrado.");
      }

      // Cerramos modal y reseteamos formulario
      setShowModal(false);
      setNuevo(initialForm);
      setEditMode(false);

      // Recargamos datos
      cargarDatos();
    } catch (error) {
      alert("Error al procesar la solicitud");
    }
  };

  return (
    <div className="propietarios-container">
      {/* Encabezado */}
      <div className="header-section">
        <h2 style={{ color: "#00d4ff" }}>Gestión de Propietarios</h2>

        {/* Botón para crear nuevo propietario */}
        <button
          className="btn-add"
          onClick={() => {
            setEditMode(false);
            setNuevo(initialForm);
            setShowModal(true);
          }}
        >
          <UserPlus size={18} /> Nuevo Propietario
        </button>
      </div>

      {/* Tabla de propietarios */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Género</th>
              <th>Ubicación</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {/* Recorremos lista de propietarios */}
            {propietarios.map((p) => (
              <tr key={p.id_propietario}>
                <td>{`${p.persona?.nombre} ${p.persona?.apellidoP}`}</td>
                <td>{p.persona?.num_telefono}</td>

                {/* Conversión visual del género */}
                <td>{p.persona?.sexo === "M" ? "Masculino" : "Femenino"}</td>

                <td>{p.persona?.direccion?.colonia?.nombre_colonia}</td>

                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {/* Botón editar */}
                    <button className="btn-edit" onClick={() => handleEdit(p)}>
                      <Edit size={16} />
                    </button>

                    {/* Botón eliminar */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(p.id_propietario)}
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

      {showModal && (
        <div className="modal-overlay">
          <div
            className="modal-content"
            style={{
              maxWidth: "850px",
              border: editMode ? "2px solid #fbff00" : "2px solid #00d4ff",
            }}
          >
            {/* Título dinámico */}
            <h3 style={{ color: editMode ? "#fbff00" : "#00d4ff" }}>
              {editMode ? "Editar Propietario" : "Registrar Propietario"}
            </h3>

            {/* Formulario */}
            <form onSubmit={handleSubmit}>
              {/* Inputs del formulario */}
              <div
                className="form-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "10px",
                }}
              >
                <input
                  placeholder="Nombre"
                  value={nuevo.nombre}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, nombre: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Ap. Paterno"
                  value={nuevo.apellidoP}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, apellidoP: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Ap. Materno"
                  value={nuevo.apellidoM}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, apellidoM: e.target.value })
                  }
                />

                <input
                  type="date"
                  value={nuevo.fecha_nac}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, fecha_nac: e.target.value })
                  }
                  required
                />

                <select
                  value={nuevo.sexo}
                  onChange={(e) => setNuevo({ ...nuevo, sexo: e.target.value })}
                >
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>

                <input
                  placeholder="Teléfono"
                  value={nuevo.num_telefono}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, num_telefono: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Correo"
                  style={{ gridColumn: "span 3" }}
                  value={nuevo.correo}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, correo: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Calle"
                  value={nuevo.calle}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, calle: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="No. Ext"
                  value={nuevo.numero_ext}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, numero_ext: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="No. Int"
                  value={nuevo.numero_int}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, numero_int: e.target.value })
                  }
                />

                {/* Select de estado */}
                <select
                  value={nuevo.id_estado}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      id_estado: e.target.value,
                      id_municipio: "",
                      id_colonia: "",
                    })
                  }
                  required
                >
                  <option value="">Estado</option>
                  {estados.map((est) => (
                    <option key={est.id_estado} value={est.id_estado}>
                      {est.nombre_estado}
                    </option>
                  ))}
                </select>

                {/* Select de municipio */}
                <select
                  value={nuevo.id_municipio}
                  onChange={(e) =>
                    setNuevo({
                      ...nuevo,
                      id_municipio: e.target.value,
                      id_colonia: "",
                    })
                  }
                  disabled={!nuevo.id_estado}
                  required
                >
                  <option value="">Municipio</option>
                  {municipios.map((mun) => (
                    <option key={mun.id_municipio} value={mun.id_municipio}>
                      {mun.nombre_municipio}
                    </option>
                  ))}
                </select>

                {/* Select de colonia */}
                <select
                  value={nuevo.id_colonia}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, id_colonia: e.target.value })
                  }
                  disabled={!nuevo.id_municipio}
                  required
                >
                  <option value="">Colonia</option>
                  {colonias.map((col) => (
                    <option key={col.id_colonia} value={col.id_colonia}>
                      {col.nombre_colonia}
                    </option>
                  ))}
                </select>
              </div>

              {/* Botones del modal */}
              <div className="modal-actions" style={{ marginTop: "20px" }}>
                {/* Cancelar */}
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-delete"
                >
                  <X size={16} /> Cancelar
                </button>

                {/* Guardar / actualizar */}
                <button type="submit" className="btn-add">
                  <Save size={16} /> {editMode ? "Actualizar" : "Guardar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Exportamos el componente para usarlo en el sistema
export default Propietarios;
