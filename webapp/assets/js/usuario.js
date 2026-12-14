$('#seguir').on('click', seguirUsuario)
$('#parar-de-seguir').on('click', pararDeSeguirUsuario)

function seguirUsuario() {
    alterarSeguimento($(this), 'seguir', 'POST', 'Erro ao seguir o usuário')
}

function pararDeSeguirUsuario() {
    alterarSeguimento($(this), 'parar-de-seguir', 'DELETE', 'Erro ao parar de seguir o usuário')
}

function alterarSeguimento(botao, acao, metodo, mensagemDeErro) {
    botao.prop('disabled', true);
    $.ajax({
        url: `/usuarios/${botao.data('usuario-id')}/${acao}`,
        method: metodo
    }).done(function() {
        window.location.reload();
    }).fail(function() {
        botao.prop('disabled', false);
        Swal.fire({
            icon: 'error',
            title: mensagemDeErro
        });
    })
}
