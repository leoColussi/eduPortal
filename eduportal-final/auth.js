// Autenticação EduPortal
const EDUPORTAL_USERS = 'eduportal_users';
const EDUPORTAL_SESSION = 'eduportal_session';

function getUsers() {
    return JSON.parse(localStorage.getItem(EDUPORTAL_USERS)) || [];
}

function handleRegister(event) {
    if (event) event.preventDefault();
    
    const name = document.getElementById('reg-name').value;
    const cpf = document.getElementById('reg-cpf').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    const users = getUsers();
    if (users.some(u => u.cpf === cpf)) {
        alert('Este CPF já está cadastrado no portal.');
        return;
    }

    const newUser = { 
        id: Date.now(),
        name, 
        cpf, 
        email, 
        password
    };

    users.push(newUser);
    localStorage.setItem(EDUPORTAL_USERS, JSON.stringify(users));
    
    alert('Cadastro realizado com sucesso! Agora você pode acessar o portal.');
    showAuthTab('login');
}

function handleLogin(event) {
    if (event) event.preventDefault();
    const cpf = document.getElementById('login-cpf').value;
    
    // Para fins de demonstração robusta, se o CPF for '000.000.000-00', vamos permitir acesso simulado
    // Caso contrário, buscamos no localStorage
    const users = getUsers();
    let user = users.find(u => u.cpf === cpf);

    if (!user && cpf === '000.000.000-00') {
        user = { name: 'Estudante Exemplo', cpf: '000.000.000-00', student: 'Aluno Exemplo' };
    }

    if (user) {
        const sessionData = { ...user };
        delete sessionData.password;
        localStorage.setItem(EDUPORTAL_SESSION, JSON.stringify(sessionData));
        checkAuth();
    } else {
        alert('Acesso negado. CPF não encontrado. Use o CPF 000.000.000-00 para testar.');
    }
}

function handleLogout() {
    if(confirm('Deseja sair do EduPortal?')) {
        localStorage.removeItem(EDUPORTAL_SESSION);
        checkAuth();
    }
}

function checkAuth() {
    const session = localStorage.getItem(EDUPORTAL_SESSION);
    const authContainer = document.getElementById('auth-container');
    const mainContainer = document.getElementById('main-container');

    if (session) {
        const user = JSON.parse(session);
        if (authContainer) authContainer.classList.add('hidden');
        if (mainContainer) mainContainer.classList.remove('hidden');
        
        const nameEl = document.getElementById('user-display-name');
        if (nameEl) nameEl.textContent = user.name;
        
        if (typeof initPortal === 'function') initPortal();
    } else {
        if (authContainer) authContainer.classList.remove('hidden');
        if (mainContainer) mainContainer.classList.add('hidden');
    }
}

function showAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // No EduPortal Style, o register é uma tela secundária
    if (tab === 'login') {
        if (loginForm) loginForm.classList.remove('hidden');
        if (registerForm) registerForm.classList.add('hidden');
        // Atualizar textos se necessário
    } else {
        if (loginForm) loginForm.classList.add('hidden');
        if (registerForm) registerForm.classList.remove('hidden');
    }
}

function maskCPF(input) {
    let value = input.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    input.value = value;
}
