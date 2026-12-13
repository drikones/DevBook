$('#nova-publicacao').on('submit', criarPublicacao)
$(document).on('click', '.curtir-publicacao', curtirPublicacao)
$(document).on('click', '.descurtir-publicacao', descurtirPublicacao)
$(document).on('click', '.deletar-publicacao', deletarPublicacao)

function criarPublicacao(evento){
    evento.preventDefault();
    $.ajax({
        url: "/publicacoes",
        method: "POST",
        data: {
            titulo: $('#titulo').val(),
            conteudo: $('#conteudo').val(),
        }
    }).done(function() {
        Swal.fire({
            icon: 'success',
            title: 'Publicação cadastrada com sucesso!'
        }).then(function() {
            window.location = "/home";
        });
    }).fail(function(){
        Swal.fire({
            icon: 'error',
            title: 'Erro ao criar a publicação!'
        });
    })
}

function curtirPublicacao(evento){
    evento.preventDefault();

    const elementoClicado = $(evento.target)
    const publicacaoId = elementoClicado.closest('div').data('publicacao-id')
    elementoClicado.prop('disabled', true);
    $.ajax({
        url: `/publicacoes/${publicacaoId}/curtir`,
        method: "PATCH"
    }).done(function(){
        const contadorDeCurtidas = elementoClicado.next('span');
        const quantidadeDeCurtidas = parseInt(contadorDeCurtidas.text());
        contadorDeCurtidas.text(quantidadeDeCurtidas + 1);
        elementoClicado.addClass('descurtir-publicacao');
        elementoClicado.addClass('text-danger');
        elementoClicado.removeClass('curtir-publicacao');

    }).fail(function(){
        Swal.fire({
            icon: 'error',
            title: 'Erro ao curtir a publicação'
        });
    }).always(function(){
        elementoClicado.prop('disabled', false);
    })
}

function descurtirPublicacao(evento){
    evento.preventDefault();

    const elementoClicado = $(evento.target)
    const publicacaoId = elementoClicado.closest('div').data('publicacao-id')
    elementoClicado.prop('disabled', true);
    $.ajax({
        url: `/publicacoes/${publicacaoId}/descurtir`,
        method: "PATCH"
    }).done(function(){
        const contadorDeCurtidas = elementoClicado.next('span');
        const quantidadeDeCurtidas = parseInt(contadorDeCurtidas.text());
        contadorDeCurtidas.text(quantidadeDeCurtidas - 1);
        elementoClicado.removeClass('descurtir-publicacao');
        elementoClicado.removeClass('text-danger');
        elementoClicado.addClass('curtir-publicacao');

    }).fail(function(){
        Swal.fire({
            icon: 'error',
            title: 'Erro ao descurtir a publicação'
        });
    }).always(function(){
        elementoClicado.prop('disabled', false);
    })
}

function deletarPublicacao(evento){
    evento.preventDefault();

    const elementoClicado = $(evento.currentTarget)
    const publicacao = elementoClicado.closest('[data-publicacao-id]')
    const publicacaoId = publicacao.data('publicacao-id')

    Swal.fire({
        title: 'Excluir publicação?',
        text: 'Tem certeza de que deseja excluir esta publicação?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Excluir',
        cancelButtonText: 'Cancelar'
    }).then(function(resultado) {
        if (!resultado.isConfirmed) {
            return;
        }

        elementoClicado.css('pointer-events', 'none')
        $.ajax({
            url: `/publicacoes/${publicacaoId}`,
            method: "DELETE"
        }).done(function(){
            publicacao.remove();
        }).fail(function(){
            Swal.fire({
                icon: 'error',
                title: 'Erro ao excluir a publicação'
            });
        }).always(function(){
            elementoClicado.css('pointer-events', '')
        })
    })
}
