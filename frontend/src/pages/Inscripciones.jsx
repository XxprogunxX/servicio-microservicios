// frontend/src/pages/Inscripciones.jsx
import React, { useState } from 'react';

// Datos de ejemplo
const mockMaterias = [
  { id: 'mat1', nombre: 'Arquitectura de Software', profesor: 'Dr. Alan Turing', inscritos: 18, cupo: 20 },
  { id: 'mat2', nombre: 'Sistemas Inteligentes', profesor: 'Dra. Ada Lovelace', inscritos: 20, cupo: 20 },
  { id: 'mat3', nombre: 'Programación Web Avanzada', profesor: 'Prof. Tim Berners-Lee', inscritos: 15, cupo: 25 },
];
const mockInscripciones = [
  { materiaId: 'mat1', status: 'PENDIENTE_PAGO' },
];

function Inscripciones() {
  const [materias, setMaterias] = useState(mockMaterias);
  const [inscripciones, setInscripciones] = useState(mockInscripciones);

  const renderBoton = (materia) => {
    const inscripcion = inscripciones.find(i => i.materiaId === materia.id);
    const cupoDisponible = materia.inscritos < materia.cupo;

    if (inscripcion?.status === 'INSCRITO') {
      return <button disabled className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-md cursor-not-allowed">Inscrito</button>;
    }
    if (inscripcion?.status === 'PENDIENTE_PAGO') {
      return <a href="/pagos" className="px-4 py-2 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-md">Pago Pendiente</a>;
    }
    if (!cupoDisponible) {
      return <button disabled className="px-4 py-2 text-sm font-medium text-white bg-gray-400 rounded-md cursor-not-allowed">Sin Cupo</button>;
    }
    return <button className="px-4 py-2 text-sm font-medium text-white bg-green-700 hover:bg-green-800 rounded-md">Inscribir</button>;
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Oferta de Materias</h1>
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase">Materia</th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase">Profesor</th>
              <th className="p-4 text-left text-xs font-medium text-gray-500 uppercase">Cupo</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {materias.map(materia => (
              <tr key={materia.id} className="border-b">
                <td className="p-4 text-gray-800">{materia.nombre}</td>
                <td className="p-4 text-gray-600">{materia.profesor || 'Por Asignar'}</td>
                <td className="p-4 text-gray-600">{`${materia.inscritos} / ${materia.cupo}`}</td>
                <td className="p-4 text-right">{renderBoton(materia)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Inscripciones;