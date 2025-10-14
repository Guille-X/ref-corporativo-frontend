import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getDocumentoReferencial, createDocumentoReferencial, updateDocumentoReferencial } from '../services/documentoService';

const DocumentoForm = () => {
  const [doc, setDoc] = useState({ titulo: '', url: '', fechaValuacion: '', esValuado: false });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getDocumentoReferencial(id).then(res => setDoc(res.data));
    }
  }, [id]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setDoc(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (id) {
      await updateDocumentoReferencial(id, doc);
    } else {
      await createDocumentoReferencial(doc);
    }
    navigate('/documentos');
  };

  return (
    <div>
      <h2>{id ? 'Editar Documento' : 'Nuevo Documento'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Título</label>
          <input type="text" name="titulo" className="form-control" value={doc.titulo} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>URL</label>
          <input type="text" name="url" className="form-control" value={doc.url} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label>Fecha de Valuación</label>
          <input type="date" name="fechaValuacion" className="form-control" value={doc.fechaValuacion} onChange={handleChange} required />
        </div>
        <div className="form-check mb-3">
          <input type="checkbox" name="esValuado" className="form-check-input" checked={doc.esValuado} onChange={handleChange} />
          <label className="form-check-label">¿Está valuado?</label>
        </div>
        <button type="submit" className="btn btn-primary">Guardar</button>
      </form>
    </div>
  );
};

export default DocumentoForm;
