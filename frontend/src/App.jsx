// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/useAuthHooks';

// Importa los nuevos componentes de página
import AppLayout from './components/AppLayout';
import Dashboard from './pages/Dashboard';
import Login from './components/Login';
import Perfil from './pages/Perfil';
import Inscripciones from './pages/Inscripciones';
import Pagos from './pages/Pagos';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {!isAuthenticated ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="perfil" element={<Perfil />} /> {/* <-- Ruta nueva */}
            <Route path="inscripciones" element={<Inscripciones />} /> {/* <-- Ruta nueva */}
            <Route path="pagos" element={<Pagos />} /> {/* <-- Ruta nueva */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;