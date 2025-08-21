import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { RegisterCredentials } from '../types';
import './Register.css';

export const Register: React.FC = () => {
  const [credentials, setCredentials] = useState<RegisterCredentials>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Limpar erro ao digitar
  };

  const validateForm = (): boolean => {
    // Validação de campos obrigatórios
    if (!credentials.name.trim() || !credentials.email.trim() || !credentials.password || !credentials.confirmPassword) {
      setError('Por favor, preencha todos os campos');
      return false;
    }

    // Validação de nome (mínimo 2 caracteres)
    if (credentials.name.trim().length < 2) {
      setError('O nome deve ter pelo menos 2 caracteres');
      return false;
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.email)) {
      setError('Por favor, insira um email válido');
      return false;
    }

    // Validação de senha (mínimo 6 caracteres)
    if (credentials.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return false;
    }

    // Validação de confirmação de senha
    if (credentials.password !== credentials.confirmPassword) {
      setError('As senhas não coincidem');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await register(credentials);
      
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Erro no registro');
      }
    } catch (error) {
      setError('Erro inesperado durante o registro');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoData = () => {
    setCredentials({
      name: 'Usuário Demo',
      email: 'demo@example.com',
      password: '123456',
      confirmPassword: '123456'
    });
    setError('');
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <i className="fas fa-user-plus"></i>
          <h1>Criar Conta</h1>
          <p>Preencha os dados para se registrar</p>
        </div>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label htmlFor="name">
              <i className="fas fa-user"></i>
              Nome Completo
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={credentials.name}
              onChange={handleInputChange}
              required
              placeholder="Digite seu nome completo"
              disabled={isLoading}
              minLength={2}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">
              <i className="fas fa-envelope"></i>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              required
              placeholder="Digite seu email"
              disabled={isLoading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">
              <i className="fas fa-lock"></i>
              Senha
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              required
              placeholder="Digite sua senha"
              disabled={isLoading}
              minLength={6}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">
              <i className="fas fa-lock"></i>
              Confirmar Senha
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={credentials.confirmPassword}
              onChange={handleInputChange}
              required
              placeholder="Confirme sua senha"
              disabled={isLoading}
              minLength={6}
            />
          </div>
          
          <button 
            type="submit" 
            className="btn-register"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner-small"></div>
                Criando conta...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus"></i>
                Criar Conta
              </>
            )}
          </button>
          
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
        </form>
        
        <div className="register-footer">
          <p>Já tem uma conta? <Link to="/login" className="login-link">Faça login</Link></p>
          
          <div className="demo-section">
            <button onClick={fillDemoData} className="demo-btn">
              <i className="fas fa-magic"></i>
              Preencher Dados Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
