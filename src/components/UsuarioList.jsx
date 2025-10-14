import React, { useEffect, useState } from 'react';
import { getUsuarios, deleteUsuario } from '../services/usuarioService';

const UsuarioList = () => {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    const response = await getUsuarios();
    setUsuarios(response.data);
  };

  const eliminar = async (id) => {
    await deleteUsuario(id);
    cargarUsuarios();
  };

  return (
    <div className="container mt-4">
      <h2>Usuarios</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Activo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{u.nombre}</td>
              <td>{u.correo}</td>
              <td>{u.activo ? 'Sí' : 'No'}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(u.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsuarioList;
