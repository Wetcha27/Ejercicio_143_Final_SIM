import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { DataForm } from "./pages/DataForm";
import { TablaValores } from "./pages/TablaValores";

function App() {
  const [respuestas, setRespuestas] = useState();
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <DataForm respuestas={respuestas} setRespuestas={setRespuestas} />
            }
          />
          <Route
            path="/tabla"
            element={
              <TablaValores
                tabla={respuestas?.ejemplos || []}
                comisionPromedio={respuestas?.comisionPromedio || 0}
              />
            }
          />
          <Route path="/*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
