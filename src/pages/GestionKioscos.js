import React, { useState, useEffect } from "react";
import API from "../api/api";

export default function GestionKioscos() {
  const [kioscos, setKioscos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", ubicacion: "" });

  useEffect(() => {
    API.get("kioscos/").then((res) => setKioscos(res.data));
  }, []);

  const agregar = async (e) => {
    e.preventDefault();
    const res = await API.post("kioscos/", nuevo);
    setKioscos([...kioscos, res.data]);
    setNuevo({ nombre: "", ubicacion: "" });
  };

  return (
    <div>
      <h2>Gestión de Kioscos</h2>
      <form onSubmit={agregar}>
        <input
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          placeholder="Ubicación"
          value={nuevo.ubicacion}
          onChange={(e) => setNuevo({ ...nuevo, ubicacion: e.target.value })}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {kioscos.map((k, i) => (
          <li key={i}>
            {k.nombre} — {k.ubicacion}
          </li>
        ))}
      </ul>
    </div>
  );
}
