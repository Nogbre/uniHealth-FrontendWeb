import React, { useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Vitals() {
  const [form, setForm] = useState({
    pas_sistolica: "",
    pas_diastolica: "",
    spo2: "",
    temp_c: "",
  });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("vitals", { paciente_id: 1, ...form });
      setMsg("Signos vitales registrados ✅");
    } catch {
      setMsg("Error al registrar ❌");
    }
  };

  return (
    <>
      <Navbar onLogout={() => localStorage.clear()} />
      <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
        <Paper sx={{ p: 3, width: 400 }}>
          <Typography variant="h5">Registrar Signos Vitales</Typography>
          <form onSubmit={handleSubmit}>
            {Object.keys(form).map((k) => (
              <TextField
                key={k}
                label={k}
                fullWidth
                margin="normal"
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
            ))}
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Guardar
            </Button>
          </form>
          {msg && <Typography mt={2}>{msg}</Typography>}
        </Paper>
      </Box>
    </>
  );
}
