$('#atualizar-publicacao').on('submit', atualizarPublicacao)

function atualizarPublicacao(evento) {
    evento.preventDefault();

    const formulario = $(evento.currentTarget)
    const publicacaoId = formulario.data('publicacao-id')

    $.ajax({
        url: `/publicacoes/${publicacaoId}`,
        method: 'PUT',
        data: {
            titulo: formulario.find('[name="titulo"]').val(),
            conteudo: formulario.find('[name="conteudo"]').val()
        }
    }).done(function() {
        Swal.fire({
            icon: 'success',
            title: 'Publicação editada com sucesso!'
        }).then(function() {
            window.location = '/home'
        })
    }).fail(function() {
        Swal.fire({
            icon: 'error',
            title: 'Erro ao atualizar a publicação!'
        })
    })
}
