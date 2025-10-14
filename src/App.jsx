import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UsuarioList from './components/UsuarioList';
import UsuarioForm from './components/UsuarioForm';
import DocumentoList from './components/DocumentoList';
import DocumentoForm from './components/DocumentoForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
          <Link className="navbar-brand" to="/">RefCorporativo</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/usuarios">Usuarios</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/usuarios/nuevo">Nuevo Usuario</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/documentos">Documentos</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/documentos/nuevo">Nuevo Documento</Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<UsuarioList />} />
          <Route path="/usuarios" element={<UsuarioList />} />
          <Route path="/usuarios/nuevo" element={<UsuarioForm />} />
          <Route path="/usuarios/editar/:id" element={<UsuarioForm />} />
          <Route path="/documentos" element={<DocumentoList />} />
          <Route path="/documentos/nuevo" element={<DocumentoForm />} />
          <Route path="/documentos/editar/:id" element={<DocumentoForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
