import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import useAuth from '../hooks/useAuth';

const LoginPage = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (credentials) => {
    setLoading(true);
    setError('');

    try {
      await login(credentials.email, credentials.password);
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border border-emerald-100">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img
              src="/diresa.jpg"
              alt="Dirección Regional de Salud Madre de Dios"
              className="w-32 h-32 object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            DIRECCIÓN REGIONAL DE SALUD
          </h1>
          <h2 className="text-3xl font-extrabold text-emerald-600 mb-3">
            MADRE DE DIOS
          </h2>
          <p className="text-gray-600 text-sm">
            Sistema de Acceso al Personal de Salud
          </p>
        </div>
        <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default LoginPage;