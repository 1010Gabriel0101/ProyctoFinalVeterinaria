// Importamos React y hooks necesarios: useState para estados y useEffect para efectos secundarios
import React, { useState, useEffect } from "react";

// Importamos la configuración de API (probablemente axios o fetch configurado)
import api from "../services/api";

// Importamos iconos desde lucide-react para usar en botones de la interfaz
import { Edit, Trash2, Save, X, UserPlus } from "lucide-react";

// Importamos estilos CSS específicos del módulo Médicos
import "./Medicos.css";

// Definimos el componente funcional principal llamado Medicos
const Medicos = () => {
  // Estado que almacena la lista de médicos obtenidos del backend
  const [medicos, setMedicos] = useState([]);

  // Estado para controlar si el modal (ventana emergente) está visible o no
  const [showModal, setShowModal] = useState(false);

  // Estado para saber si estamos en modo edición o creación
  const [editMode, setEditMode] = useState(false);

  // Estado para guardar el ID del médico que se está editando
  const [selectedId, setSelectedId] = useState(null);

  // Estados para catálogos (datos auxiliares del backend)
  const [especialidades, setEspecialidades] = useState([]);
  const [estados, setEstados] = useState([]);
  const [municipios, setMunicipios] = useState([]);
  const [colonias, setColonias] = useState([]);

  // Objeto base que define cómo debe lucir un nuevo médico (formulario vacío)
  const initialForm = {
    nombre: "",
    apellidoP: "",
    apellidoM: "",
    fecha_nac: "",
    sexo: "Masculino",
    num_telefono: "",
    correo: "",
    cedula_profesional: "",
    id_especialidad: "",
    calle: "",
    numero_ext: "",
    numero_int: "",
    id_estado: "",
    id_municipio: "",
    id_colonia: "",
    activo: true,
  };

  // Estado que contiene los datos del formulario (crear/editar médico)
  const [nuevo, setNuevo] = useState(initialForm);

  // Función asíncrona para cargar datos desde el backend
  const cargarDatos = async () => {
    try {
      // Ejecutamos varias peticiones en paralelo para mejorar rendimiento
      const [resMed, resEsp, resEst] = await Promise.all([
        api.get("/medicos"), // obtenemos médicos
        api.get("/catalogos/especialidades"), // obtenemos especialidades
        api.get("/catalogos/ubicacion/estados"), // obtenemos estados
      ]);

      // Guardamos los datos en sus respectivos estados
      setMedicos(resMed.data);
      setEspecialidades(resEsp.data);
      setEstados(resEst.data);
    } catch (error) {
      // Si algo falla, lo mostramos en consola
      console.error(error);
    }
  };

  // useEffect se ejecuta una sola vez al cargar el componente (equivalente a componentDidMount)
  useEffect(() => {
    cargarDatos();
  }, []);

  // Cuando cambia el estado seleccionado, cargamos municipios correspondientes
  useEffect(() => {
    if (nuevo.id_estado) {
      api
        .get(`/catalogos/ubicacion/municipios/por-estado/${nuevo.id_estado}`)
        .then((res) => setMunicipios(res.data));
    }
  }, [nuevo.id_estado]);

  // Cuando cambia el municipio, cargamos colonias correspondientes
  useEffect(() => {
    if (nuevo.id_municipio) {
      api
        .get(
          `/catalogos/ubicacion/colonias/por-municipio/${nuevo.id_municipio}`,
        )
        .then((res) => setColonias(res.data));
    }
  }, [nuevo.id_municipio]);

  // Función que se ejecuta al presionar "editar"
  const handleEdit = (m) => {
    setEditMode(true); // activamos modo edición
    setSelectedId(m.id_medico); // guardamos el ID del médico

    // Llenamos el formulario con los datos del médico seleccionado
    setNuevo({
      nombre: m.persona?.nombre,
      apellidoP: m.persona?.apellidoP,
      apellidoM: m.persona?.apellidoM,
      fecha_nac: m.persona?.fecha_nac,

      // Convertimos "M/F" del backend a texto legible
      sexo: m.persona?.sexo === "M" ? "Masculino" : "Femenino",

      num_telefono: m.persona?.num_telefono,
      correo: m.persona?.correo,
      cedula_profesional: m.cedula_profesional,
      id_especialidad: m.especialidad?.id_especialidad,

      // Dirección del médico (estructura anidada)
      calle: m.persona?.direccion?.calle,
      numero_ext: m.persona?.direccion?.numero_ext,
      numero_int: m.persona?.direccion?.numero_int,

      // Navegación profunda para obtener ubicación
      id_estado: m.persona?.direccion?.colonia?.municipio?.estado?.id_estado,
      id_municipio: m.persona?.direccion?.colonia?.municipio?.id_municipio,
      id_colonia: m.persona?.direccion?.colonia?.id_colonia,

      activo: m.activo,
    });

    // Abrimos el modal de edición
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    // Confirmación antes de eliminar
    if (window.confirm("¿Estás seguro de eliminar a este médico?")) {
      try {
        // Petición DELETE al backend
        await api.delete(`/medicos/${id}`);

        // Recargamos los datos para actualizar la tabla
        cargarDatos();
      } catch (error) {
        alert("Error al eliminar");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita recarga de página

    // Convertimos el sexo del formulario a formato backend
    const generoMapeado = nuevo.sexo === "Masculino" ? "M" : "F";

    // Construimos el objeto que espera el backend
    const dataAEnviar = {
      cedula_profesional: nuevo.cedula_profesional,
      activo: nuevo.activo,

      // Relación con especialidad
      especialidad: { id_especialidad: parseInt(nuevo.id_especialidad) },

      // Objeto persona anidado
      persona: {
        nombre: nuevo.nombre,
        apellidoP: nuevo.apellidoP,
        apellidoM: nuevo.apellidoM,
        fecha_nac: nuevo.fecha_nac,
        sexo: generoMapeado,
        num_telefono: nuevo.num_telefono,
        correo: nuevo.correo,

        // Dirección dentro de persona
        direccion: {
          calle: nuevo.calle,
          numero_ext: nuevo.numero_ext,
          numero_int: nuevo.numero_int,

          // Solo se envía la colonia como referencia
          colonia: { id_colonia: parseInt(nuevo.id_colonia) },
        },
      },
    };

    try {
      // Si estamos editando
      if (editMode) {
        await api.put(`/medicos/${selectedId}`, dataAEnviar);
        alert("Médico actualizado.");
      } else {
        // Si estamos creando
        await api.post("/medicos", dataAEnviar);
        alert("Médico registrado.");
      }

      // Cerramos modal y recargamos datos
      cerrarModal();
      cargarDatos();
    } catch (error) {
      alert("Error al procesar la solicitud.");
    }
  };

  const cerrarModal = () => {
    setShowModal(false); // ocultar modal
    setEditMode(false); // salir modo edición
    setNuevo(initialForm); // resetear formulario
  };

  return (
    <div className="propietarios-container">
      {/* Encabezado */}
      <div className="header-section">
        <h2 style={{ color: "#00d4ff" }}>Gestión de Médicos</h2>

        {/* Botón para crear nuevo médico */}
        <button
          className="btn-add"
          onClick={() => {
            setEditMode(false);
            setShowModal(true);
          }}
        >
          <UserPlus size={18} /> Nuevo Médico
        </button>
      </div>

      {/* Tabla de médicos */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Especialidad</th>
              <th>Género</th>
              <th>Cédula</th>
              <th>Ubicación</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {/* Recorremos lista de médicos */}
            {medicos.map((m) => (
              <tr key={m.id_medico}>
                <td>{`${m.persona?.nombre} ${m.persona?.apellidoP}`}</td>
                <td style={{ color: "#9d50bb" }}>
                  {m.especialidad?.nombre_especialidad}
                </td>
                <td>{m.persona?.sexo === "M" ? "Masculino" : "Femenino"}</td>
                <td>{m.cedula_profesional}</td>
                <td>{m.persona?.direccion?.colonia?.nombre_colonia}</td>

                <td>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {/* Botón editar */}
                    <button className="btn-edit" onClick={() => handleEdit(m)}>
                      <Edit size={16} />
                    </button>

                    {/* Botón eliminar */}
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(m.id_medico)}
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

      {/* Modal de creación / edición */}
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
              {editMode ? "Editar Médico" : "Nuevo Médico"}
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
                  placeholder="Cédula"
                  maxLength="8"
                  value={nuevo.cedula_profesional}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, cedula_profesional: e.target.value })
                  }
                  required
                />

                <select
                  value={nuevo.id_especialidad}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, id_especialidad: e.target.value })
                  }
                  required
                >
                  <option value="">Especialidad</option>

                  {/* Lista de especialidades */}
                  {especialidades.map((esp) => (
                    <option
                      key={esp.id_especialidad}
                      value={esp.id_especialidad}
                    >
                      {esp.nombre_especialidad}
                    </option>
                  ))}
                </select>

                <select
                  value={nuevo.sexo}
                  onChange={(e) => setNuevo({ ...nuevo, sexo: e.target.value })}
                >
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>

                <input
                  type="date"
                  value={nuevo.fecha_nac}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, fecha_nac: e.target.value })
                  }
                  required
                />

                <input
                  placeholder="Teléfono"
                  value={nuevo.num_telefono}
                  onChange={(e) =>
                    setNuevo({ ...nuevo, num_telefono: e.target.value })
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
                  onClick={cerrarModal}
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

// Exportamos el componente para usarlo en otras partes de la aplicación
export default Medicos;
