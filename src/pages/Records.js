import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { Box, Typography, Paper } from "@mui/material";

export default function Records() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    API.get("records")
      .then((res) => setRecords(res.data))
      .catch(() => console.error("Error cargando registros clínicos"));
  }, []);

  return (
    <>
      <Navbar onLogout={() => localStorage.clear()} />
      <Box sx={{ p: 4 }}>
        <Typography variant="h5">Historial Clínico</Typography>
        {records.length === 0 && (
          <Typography mt={2}>No hay registros clínicos disponibles.</Typography>
        )}
        {records.map((r) => (
          <Paper key={r.id} sx={{ p: 2, mt: 2 }}>
            <Typography variant="subtitle1">
              <strong>Tipo:</strong> {r.tipo_nota?.nombre || "Nota médica"}
            </Typography>
            <Typography>{r.nota}</Typography>
            <Typography variant="body2" color="text.secondary">
              Creado el {new Date(r.creado_en).toLocaleString()}
            </Typography>
          </Paper>
        ))}
      </Box>
    </>
  );
}
