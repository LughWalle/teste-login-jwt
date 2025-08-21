# Sistema de Login e Dashboard com JWT - React

Um sistema completo de autenticação frontend usando **React**, **TypeScript**, **JWT** (JSON Web Tokens) e **json-server** para simular uma API backend.

## 🚀 Características

- ✅ **React 18** com TypeScript
- ✅ Sistema de login com validação
- ✅ Dashboard protegido por autenticação JWT
- ✅ Interface moderna e responsiva
- ✅ Proteção de rotas com React Router
- ✅ Gerenciamento de estado com Context API
- ✅ Notificações visuais
- ✅ Design mobile-first
- ✅ Axios para requisições HTTP
- ✅ Interceptors para autenticação automática

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca de interface
- **TypeScript** - Tipagem estática
- **React Router DOM** - Roteamento da aplicação
- **Context API** - Gerenciamento de estado
- **Axios** - Cliente HTTP
- **JWT Decode** - Decodificação de tokens
- **CSS3** - Estilos modernos com gradientes e animações
- **Font Awesome** - Ícones
- **JSON Server** - Simulação de API backend

## 📦 Instalação

1. Clone o repositório ou navegue até a pasta do projeto
2. Instale as dependências:
```bash
npm install
```

## 🎯 Como Executar

### Opção 1: Executar tudo com um comando
```bash
npm run full
```
Este comando iniciará:
- json-server na porta 3001
- React dev server na porta 3000

### Opção 2: Executar separadamente
```bash
# Terminal 1 - Iniciar o json-server (API)
npm run server

# Terminal 2 - Iniciar o React dev server
npm start
```

### Opção 3: Executar apenas o React
```bash
npm start
```

## 🌐 Acessando a Aplicação

Após executar os comandos acima:
- **Frontend React**: http://localhost:3000
- **API (json-server)**: http://localhost:3001

## 👤 Credenciais de Teste

### Administrador
- **Email**: admin@example.com
- **Senha**: 123456

### Usuário Comum
- **Email**: user@example.com
- **Senha**: 123456

> 💡 **Dica**: Clique nas credenciais na tela de login para preenchimento automático!

## 📱 Funcionalidades

### Página de Login
- Formulário de autenticação com validação
- Validação de campos em tempo real
- Feedback visual de erros
- Preenchimento rápido com credenciais de teste
- Design responsivo
- Estados de loading

### Dashboard
- Cards informativos com estatísticas
- Lista de atividades recentes
- Informações do usuário logado
- Botão de logout
- Design moderno com animações
- Tratamento de erros com retry

### Sistema de Autenticação
- Geração de JWT simulado
- Verificação de token válido
- Hash de senhas com bcryptjs
- Persistência de usuários no db.json
- Validação de credenciais segura
- Proteção automática de rotas
- Persistência de sessão no localStorage
- Logout automático em caso de token inválido
- Interceptors Axios para autenticação automática

## 🏗️ Estrutura do Projeto

```
📁 src/
├── 📁 components/          # Componentes React
│   ├── 📄 Login.tsx        # Componente de login
│   ├── 📄 Login.css        # Estilos do login
│   ├── 📄 Dashboard.tsx    # Componente do dashboard
│   ├── 📄 Dashboard.css    # Estilos do dashboard
│   └── 📄 ProtectedRoute.tsx # Rota protegida
├── 📁 contexts/            # Contextos React
│   └── 📄 AuthContext.tsx  # Contexto de autenticação
├── 📁 services/            # Serviços
│   └── 📄 authService.ts   # Serviço de autenticação
├── 📁 types/               # Tipos TypeScript
│   └── 📄 index.ts         # Definições de tipos
├── 📄 App.tsx              # Componente principal
├── 📄 App.css              # Estilos globais
└── 📄 index.tsx            # Ponto de entrada
```

## 🔧 API Endpoints (json-server)

- `GET /users` - Lista de usuários
- `GET /dashboard_data` - Dados das estatísticas
- `GET /recent_activities` - Atividades recentes

## 🛡️ Segurança

> ⚠️ **IMPORTANTE**: Este projeto é apenas para fins educacionais e demonstração. Em um ambiente de produção:

- Use uma biblioteca JWT adequada no backend
- Implemente validação de token no servidor
- Use HTTPS
- Adicione rate limiting
- Implemente refresh tokens
- Use variáveis de ambiente para secrets
- Adicione validação de entrada mais robusta
- Implemente CSRF protection

## 🎨 Personalização

### Cores do Tema
As cores principais podem ser alteradas nos arquivos CSS:
- **Primária**: #667eea (azul)
- **Secundária**: #764ba2 (roxo)
- **Sucesso**: #27ae60 (verde)
- **Erro**: #e74c3c (vermelho)

### Dados do Dashboard
Edite o arquivo `db.json` para personalizar:
- Estatísticas exibidas
- Atividades recentes
- Usuários do sistema

## 🚀 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento React
- `npm run build` - Cria build de produção
- `npm test` - Executa testes
- `npm run server` - Inicia apenas o json-server
- `npm run dev` - Inicia json-server e React simultaneamente
- `npm run full` - Inicia tudo (json-server + React)

## 🐛 Solução de Problemas

### Erro de CORS
O projeto já está configurado com proxy para o json-server. Se encontrar problemas, verifique se o json-server está rodando na porta 3001.

### Página não carrega
Verifique se o React dev server está rodando na porta 3000 e se não há conflitos de porta.

### Login não funciona
Confirme que o json-server está acessível em http://localhost:3001/users

### Erro de TypeScript
Execute `npm install` para garantir que todas as dependências estejam instaladas.

## 📈 Próximos Passos

Para expandir este projeto, considere:
- [ ] Implementar backend real com Node.js/Express
- [ ] Adicionar registro de novos usuários
- [ ] Implementar recuperação de senha
- [ ] Adicionar mais páginas protegidas
- [ ] Implementar roles e permissões
- [ ] Adicionar testes automatizados com Jest
- [ ] Implementar PWA
- [ ] Adicionar dark mode
- [ ] Implementar internacionalização (i18n)
- [ ] Adicionar Redux Toolkit para estado mais complexo
- [ ] Implementar lazy loading de componentes

## 🔍 Desenvolvimento

### Estrutura de Componentes
- **Login**: Formulário de autenticação com validação
- **Dashboard**: Painel principal com estatísticas e atividades
- **ProtectedRoute**: Wrapper para rotas que requerem autenticação
- **AuthContext**: Contexto global para gerenciar estado de autenticação

### Padrões Utilizados
- **Functional Components** com Hooks
- **TypeScript** para tipagem estática
- **Context API** para estado global
- **Custom Hooks** para lógica reutilizável
- **CSS Modules** para estilos isolados

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---

Desenvolvido com ❤️ usando React e TypeScript para aprendizado e demonstração de conceitos de autenticação frontend modernos.
