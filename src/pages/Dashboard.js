import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { Box, Typography, Grid, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
  window.location.href = "/";
};

  useEffect(() => {
    API.get("auth/me").then((res) => setUser(res.data)).catch(() => logout());
  }, []);

  if (!user) return <Typography>Cargando...</Typography>;

  const rol = user.rol;

  return (
    <>
      <Navbar onLogout={logout} role={rol} />
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Bienvenido, {user.email}
        </Typography>

        {rol === "user" && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/profile")}>
                👤 Perfil
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/alerts")}>
                🚨 Mis Alertas
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/appointments")}>
                📅 Citas Médicas
              </Paper>
            </Grid>
          </Grid>
        )}

        {rol === "nurse" && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/records")}>
                📋 Registros Clínicos
              </Paper>
            </Grid>
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/vitals")}>
                🩺 Signos Vitales
              </Paper>
            </Grid>
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/alerts")}>
                🚨 Alertas
              </Paper>
            </Grid>
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2, textAlign: "center" }} onClick={() => navigate("/appointments")}>
                📅 Citas Pacientes
              </Paper>
            </Grid>
          </Grid>
        )}
      </Box>
    </>
  );
}
