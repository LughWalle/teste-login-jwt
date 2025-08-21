import axios from 'axios';
import bcrypt from 'bcryptjs';
import { User, LoginCredentials, RegisterCredentials, AuthResponse, DashboardResponse, DashboardData, RecentActivity } from '../types';

const API_BASE_URL = 'http://localhost:3001';

class AuthService {
  private tokenKey = 'auth_token';
  private userKey = 'auth_user';

  constructor() {
    // Configurar axios com interceptor para adicionar token
    axios.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para tratar erros de autenticação
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.logout();
          window.location.reload();
        }
        return Promise.reject(error);
      }
    );
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // Buscar usuários do json-server
      const response = await axios.get(`${API_BASE_URL}/users`);
      const users: User[] = response.data;
      
      // Verificar credenciais
      const user = users.find(u => u.email === credentials.email);
      
      if (!user) {
        return {
          success: false,
          error: 'Credenciais inválidas'
        };
      }

      // Verificar senha com bcrypt
      const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
      
      if (!isPasswordValid) {
        return {
          success: false,
          error: 'Credenciais inválidas'
        };
      }

      // Simular geração de JWT (em produção, isso seria feito no backend)
      const token = this.generateSimpleJWT(user);
      
      // Salvar token e dados do usuário
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem(this.userKey, JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }));

      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      };

    } catch (error) {
      return {
        success: false,
        error: 'Erro ao conectar com o servidor'
      };
    }
  }

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    try {
      // Buscar usuários existentes para verificar se o email já está em uso
      const response = await axios.get(`${API_BASE_URL}/users`);
      const users: User[] = response.data;
      
      // Verificar se o email já está em uso
      const existingUser = users.find(u => u.email === credentials.email);
      if (existingUser) {
        return {
          success: false,
          error: 'Este email já está em uso'
        };
      }

      // Hash da senha com bcrypt
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(credentials.password, saltRounds);

      // Criar novo usuário
      const newUser: User = {
        id: Date.now(), // ID único baseado no timestamp
        name: credentials.name,
        email: credentials.email,
        password: hashedPassword, // Senha hasheada
        role: 'user' // Role padrão para novos usuários
      };

      // Salvar usuário no db.json usando json-server
      try {
        await axios.post(`${API_BASE_URL}/users`, newUser);
      } catch (saveError) {
        console.error('Erro ao salvar usuário:', saveError);
        return {
          success: false,
          error: 'Erro ao criar conta. Tente novamente.'
        };
      }

      // Gerar JWT e fazer login automático
      const token = this.generateSimpleJWT(newUser);
      
      // Salvar token e dados do usuário
      localStorage.setItem(this.tokenKey, token);
      localStorage.setItem(this.userKey, JSON.stringify({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }));

      return {
        success: true,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        },
        token
      };

    } catch (error) {
      return {
        success: false,
        error: 'Erro ao conectar com o servidor'
      };
    }
  }

  private generateSimpleJWT(user: User): string {
    const header = {
      alg: 'HS256',
      typ: 'JWT'
    };

    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 horas
    };

    // Em produção, usar uma biblioteca JWT adequada e chave secreta
    const encodedHeader = btoa(JSON.stringify(header));
    const encodedPayload = btoa(JSON.stringify(payload));
    const signature = btoa(`signature_${user.id}_${Date.now()}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  decodeJWT(token: string): any {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }

      const payload = JSON.parse(atob(parts[1]));
      
      // Verificar se o token não expirou
      if (payload.exp < Math.floor(Date.now() / 1000)) {
        return null;
      }

      return payload;
    } catch (error) {
      return null;
    }
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) {
      return false;
    }

    const payload = this.decodeJWT(token);
    return payload !== null;
  }

  getCurrentUser(): Omit<User, 'password'> | null {
    if (!this.isAuthenticated()) {
      return null;
    }

    const userString = localStorage.getItem(this.userKey);
    return userString ? JSON.parse(userString) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  async getDashboardData(): Promise<DashboardResponse> {
    try {
      const [statsResponse, activitiesResponse] = await Promise.all([
        axios.get(`${API_BASE_URL}/dashboard_data`),
        axios.get(`${API_BASE_URL}/recent_activities`)
      ]);

      const stats: DashboardData[] = statsResponse.data;
      const activities: RecentActivity[] = activitiesResponse.data;

      return {
        success: true,
        data: {
          stats,
          activities
        }
      };
    } catch (error) {
      return {
        success: false,
        error: 'Erro ao carregar dados do dashboard'
      };
    }
  }
}

export const authService = new AuthService();
