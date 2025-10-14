import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getUsuario, createUsuario, updateUsuario } from '../services/usuarioService';

const UsuarioForm = () => {
  const [usuario, setUsuario] = useState({ nombre: '', correo: '', activo: true });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getUsuario(id).then(res => setUsuario(res.data));
    }
  }, [id]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setUsuario(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (id) {
      await updateUsuario(id, usuario);
    } else {
      await createUsuario(usuario);
    }
    navigate('/usuarios');
  };

  return (
    <div>
      <h2>{id ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nombre</label>
          <input type="text" name="nombre" className="form-control" value={usuario.nombre} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Correo</label>
          <input type="email" name="correo" className="form-control" value={usuario.correo} onChange={handleChange} required />
        </div>
        <div className="form-check mb-3">
          <input type="checkbox" name="activo" className="form-check-input" checked={usuario.activo} onChange={handleChange} />
          <label className="form-check-label">Activo</label>
        </div>
        <button type="submit" className="btn btn-primary">Guardar</button>
      </form>
    </div>
  );
};

export default UsuarioForm;
