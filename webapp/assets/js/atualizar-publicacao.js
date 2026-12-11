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
        window.location = '/home'
    }).fail(function() {
        alert('Erro ao atualizar a publicação!')
    })
}
