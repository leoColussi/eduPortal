// Inicialização Global Portal Educare
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();

    // Listeners para os formulários de autenticação
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});
