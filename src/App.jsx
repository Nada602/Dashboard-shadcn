import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import reactLogo from "./assets/react.svg";
import Layout from "./components/shared/Layout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects"


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index={true} path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects/>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
