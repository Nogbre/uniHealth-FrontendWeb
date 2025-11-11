import React, { useState } from "react";
import API from "../api/api";

export default function Citas() {
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("citas/", { fecha, hora });
      setMensaje("Cita agendada correctamente.");
    } catch {
      setMensaje("Error al agendar cita.");
    }
  };

  return (
    <div>
      <h2>Agendar Cita</h2>
      <form onSubmit={handleSubmit}>
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
        <button type="submit">Agendar</button>
      </form>
      <p>{mensaje}</p>
    </div>
  );
}
