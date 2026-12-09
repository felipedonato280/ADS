$(document).ready(function(){

    // Atualiza o contador e a mensagem de "lista vazia"
    function atualizarLista(){
        let total = $(".card-time").length;
        let palavra = (total == 1) ? "time" : "times";

        $("#contador-times").text(`${total} ${palavra} na lista`);
        $("#mensagem-vazia").prop("hidden", total > 0);
    }

    atualizarLista();

    // CADASTRAR TIME
    $("#form-time").submit(function(evento){
        evento.preventDefault(); // impede a página de recarregar

        let nome = $("#nome-time").val();
        let localizacao = $("#localizacao").val();
        let ano = $("#ano-fundacao").val();
        let superbowls = $("#qtd-superbowls").val();
        let conferencia = $("#conferencia").val();
        let arquivo = $("#logo")[0].files[0];

        // Logo: se enviou imagem usa ela, senão mostra as iniciais do time (Ideia roubada do Cassiano)
        let logo;
        if(arquivo){
            logo = `<img class="card-time__img" src="${URL.createObjectURL(arquivo)}" alt="Logo do ${nome}">`;
        }else{
            let palavras = nome.split(" ");
            let iniciais = palavras[0][0];

            if(palavras.length > 1){
                iniciais += palavras[1][0];
            }

            logo = `<span class="card-time__iniciais">${iniciais.toUpperCase()}</span>`;
        }

        $("#lista-times").append(`
            <li class="card-time" data-conferencia="${conferencia}">
                <div class="card-time__topo">
                    <div class="card-time__logo">${logo}</div>
                    <div class="card-time__identificacao">
                        <h4 class="card-time__nome">${nome}</h4>
                        <span class="card-time__conferencia">${conferencia}</span>
                    </div>
                </div>

                <dl class="card-time__detalhes">
                    <div class="card-time__linha"><dt>Localização</dt><dd>${localizacao}</dd></div>
                    <div class="card-time__linha"><dt>Ano de fundação</dt><dd>${ano}</dd></div>
                    <div class="card-time__linha"><dt>Superbowls</dt><dd>${superbowls}</dd></div>
                </dl>

                <button type="button" class="btn btn--perigo btn--bloco card-time__apagar">Apagar</button>
            </li>
        `);

        this.reset(); // limpa o formulário

        // Volta o filtro para "Todas" para o novo time aparecer junto com os outros
        $("#filtro-conferencia").val("todas");
        $(".card-time").show();

        atualizarLista();
    });

    // FILTRAR POR CONFERÊNCIA
    $("#filtro-conferencia").change(function(){
        let escolha = $(this).val();

        if(escolha == "todas"){
            $(".card-time").show();
        }else{
            $(".card-time").hide();
            $(`.card-time[data-conferencia="${escolha}"]`).show();
        }
    });

    // APAGAR UM TIME
    $("#lista-times").on("click", ".card-time__apagar", function(){
        if(confirm("Deseja apagar este time?")){
            $(this).closest("li").remove();
            atualizarLista();
        }
    });

    // APAGAR TODOS
    $("#btn-apagar-todos").click(function(){
        if(confirm("Deseja apagar todos os times?")){
            $("#lista-times").empty();
            atualizarLista();
        }
    });

});