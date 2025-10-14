import React, { useEffect, useState } from 'react';
import { getDocumentosReferenciales, deleteDocumentoReferencial } from '../services/documentoService';

const DocumentoList = () => {
  const [documentos, setDocumentos] = useState([]);

  useEffect(() => {
    cargarDocumentos();
  }, []);

  const cargarDocumentos = async () => {
    const res = await getDocumentosReferenciales();
    setDocumentos(res.data);
  };

  const eliminar = async (id) => {
    await deleteDocumentoReferencial(id);
    cargarDocumentos();
  };

  return (
    <div>
      <h2>Documentos Referenciales</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Título</th>
            <th>URL</th>
            <th>Fecha</th>
            <th>Valuado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {documentos.map(doc => (
            <tr key={doc.id}>
              <td>{doc.titulo}</td>
              <td>{doc.url}</td>
              <td>{new Date(doc.fechaValuacion).toLocaleDateString()}</td>
              <td>{doc.esValuado ? 'Sí' : 'No'}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={() => eliminar(doc.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentoList;
