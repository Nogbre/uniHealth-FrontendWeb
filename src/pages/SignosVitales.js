import React, { useState } from "react";
import API from "../api/api";

export default function SignosVitales() {
  const [form, setForm] = useState({
    presion: "",
    pulso: "",
    temperatura: "",
    oxigeno: "",
  });
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("signos/", form);
      setMensaje("Signos vitales registrados correctamente.");
    } catch {
      setMensaje("Error al registrar.");
    }
  };

  return (
    <div>
      <h2>Registrar Signos Vitales</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((k) => (
          <input
            key={k}
            placeholder={k}
            value={form[k]}
            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
          />
        ))}
        <button type="submit">Guardar</button>
      </form>
      <p>{mensaje}</p>
    </div>
  );
}
