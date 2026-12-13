$('#cadastro').on('submit', criarUsuario);

function criarUsuario(evento) {
    evento.preventDefault();

    $.ajax({
        url: "/usuarios",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({
            nome: $('#nome').val(),
            nick: $('#nick').val(),
            email: $('#email').val(),
            senha: $('#senha').val()
        })
    }).done(function () {
        Swal.fire({
            icon: 'success',
            title: 'Usuário cadastrado com sucesso!'
        }).then(function () {
            window.location = "/login";
        });
    }).fail(function (erro) {
        var mensagem = erro.responseJSON && erro.responseJSON.erro;
        Swal.fire({
            icon: 'error',
            title: 'Erro ao cadastrar o usuário!'
        });
        console.log(mensagem);
    });
}
