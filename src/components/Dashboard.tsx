import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/authService';
import { DashboardData, RecentActivity } from '../types';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<DashboardData[]>([]);
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      setError('');

      const response = await authService.getDashboardData();
      
      if (response.success && response.data) {
        setStats(response.data.stats);
        setActivities(response.data.activities);
      } else {
        setError(response.error || 'Erro ao carregar dados');
      }
    } catch (error) {
      setError('Erro inesperado ao carregar dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'order':
        return '📦';
      case 'payment':
        return '💳';
      case 'user':
        return '👤';
      default:
        return '📋';
    }
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Carregando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-brand">
          <i className="fas fa-tachometer-alt"></i>
          Dashboard
        </div>
        <div className="nav-user">
          <span className="user-name">{user?.name}</span>
          <button onClick={handleLogout} className="btn-logout">
            <i className="fas fa-sign-out-alt"></i>
            Sair
          </button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Bem-vindo ao Dashboard</h1>
          <p>Painel de controle e estatísticas</p>
        </div>

        {error && (
          <div className="error-banner">
            <i className="fas fa-exclamation-triangle"></i>
            {error}
            <button onClick={loadDashboardData} className="retry-btn">
              Tentar Novamente
            </button>
          </div>
        )}

        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card">
              <div className="stat-card-header">
                <div className="stat-card-title">{stat.title}</div>
                <div 
                  className="stat-card-icon" 
                  style={{ backgroundColor: stat.color }}
                >
                  {stat.icon}
                </div>
              </div>
              <div className="stat-card-value">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="content-section">
          <div className="recent-activities">
            <h2>
              <i className="fas fa-clock"></i>
              Atividades Recentes
            </h2>
            <div className="activities-list">
              {activities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="activity-content">
                    <div className="activity-action">{activity.action}</div>
                    <div className="activity-user">por {activity.user}</div>
                    <div className="activity-time">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
