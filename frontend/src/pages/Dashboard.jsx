import React, { useState, useEffect } from 'react';

function Dashboard() {
  // Por ahora, usaremos datos de ejemplo. Más adelante los conectaremos a la API.
  const [user, setUser] = useState({ nombre: 'Miguel Alumno' });
  const [materiasInscritas, setMateriasInscritas] = useState([
    { id: 1, nombre: 'Arquitectura de Software', profesor: 'Dr. Alan Turing' },
    { id: 2, nombre: 'Sistemas Inteligentes', profesor: 'Dra. Ada Lovelace' },
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Bienvenido, {user.nombre}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 flex items-center">
          <i className="fas fa-book text-3xl text-green-600 mr-4"></i>
          <div>
            <p className="text-sm text-gray-500">Materias Inscritas</p>
            <p className="text-2xl font-bold text-gray-900">{materiasInscritas.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex items-center">
          <i className="fas fa-calendar-alt text-3xl text-green-600 mr-4"></i>
          <div>
            <p className="text-sm text-gray-500">Próximo Periodo</p>
            <p className="text-xl font-bold text-gray-900">Ene - Abr 2026</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Mis Materias Inscritas</h2>
        </div>
        <div>
          {materiasInscritas.length > 0 ? (
            materiasInscritas.map(materia => (
              <div key={materia.id} className="border-t border-gray-200 p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">{materia.nombre}</p>
                  <p className="text-sm text-gray-500">{materia.profesor}</p>
                </div>
                <span className="text-sm font-medium text-green-600 bg-green-100 py-1 px-3 rounded-full">
                  Inscrito
                </span>
              </div>
            ))
          ) : (
            <p className="p-4 text-gray-500 text-center">Aún no tienes materias inscritas.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;