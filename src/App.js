import { useState } from "react";

function App() {
  const [tareas, setTareas] = useState([
    {
      id: 1,
      titulo: "Configurar entorno",
      descripcion: "Instalar Node.js y herramientas",
      fecha: "2024-10-10",
      estado: true,
    },
  ]);

  const [modo, setModo] = useState("crear"); // crear | editar
  const [tareaActual, setTareaActual] = useState({
    id: null,
    titulo: "",
    descripcion: "",
    fecha: "",
    estado: false,
  });

  const abrirModalCrear = () => {
    setModo("crear");
    setTareaActual({
      id: null,
      titulo: "",
      descripcion: "",
      fecha: "",
      estado: false,
    });
    const modal = new window.bootstrap.Modal(
      document.getElementById("modalTarea")
    );
    modal.show();
  };

  const abrirModalEditar = (tarea) => {
    setModo("editar");
    setTareaActual(tarea);
    const modal = new window.bootstrap.Modal(
      document.getElementById("modalTarea")
    );
    modal.show();
  };

  const guardarTarea = () => {
    if (modo === "crear") {
      setTareas([
        ...tareas,
        {
          ...tareaActual,
          id: tareas.length + 1,
        },
      ]);
    } else {
      setTareas(
        tareas.map((t) => (t.id === tareaActual.id ? tareaActual : t))
      );
    }
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Listado de Tareas</h1>
        <button className="btn btn-primary" onClick={abrirModalCrear}>
          Agregar nueva tarea
        </button>
      </div>

      {/* Tabla */}
      <table className="table table-hover table-bordered">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {tareas.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.titulo}</td>
              <td>{t.descripcion}</td>
              <td>{t.fecha}</td>
              <td>
                <input
                  type="checkbox"
                  checked={t.estado}
                  onChange={() =>
                    setTareas(
                      tareas.map((x) =>
                        x.id === t.id
                          ? { ...x, estado: !x.estado }
                          : x
                      )
                    )
                  }
                />
              </td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => abrirModalEditar(t)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => eliminarTarea(t.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Crear / Editar */}
      <div className="modal fade" id="modalTarea" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                {modo === "crear" ? "Agregar Tarea" : "Editar Tarea"}
              </h5>
              <button
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <label className="form-label">Título</label>
              <input
                type="text"
                className="form-control mb-3"
                value={tareaActual.titulo}
                onChange={(e) =>
                  setTareaActual({
                    ...tareaActual,
                    titulo: e.target.value,
                  })
                }
              />

              <label className="form-label">Descripción</label>
              <textarea
                className="form-control mb-3"
                value={tareaActual.descripcion}
                onChange={(e) =>
                  setTareaActual({
                    ...tareaActual,
                    descripcion: e.target.value,
                  })
                }
              />

              <label className="form-label">Fecha</label>
              <input
                type="date"
                className="form-control mb-3"
                value={tareaActual.fecha}
                onChange={(e) =>
                  setTareaActual({
                    ...tareaActual,
                    fecha: e.target.value,
                  })
                }
              />

              <label className="form-label">Estado</label>
              <input
                type="checkbox"
                checked={tareaActual.estado}
                onChange={(e) =>
                  setTareaActual({
                    ...tareaActual,
                    estado: e.target.checked,
                  })
                }
              />
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={guardarTarea}
                data-bs-dismiss="modal"
              >
                Guardar
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
