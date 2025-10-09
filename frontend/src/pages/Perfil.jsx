// frontend/src/pages/Perfil.jsx
import React from 'react';
import { useAuth } from '../context/useAuthHooks';

function Perfil() {
  const { user } = useAuth(); // Obtenemos el usuario del contexto

  if (!user) {
    return <p>Cargando perfil...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Mi Perfil</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div><p className="text-sm text-gray-500">Nombre Completo</p><p className="font-semibold text-gray-900">{user.nombre}</p></div>
          <div><p className="text-sm text-gray-500">Matrícula</p><p className="font-semibold text-gray-900">{user.matricula}</p></div>
          <div><p className="text-sm text-gray-500">Correo Electrónico</p><p className="font-semibold text-gray-900">{user.email}</p></div>
          <div><p className="text-sm text-gray-500">Carrera</p><p className="font-semibold text-gray-900">{user.carrera}</p></div>
          <div><p className="text-sm text-gray-500">Cuatrimestre</p><p className="font-semibold text-gray-900">{user.cuatrimestre}</p></div>
          <div><p className="text-sm text-gray-500">Grupo</p><p className="font-semibold text-gray-900">{user.grupo}</p></div>
        </div>
      </div>
    </div>
  );
}

export default Perfil;