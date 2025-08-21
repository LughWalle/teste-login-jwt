// Aplicação Principal - Gerenciamento de Login e Navegação
class App {
    constructor() {
        this.loginForm = document.getElementById('loginForm');
        this.loginPage = document.getElementById('loginPage');
        this.dashboardPage = document.getElementById('dashboardPage');
        this.loginError = document.getElementById('loginError');
        
        this.init();
    }

    init() {
        // Configurar eventos
        this.setupEventListeners();
        
        // Verificar se já está logado
        this.checkAuthentication();
    }

    setupEventListeners() {
        // Evento de submit do formulário de login
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Autocompletar campos de teste (para demonstração)
        this.setupDemoCredentials();
    }

    setupDemoCredentials() {
        // Adicionar eventos para autocompletar credenciais de teste
        const demoCredentials = document.querySelectorAll('.demo-credentials p');
        
        demoCredentials.forEach(credentialElement => {
            credentialElement.style.cursor = 'pointer';
            credentialElement.addEventListener('click', () => {
                const emailInput = document.getElementById('email');
                const passwordInput = document.getElementById('password');
                
                if (!emailInput || !passwordInput) return;
                
                const text = credentialElement.textContent;
                
                if (text.includes('admin@example.com')) {
                    emailInput.value = 'admin@example.com';
                    passwordInput.value = '123456';
                } else if (text.includes('user@example.com')) {
                    emailInput.value = 'user@example.com';
                    passwordInput.value = '123456';
                }
                
                // Adicionar feedback visual
                credentialElement.style.background = 'rgba(102, 126, 234, 0.2)';
                setTimeout(() => {
                    credentialElement.style.background = '';
                }, 200);
                
                // Focar no campo de senha após preenchimento
                passwordInput.focus();
            });
        });
    }

    async handleLogin() {
        try {
            this.showLoading(true);
            this.hideError();

            // Obter dados do formulário diretamente dos elementos
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            
            const email = emailInput ? emailInput.value.trim() : '';
            const password = passwordInput ? passwordInput.value.trim() : '';
            
            // Debug: verificar valores
            console.log('Email:', email, 'Password:', password);

            // Validar campos
            if (!email || !password) {
                throw new Error('Por favor, preencha todos os campos');
            }
            
            // Validação adicional de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                throw new Error('Por favor, insira um email válido');
            }

            // Tentar fazer login
            const result = await authService.login(email, password);

            if (result.success) {
                // Login bem-sucedido
                this.showMessage('Login realizado com sucesso!', 'success');
                this.clearForm();
                this.redirectToDashboard();
            } else {
                // Erro no login
                throw new Error(result.error);
            }

        } catch (error) {
            console.error('Erro no login:', error);
            this.showError(error.message);
        } finally {
            this.showLoading(false);
        }
    }

    checkAuthentication() {
        // Verificar se o usuário já está autenticado
        if (authService.isAuthenticated()) {
            this.redirectToDashboard();
        } else {
            this.redirectToLogin();
        }
    }

    redirectToDashboard() {
        this.loginPage.classList.remove('active');
        this.dashboardPage.classList.add('active');
        
        // Carregar dados do dashboard
        if (window.dashboard) {
            window.dashboard.loadDashboard();
        }
    }

    redirectToLogin() {
        this.dashboardPage.classList.remove('active');
        this.loginPage.classList.add('active');
        
        // Limpar formulário
        this.clearForm();
    }

    showError(message) {
        if (this.loginError) {
            this.loginError.textContent = message;
            this.loginError.style.display = 'block';
            
            // Animação de entrada
            this.loginError.style.opacity = '0';
            this.loginError.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                this.loginError.style.transition = 'all 0.3s ease';
                this.loginError.style.opacity = '1';
                this.loginError.style.transform = 'translateY(0)';
            }, 10);
        }
    }

    hideError() {
        if (this.loginError) {
            this.loginError.style.display = 'none';
        }
    }
    
    clearForm() {
        if (this.loginForm) {
            this.loginForm.reset();
        }
        this.hideError();
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = show ? 'flex' : 'none';
        }

        // Desabilitar/habilitar formulário durante loading
        const formElements = this.loginForm?.querySelectorAll('input, button');
        formElements?.forEach(element => {
            element.disabled = show;
        });
    }

    showMessage(message, type = 'info') {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 400px;
            animation: slideIn 0.3s ease;
            font-weight: 500;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remover após 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    
    // Adicionar verificação de conectividade com o json-server
    checkServerConnection();
});

// Verificar conexão com o servidor
async function checkServerConnection() {
    try {
        const response = await fetch('http://localhost:3001/users', { 
            method: 'HEAD',
            timeout: 5000 
        });
        
        if (!response.ok) {
            throw new Error('Servidor não disponível');
        }
    } catch (error) {
        console.warn('Aviso: json-server pode não estar rodando');
        
        // Mostrar aviso discreto para o usuário
        setTimeout(() => {
            const warning = document.createElement('div');
            warning.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: #f39c12;
                color: white;
                padding: 10px 15px;
                border-radius: 5px;
                font-size: 0.9rem;
                z-index: 9999;
                max-width: 300px;
                box-shadow: 0 3px 10px rgba(0,0,0,0.2);
            `;
            warning.innerHTML = `
                <strong>⚠️ Aviso:</strong><br>
                Execute <code>npm start</code> para iniciar o servidor
            `;
            
            document.body.appendChild(warning);
            
            // Remover após 10 segundos
            setTimeout(() => {
                if (warning.parentNode) {
                    warning.parentNode.removeChild(warning);
                }
            }, 10000);
        }, 2000);
    }
}

// Interceptar erros globais
window.addEventListener('error', (event) => {
    console.error('Erro global:', event.error);
});

// Interceptar erros de Promise rejeitadas
window.addEventListener('unhandledrejection', (event) => {
    console.error('Promise rejeitada:', event.reason);
});
