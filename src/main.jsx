import ReactDom from "react-dom/client";
import React from "react";
import App from "./App";
import { AuthContext, AuthProvider } from "./context/ContextAuth";
ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App/>
    </AuthProvider>
  </React.StrictMode>
)