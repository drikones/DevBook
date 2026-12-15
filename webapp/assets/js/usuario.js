$('#seguir').on('click', seguirUsuario)
$('#parar-de-seguir').on('click', pararDeSeguirUsuario)

$(document).on('click', '#editar-perfil', function() {
    $('#formulario-edicao-perfil').removeClass('d-none');
    $(this).addClass('d-none');
})
$(document).on('click', '#cancelar-edicao', function() {
    $('#formulario-edicao-perfil').addClass('d-none');
    $('#editar-perfil').removeClass('d-none');
})
$(document).on('submit', '#formulario-edicao-perfil', atualizarPerfil)

function atualizarPerfil(evento) {
    evento.preventDefault();

    var formulario = $(this);
    var botao = formulario.find('button[type="submit"]');
    botao.prop('disabled', true);

    $.ajax({
        url: `/usuarios/${$('#editar-perfil').data('usuario-id')}`,
        method: 'PUT',
        contentType: 'application/json',
        data: JSON.stringify({
            nome: $('#nome').val(),
            nick: $('#nick').val(),
            email: $('#email').val()
        })
    }).done(function() {
        Swal.fire({
            icon: 'success',
            title: 'Perfil atualizado com sucesso!'
        }).then(function() {
            window.location.reload();
        });
    }).fail(function(erro) {
        botao.prop('disabled', false);
        var mensagem = erro.responseJSON && erro.responseJSON.erro;
        Swal.fire({
            icon: 'error',
            title: mensagem || 'Erro ao atualizar o perfil!'
        });
    });
}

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
