import React from "react";
import AppNavigation from "./navigation/AppNavigation";
import { AppProvider } from "./context/AppContext";

export default function App() {
  return (
    <AppProvider>
      <AppNavigation />
    </AppProvider>
  );
}