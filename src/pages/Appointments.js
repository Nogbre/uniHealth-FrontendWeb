import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
} from "@mui/material";

export default function Appointments() {
  const [citas, setCitas] = useState([]);
  const [form, setForm] = useState({
    enfermero_id: "",
    tipo_servicio_codigo: "control",
    start_ts: "",
    end_ts: "",
    reason: "",
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("appointments?mine=true")
      .then((res) => setCitas(res.data))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("appointments", form);
      setMsg("Cita creada correctamente ✅");
    } catch {
      setMsg("Error al crear cita ❌");
    }
  };

  return (
    <>
      <Navbar onLogout={() => localStorage.clear()} />
      <Box sx={{ p: 4 }}>
        <Typography variant="h5">Citas Médicas</Typography>

        <Paper sx={{ p: 3, mb: 3, mt: 2 }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  label="ID Enfermero"
                  fullWidth
                  value={form.enfermero_id}
                  onChange={(e) =>
                    setForm({ ...form, enfermero_id: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Motivo"
                  fullWidth
                  value={form.reason}
                  onChange={(e) =>
                    setForm({ ...form, reason: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  type="datetime-local"
                  label="Inicio"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.start_ts}
                  onChange={(e) =>
                    setForm({ ...form, start_ts: e.target.value })
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  type="datetime-local"
                  label="Fin"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.end_ts}
                  onChange={(e) => setForm({ ...form, end_ts: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained">
                  Agendar Cita
                </Button>
              </Grid>
            </Grid>
          </form>
          {msg && <Typography mt={2}>{msg}</Typography>}
        </Paper>

        <Typography variant="h6">Mis Citas</Typography>
        {citas.length === 0 ? (
          <Typography mt={2}>No tienes citas registradas.</Typography>
        ) : (
          citas.map((c) => (
            <Paper key={c.id} sx={{ p: 2, mt: 2 }}>
              <Typography>
                {new Date(c.inicio).toLocaleString()} - {c.estado}
              </Typography>
              <Typography>{c.motivo}</Typography>
            </Paper>
          ))
        )}
      </Box>
    </>
  );
}
