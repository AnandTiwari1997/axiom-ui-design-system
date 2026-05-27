import React from "react";
import { ThemeProvider } from "@axiom-ui/react";
import DesignSystemShowcase from "./DesignSystemShowcase";

function App() {
  return (
    <ThemeProvider>
      <DesignSystemShowcase />
    </ThemeProvider>
  );
}

export default App;
