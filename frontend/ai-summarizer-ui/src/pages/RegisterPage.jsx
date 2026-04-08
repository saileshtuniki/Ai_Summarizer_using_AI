import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth';

const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      await register(email, password);
      // Automatically log in after registration
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-32">
      <div className="w-full flex flex-col items-center gap-8">
        <AuthForm 
          type="register" 
          onSubmit={handleRegister} 
          isLoading={isLoading} 
          error={error} 
        />
        <p className="text-slate-400">
          Already have an account? {' '}
          <Link to="/login" className="text-purple-400 font-bold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
