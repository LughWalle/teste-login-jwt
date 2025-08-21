// Gerenciamento do Dashboard
class Dashboard {
    constructor() {
        this.statsGrid = document.getElementById('statsGrid');
        this.activitiesList = document.getElementById('activitiesList');
        this.userName = document.getElementById('userName');
        this.logoutBtn = document.getElementById('logoutBtn');
        
        this.init();
    }

    init() {
        // Configurar evento de logout
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        // Carregar dados se estiver na página do dashboard
        if (document.getElementById('dashboardPage').classList.contains('active')) {
            this.loadDashboard();
        }
    }

    async loadDashboard() {
        try {
            this.showLoading(true);

            // Verificar autenticação
            if (!authService.isAuthenticated()) {
                this.redirectToLogin();
                return;
            }

            // Obter dados do usuário
            const user = authService.getCurrentUser();
            if (user && this.userName) {
                this.userName.textContent = user.name;
            }

            // Carregar dados do dashboard
            const response = await authService.getDashboardData();
            
            if (response.success) {
                this.renderStats(response.data.stats);
                this.renderActivities(response.data.activities);
            } else {
                this.showError('Erro ao carregar dados do dashboard: ' + response.error);
            }

        } catch (error) {
            console.error('Erro ao carregar dashboard:', error);
            this.showError('Erro ao carregar dashboard');
        } finally {
            this.showLoading(false);
        }
    }

    renderStats(stats) {
        if (!this.statsGrid) return;

        this.statsGrid.innerHTML = '';

        stats.forEach(stat => {
            const statCard = document.createElement('div');
            statCard.className = 'stat-card';
            
            statCard.innerHTML = `
                <div class="stat-card-header">
                    <div class="stat-card-title">${stat.title}</div>
                    <div class="stat-card-icon" style="background: ${stat.color}">
                        ${stat.icon}
                    </div>
                </div>
                <div class="stat-card-value">${stat.value}</div>
            `;

            this.statsGrid.appendChild(statCard);
        });
    }

    renderActivities(activities) {
        if (!this.activitiesList) return;

        this.activitiesList.innerHTML = '';

        activities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            
            // Definir ícone baseado no tipo
            let icon = '📋';
            switch (activity.type) {
                case 'order':
                    icon = '📦';
                    break;
                case 'payment':
                    icon = '💳';
                    break;
                case 'user':
                    icon = '👤';
                    break;
            }

            activityItem.innerHTML = `
                <div class="activity-icon">
                    ${icon}
                </div>
                <div class="activity-content">
                    <div class="activity-action">${activity.action}</div>
                    <div class="activity-user">por ${activity.user}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            `;

            this.activitiesList.appendChild(activityItem);
        });
    }

    logout() {
        authService.logout();
        this.redirectToLogin();
        this.showMessage('Logout realizado com sucesso!', 'success');
    }

    redirectToLogin() {
        document.getElementById('dashboardPage').classList.remove('active');
        document.getElementById('loginPage').classList.add('active');
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = show ? 'flex' : 'none';
        }
    }

    showError(message) {
        this.showMessage(message, 'error');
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
        `;
        notification.textContent = message;

        // Adicionar animação CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        if (!document.querySelector('style[data-notification]')) {
            style.setAttribute('data-notification', 'true');
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Remover após 5 segundos
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
}

// Inicializar dashboard quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});
