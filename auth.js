// Serviço de Autenticação com JWT
class AuthService {
    constructor() {
        this.baseUrl = 'http://localhost:3001';
        this.tokenKey = 'auth_token';
        this.userKey = 'auth_user';
    }

    // Simula autenticação JWT (em um projeto real, isso seria feito no backend)
    async login(email, password) {
        try {
            // Buscar usuários do json-server
            const response = await fetch(`${this.baseUrl}/users`);
            const users = await response.json();
            
            // Verificar credenciais
            const user = users.find(u => u.email === email && u.password === password);
            
            if (!user) {
                throw new Error('Credenciais inválidas');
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
                error: error.message
            };
        }
    }

    // Simula geração de JWT simples (APENAS PARA DEMONSTRAÇÃO)
    generateSimpleJWT(user) {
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

    // Decodifica JWT simples (APENAS PARA DEMONSTRAÇÃO)
    decodeJWT(token) {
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

    // Verificar se o usuário está autenticado
    isAuthenticated() {
        const token = localStorage.getItem(this.tokenKey);
        if (!token) {
            return false;
        }

        const payload = this.decodeJWT(token);
        return payload !== null;
    }

    // Obter dados do usuário atual
    getCurrentUser() {
        if (!this.isAuthenticated()) {
            return null;
        }

        const userString = localStorage.getItem(this.userKey);
        return userString ? JSON.parse(userString) : null;
    }

    // Obter token atual
    getToken() {
        return localStorage.getItem(this.tokenKey);
    }

    // Fazer logout
    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
    }

    // Fazer requisições autenticadas
    async authenticatedRequest(url, options = {}) {
        const token = this.getToken();
        
        if (!token) {
            throw new Error('Token não encontrado');
        }

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            ...options.headers
        };

        const response = await fetch(url, {
            ...options,
            headers
        });

        if (response.status === 401) {
            // Token inválido, fazer logout
            this.logout();
            window.location.reload();
            throw new Error('Token inválido');
        }

        return response;
    }

    // Buscar dados do dashboard
    async getDashboardData() {
        try {
            const [statsResponse, activitiesResponse] = await Promise.all([
                fetch(`${this.baseUrl}/dashboard_data`),
                fetch(`${this.baseUrl}/recent_activities`)
            ]);

            const stats = await statsResponse.json();
            const activities = await activitiesResponse.json();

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
                error: error.message
            };
        }
    }
}

// Instância global do serviço de autenticação
const authService = new AuthService();
