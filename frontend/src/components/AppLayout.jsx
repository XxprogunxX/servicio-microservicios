import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

function AppLayout() {
  // Estilos para los links de navegación, NavLink los aplica automáticamente
  const navLinkStyles = ({ isActive }) =>
    isActive
      ? 'flex items-center px-4 py-2 text-gray-100 bg-green-700 rounded-md'
      : 'flex items-center px-4 py-2 mt-2 text-gray-400 hover:bg-gray-700 hover:text-gray-100 rounded-md';

  return (
    <div className="flex h-screen bg-gray-200 font-sans">
      {/* --- Barra Lateral --- */}
      <div className="hidden md:flex flex-col w-64 bg-gray-800">
        <div className="flex items-center justify-center h-16 bg-gray-900">
          <i className="fas fa-university text-white text-2xl mr-2"></i>
          <span className="text-white font-bold uppercase">UTT</span>
        </div>
        <nav className="flex-1 px-2 py-4 bg-gray-800">
          <NavLink to="/dashboard" className={navLinkStyles}>
            <i className="fas fa-tachometer-alt mr-2"></i> Dashboard
          </NavLink>
          <NavLink to="/perfil" className={navLinkStyles}>
            <i className="fas fa-user mr-2"></i> Mi Perfil
          </NavLink>
          <NavLink to="/inscripciones" className={navLinkStyles}>
            <i className="fas fa-edit mr-2"></i> Inscripciones
          </NavLink>
          <NavLink to="/pagos" className={navLinkStyles}>
            <i className="fas fa-dollar-sign mr-2"></i> Pagos
          </NavLink>
        </nav>
      </div>

      {/* --- Contenido Principal --- */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {/* Outlet es un marcador de posición donde React Router
            renderizará el componente de la página actual (ej. Dashboard) */}
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;