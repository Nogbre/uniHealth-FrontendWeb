import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1565c0" },
    secondary: { main: "#00bfa5" },
    background: { default: "#f5f8fa" },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

export default theme;
