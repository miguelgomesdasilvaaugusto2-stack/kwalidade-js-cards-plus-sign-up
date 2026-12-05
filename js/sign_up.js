const cadastrarUsuario = () => {
    const listaRecuperada = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const usuarioName = document.getElementById('name').value;
    const usuarioEmail = document.getElementById('email').value;
    const usuarioPassword = document.getElementById('password').value;
    const usuarioPasswordConfirmation = document.getElementById('password-confirmation').value;
    const usuarioRg = document.getElementById('rg').value;
    const usuarioCpf = document.getElementById('cpf').value;
    const usuarioAdress = document.getElementById('adress').value;
    const usuarioCep = document.getElementById('cep').value;
    const usuarioCity = document.getElementById('city').value;
    const usuarioState = document.getElementById('state').value;
    const usuarioCountry = document.getElementById('country').value;
    const usuarioBornRate = document.getElementById('birth-date').value;

    const novaLista = [
        ...listaRecuperada,
        {
            nome: usuarioName,
            email: usuarioEmail,
            senha: usuarioPassword,
            confirmarSenha: usuarioPasswordConfirmation,
            rg: usuarioRg,
            cpf: usuarioCpf,
            endereco: usuarioAdress,
            cep: usuarioCep,
            cidade: usuarioCity,
            estado: usuarioState,
            pais: usuarioCountry,
            dataNasc: usuarioBornRate
        }
    ];

    localStorage.setItem('usuarios', JSON.stringify(novaLista));
};