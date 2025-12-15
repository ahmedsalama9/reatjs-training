import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { indigo, orange } from "@mui/material/colors";
import { purple } from "@mui/material/colors";

const theme = createTheme({
  status: {
    danger: orange[500],
  },
  //for pl
  palette: {
    primary: {
      main: indigo[200],
    },
    secondary: {
      main: purple[500],
    },
  },
  // for typoghraph
  typography: {
    fontFamily: ["Outfit"],
  },
});

createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <StrictMode>
      <App />
    </StrictMode>
  </ThemeProvider>
);
