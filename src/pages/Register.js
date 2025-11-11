import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Avatar,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("auth/register", {
        email,
        password,
        role: "user",
      });
      localStorage.setItem("access_token", res.data.access_token);
      localStorage.setItem("refresh_token", res.data.refresh_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch {
      setMsg("Error al registrar usuario ❌");
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#e3f2fd",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{ p: 5, borderRadius: 3, width: 400, textAlign: "center" }}
      >
        <Avatar sx={{ bgcolor: "secondary.main", m: "auto" }}>
          <PersonAddAltIcon />
        </Avatar>
        <Typography variant="h5" sx={{ mt: 2, fontWeight: "bold" }}>
          Registro de Paciente
        </Typography>
        <form onSubmit={handleRegister}>
          <TextField
            label="Correo electrónico"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Contraseña"
            type="password"
            fullWidth
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            fullWidth
            type="submit"
            variant="contained"
            color="secondary"
            sx={{ mt: 2, py: 1 }}
          >
            Registrarse
          </Button>
        </form>
        {msg && (
          <Typography color="error" sx={{ mt: 2 }}>
            {msg}
          </Typography>
        )}
        <Typography sx={{ mt: 3 }}>
          ¿Ya tienes cuenta?{" "}
          <Button onClick={() => navigate("/")}>Inicia sesión</Button>
        </Typography>
      </Paper>
    </Box>
  );
}
