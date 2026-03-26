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
    
    const users = getUsers();
    let user = users.find(u => u.cpf === cpf);

    // Permitir acesso simulado para o CPF padrão
    if (!user && cpf === '000.000.000-00') {
        user = { name: 'Estudante Exemplo', cpf: '000.000.000-00' };
    }

    if (user) {
        const sessionData = { ...user };
        delete sessionData.password;
        localStorage.setItem(EDUPORTAL_SESSION, JSON.stringify(sessionData));
        checkAuth();
    } else {
        alert('Acesso negado. CPF não encontrado. Use o CPF 000.000.000-00 para testar ou realize o cadastro.');
    }
}

function handleLogout() {
    if(confirm('Deseja sair do Portal do Aluno?')) {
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
    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    
    if (tab === 'login') {
        if (loginContainer) loginContainer.classList.remove('hidden');
        if (registerContainer) registerContainer.classList.add('hidden');
    } else {
        if (loginContainer) loginContainer.classList.add('hidden');
        if (registerContainer) registerContainer.classList.remove('hidden');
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
