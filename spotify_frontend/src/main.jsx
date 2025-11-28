import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CookiesProvider } from "react-cookie";
import PlayerContextProvider from "./context/PlayerContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <CookiesProvider>
    <PlayerContextProvider>
      <App />
    </PlayerContextProvider>
  </CookiesProvider>
);
