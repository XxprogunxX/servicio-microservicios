import React, { useState } from 'react';
import * as api from '../api';
import { useAuth } from '../context/useAuthHooks';

function Login() {
  const { login } = useAuth();
  const [matricula, setMatricula] = useState('12345');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const userData = await api.login(matricula, password);
      login(userData);
    } catch (error) {
      alert(error);
      setIsLoading(false);
    }
    // No ponemos setIsLoading(false) aquí porque el componente se desmontará
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <i className="fas fa-university mx-auto h-12 w-auto text-5xl text-green-700"></i>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sistema de Gestión Escolar
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input name="matricula" type="text" required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                placeholder="Matrícula"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)} />
            </div>
            <div>
              <input name="password" type="password" required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <div>
            <button type="submit" disabled={isLoading} className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              {isLoading ? (<div className="loader"></div>) : 'Ingresar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;