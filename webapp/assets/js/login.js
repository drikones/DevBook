$('#login').on('submit', fazerLogin);

function fazerLogin(evento) {
    evento.preventDefault();

    $.ajax({
        url: "/login",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({
            email: $('#email').val(),
            senha: $('#senha').val()
        })
    }).done(function () {
        window.location = "/home";
    }).fail(function (erro) {
        var mensagem = erro.responseJSON && erro.responseJSON.erro;
        Swal.fire({
            icon: 'error',
            title: 'Usuário ou senha inválidos!'
        });
        console.log(mensagem);
    });
}
