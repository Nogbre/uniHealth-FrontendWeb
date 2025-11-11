import React, { useEffect, useState } from "react";
import API from "../api/api";

export default function HistorialMedico() {
  const [historial, setHistorial] = useState([]);

  useEffect(() => {
    API.get("historial/") // endpoint de Django
      .then((res) => setHistorial(res.data))
      .catch(() => console.error("Error cargando historial"));
  }, []);

  return (
    <div>
      <h2>Historial Médico</h2>
      <ul>
        {historial.map((h, i) => (
          <li key={i}>
            <strong>{h.nombre_paciente}</strong> — {h.enfermedad}
          </li>
        ))}
      </ul>
    </div>
  );
}
