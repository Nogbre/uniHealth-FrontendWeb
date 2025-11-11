import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Profile() {
  const [profile, setProfile] = useState({
    nombres: "",
    apellidos: "",
    fecha_nacimiento: "",
    sexo: "X",
    contacto_emergencia: "",
    alergias: "",
    antecedentes: "",
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("me/profile")
      .then((res) => setProfile(res.data))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put("me/profile", profile);
      setMsg("Perfil actualizado ✅");
    } catch {
      setMsg("Error al guardar perfil ❌");
    }
  };

  return (
    <>
      <Navbar onLogout={() => localStorage.clear()} />
      <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
        <Paper sx={{ p: 3, width: 500 }}>
          <Typography variant="h5">Perfil Médico</Typography>
          <form onSubmit={handleSubmit}>
            {Object.entries(profile).map(([key, val]) => (
              <TextField
                key={key}
                margin="normal"
                fullWidth
                label={key}
                value={val || ""}
                onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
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
