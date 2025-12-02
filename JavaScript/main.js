// Seleciona os elementos pelo ID que definimos
const togglePassword = document.querySelector('#toggle-password');
const passwordInput = document.querySelector('#senha-input');

togglePassword.addEventListener('click', function () {
    // 1. Alternar o tipo do input (texto ou senha)
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // 2. Alternar o ícone (olho aberto ou fechado)
    // Se tiver a classe 'bxs-hide', tira ela e coloca 'bxs-show', e vice-versa
    this.classList.toggle('bxs-hide');
    this.classList.toggle('bxs-show');
});