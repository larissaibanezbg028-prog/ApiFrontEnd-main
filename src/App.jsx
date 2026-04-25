import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import PacienteList from "./pages/PacienteList";
import PacienteCreate from "./pages/PacienteCreate";
import PacienteEdit from "./pages/PacienteEdit";

import MedicoList from "./pages/MedicoList";
import MedicoCreate from "./pages/MedicoCreate";
import MedicoEdit from "./pages/MedicoEdit";

import ConsultaList from "./pages/ConsultaList";
import ConsultaCreate from "./pages/ConsultaCreate";
import ConsultaEdit from "./pages/ConsultaEdit";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/pacientes">Pacientes</Link>
        <Link to="/pacientes/create">Criar Paciente</Link>

        <Link to="/medicos">Médicos</Link>
        <Link to="/medicos/create">Criar Médico</Link>

        <Link to="/consultas">Consultas</Link>
        <Link to="/consultas/create">Criar Consulta</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/pacientes" />} />

        {/* PACIENTES */}
        <Route path="/pacientes" element={<PacienteList />} />
        <Route path="/pacientes/create" element={<PacienteCreate />} />
        <Route path="/pacientes/edit/:id" element={<PacienteEdit />} />

        {/* MÉDICOS */}
        <Route path="/medicos" element={<MedicoList />} />
        <Route path="/medicos/create" element={<MedicoCreate />} />
        <Route path="/medicos/edit/:id" element={<MedicoEdit />} />

        {/* CONSULTAS */}
        <Route path="/consultas" element={<ConsultaList />} />
        <Route path="/consultas/create" element={<ConsultaCreate />} />
        <Route path="/consultas/edit/:id" element={<ConsultaEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;