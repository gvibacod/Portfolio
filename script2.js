document.getElementById('contatos').addEventListener('submit', function(event) {

    event.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');
    const sucessoMensagem = document.getElementById('sucesso-mensagem');

    let formularioValido = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.parentElement.classList.add('invalido');
        formularioValido = false;
    } else {
        email.parentElement.classList.remove('invalido');
    }
});