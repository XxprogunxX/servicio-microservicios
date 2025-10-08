// frontend/src/pages/Pagos.jsx
import React, { useState, useEffect } from 'react';

// Datos de ejemplo (los mismos que en Inscripciones)
const mockMaterias = [
  { id: 'mat1', nombre: 'Arquitectura de Software', profesor: 'Dr. Alan Turing', inscritos: 18, cupo: 20 },
];
const mockInscripciones = [
  { materiaId: 'mat1', status: 'PENDIENTE_PAGO' },
];

function Pagos() {
  const [pagosPendientes, setPagosPendientes] = useState([]);

  useEffect(() => {
    // Filtramos las inscripciones para encontrar las pendientes
    const pendientes = mockInscripciones
      .filter(i => i.status === 'PENDIENTE_PAGO')
      .map(inscripcion => {
        const materia = mockMaterias.find(m => m.id === inscripcion.materiaId);
        return { ...inscripcion, materia };
      });
    setPagosPendientes(pendientes);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mis Pagos</h1>
      {pagosPendientes.length > 0 ? (
        pagosPendientes.map(pago => (
          <div key={pago.materiaId} className="bg-white rounded-lg shadow p-6 flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg text-gray-800">Inscripción a: {pago.materia.nombre}</h3>
              <p className="text-sm text-gray-500">Concepto: Colegiatura e Inscripción Cuatrimestral</p>
              <p className="text-2xl font-bold text-green-700 mt-2">$5,500.00 MXN</p>
            </div>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition duration-300">
              Proceder al Pago
            </button>
          </div>
        ))
      ) : (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500">No tienes pagos pendientes.</p>
        </div>
      )}
    </div>
  );
}

export default Pagos;