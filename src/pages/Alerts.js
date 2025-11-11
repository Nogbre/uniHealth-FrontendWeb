import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { Box, Button, TextField, Typography, Paper, Snackbar, Alert } from "@mui/material";

export default function Alerts() {
  const [alertas, setAlertas] = useState([]);
  const [desc, setDesc] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [coords, setCoords] = useState({ lat: null, lng: null });

  // Cargar alertas existentes
  useEffect(() => {
    API.get("alerts")
      .then((res) => setAlertas(res.data))
      .catch((err) => console.error("Error cargando alertas:", err));
  }, []);

  // Obtener ubicación actual
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({
            lat: parseFloat(pos.coords.latitude.toFixed(6)),
            lng: parseFloat(pos.coords.longitude.toFixed(6)),
          });
        },
        (err) => {
          console.warn("Ubicación no disponible:", err.message);
          setMsg({
            text: "No se pudo obtener ubicación. Usa conexión segura (https).",
            type: "warning",
          });
        }
      );
    } else {
      setMsg({
        text: "Tu navegador no soporta geolocalización.",
        type: "error",
      });
    }
  }, []);

  // Crear alerta
  const crearAlerta = async () => {
  if (!desc.trim()) {
    setMsg({ text: "Por favor ingresa una descripción", type: "warning" });
    return;
  }

  if (!coords.lat || !coords.lng) {
    setMsg({
      text: "Ubicación no disponible. No se puede crear la alerta.",
      type: "error",
    });
    return;
  }

  try {
    const res = await API.post("alerts", {
      latitud: coords.lat,
      longitud: coords.lng,
      descripcion: desc.trim(),
      tipo_alerta_id: 2, // ✅ 'cardio' (verifica el ID exacto en tu tabla)
      fuente: "app",
    });

    setAlertas((prev) => [...prev, res.data]);
    setDesc("");
    setMsg({ text: "✅ Alerta creada correctamente", type: "success" });
  } catch (error) {
    console.error("Error al crear alerta:", error.response?.data || error);
    const backendMsg =
      error.response?.data?.detail ||
      JSON.stringify(error.response?.data?.errors || {}) ||
      "Error al crear la alerta. Verifica los campos.";
    setMsg({ text: backendMsg, type: "error" });
  }
};

  const handleCloseMsg = () => setMsg({ text: "", type: "" });

  return (
    <>
      <Navbar onLogout={() => localStorage.clear()} />
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight="bold">
          Alertas Médicas
        </Typography>

        {/* Formulario de alerta */}
        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <TextField
            fullWidth
            label="Descripción de la emergencia"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <Button variant="contained" color="error" onClick={crearAlerta}>
            Enviar alerta
          </Button>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Ubicación actual:{" "}
          {coords.lat && coords.lng
            ? `${coords.lat}, ${coords.lng}`
            : "Obteniendo ubicación..."}
        </Typography>

        {/* Listado de alertas */}
        <Box sx={{ mt: 3 }}>
          {alertas.length === 0 ? (
            <Typography color="text.secondary">
              No hay alertas registradas.
            </Typography>
          ) : (
            alertas.map((a) => (
              <Paper key={a.id} sx={{ p: 2, mt: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {a.tipo_alerta?.nombre || "Alerta médica"}
                </Typography>
                <Typography>{a.descripcion}</Typography>
                <Typography color="text.secondary">
                  Estado: {a.estado || "pendiente"}
                </Typography>
              </Paper>
            ))
          )}
        </Box>

        {/* Snackbar */}
        <Snackbar
          open={Boolean(msg.text)}
          autoHideDuration={4000}
          onClose={handleCloseMsg}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity={msg.type || "info"} onClose={handleCloseMsg}>
            {msg.text}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
}
