$('#seguir').on('click', seguirUsuario)
$('#parar-de-seguir').on('click', pararDeSeguirUsuario)
$('#excluir-perfil').on('click', excluirPerfil)

$(document).on('click', '#editar-perfil', function() {
    $('#formulario-edicao-perfil').removeClass('d-none');
    $(this).addClass('d-none');
})
$(document).on('click', '#cancelar-edicao', function() {
    $('#formulario-edicao-perfil').addClass('d-none');
    $('#editar-perfil').removeClass('d-none');
})
$(document).on('submit', '#formulario-edicao-perfil', atualizarPerfil)
$(document).on('click', '#editar-senha', function() {
    $('#formulario-edicao-senha').removeClass('d-none');
    $(this).addClass('d-none');
})
$(document).on('click', '#cancelar-edicao-senha', function() {
    $('#formulario-edicao-senha').addClass('d-none');
    $('#editar-senha').removeClass('d-none');
    $('#formulario-edicao-senha')[0].reset();
})
$(document).on('submit', '#formulario-edicao-senha', atualizarSenha)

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

function atualizarSenha(evento) {
    evento.preventDefault();

    var formulario = $(this);
    var botao = formulario.find('button[type="submit"]');
    var novaSenha = $('#nova-senha').val();

    if (novaSenha !== $('#confirmar-nova-senha').val()) {
        Swal.fire({
            icon: 'error',
            title: 'A confirmação da nova senha não confere!'
        });
        return;
    }

    botao.prop('disabled', true);

    $.ajax({
        url: `/usuarios/${$('#editar-perfil').data('usuario-id')}/atualizar-senha`,
        method: 'PATCH',
        contentType: 'application/json',
        data: JSON.stringify({
            atual: $('#senha-atual').val(),
            nova: novaSenha
        })
    }).done(function() {
        formulario[0].reset();
        $('#formulario-edicao-senha').addClass('d-none');
        $('#editar-senha').removeClass('d-none');
        Swal.fire({
            icon: 'success',
            title: 'Senha atualizada com sucesso!'
        });
    }).fail(function(erro) {
        botao.prop('disabled', false);
        var mensagem = erro.responseJSON && erro.responseJSON.erro;
        Swal.fire({
            icon: 'error',
            title: mensagem || 'Erro ao atualizar a senha!'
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

function excluirPerfil() {
    const botao = $(this)

    Swal.fire({
        title: 'Excluir perfil permanentemente?',
        text: 'Esta operação não pode ser desfeita. Seu perfil, suas publicações e seus seguidores serão apagados. Deseja realmente realizar essa ação?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, excluir meu perfil',
        confirmButtonColor: '#dc3545',
        cancelButtonText: 'Cancelar',
        focusCancel: true
    }).then(function(resultado) {
        if (!resultado.isConfirmed) {
            return;
        }

        botao.prop('disabled', true);
        $.ajax({
            url: '/perfil',
            method: 'DELETE'
        }).done(function() {
            Swal.fire({
                icon: 'success',
                title: 'Perfil excluído com sucesso!'
            }).then(function() {
                window.location = '/login';
            });
        }).fail(function() {
            botao.prop('disabled', false);
            Swal.fire({
                icon: 'error',
                title: 'Erro ao excluir o perfil'
            });
        })
    })
}
