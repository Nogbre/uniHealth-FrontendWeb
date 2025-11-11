import React from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onLogout, role }) {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: "#1565c0" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          UNIHealth
        </Typography>
        <Button color="inherit" onClick={() => navigate("/dashboard")}>Inicio</Button>
        {role === "user" && (
          <>
            <Button color="inherit" onClick={() => navigate("/profile")}>Perfil</Button>
            <Button color="inherit" onClick={() => navigate("/alerts")}>Alertas</Button>
            <Button color="inherit" onClick={() => navigate("/appointments")}>Citas</Button>
          </>
        )}
        {role === "nurse" && (
          <>
            <Button color="inherit" onClick={() => navigate("/records")}>Registros</Button>
            <Button color="inherit" onClick={() => navigate("/vitals")}>Signos</Button>
            <Button color="inherit" onClick={() => navigate("/alerts")}>Alertas</Button>
            <Button color="inherit" onClick={() => navigate("/appointments")}>Citas</Button>
          </>
        )}
        <Button color="inherit" onClick={onLogout}>Salir</Button>
      </Toolbar>
    </AppBar>
  );
}
