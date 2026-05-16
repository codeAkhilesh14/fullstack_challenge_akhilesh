import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import { store } from "./app/store.js";
import { ThemeProvider } from "./hooks/useTheme.jsx";
import { AppRoutes } from "./routes/AppRoutes.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <ThemeProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              style: { background: "#0f172a", color: "#e2e8f0", border: "1px solid rgba(148,163,184,.18)" }
            }}
          />
        </ThemeProvider>
      </HelmetProvider>
    </Provider>
  </React.StrictMode>
);
