
// ==UserScript==
// @name         Preenchimento OS
// @namespace    http://tampermonkey.net/
// @version      3.5
// @description  Croqui OS
// @author       Roberth e Thiago
// @match        https://fastconnect.sgp.net.br/admin/atendimento/cliente/*/ocorrencia/add/
// @match        https://fastfibra.sgp.net.br/admin/atendimento/cliente/*/ocorrencia/add/
// @match        https://sgp.fastconnect.net.br/admin/atendimento/cliente/*/ocorrencia/add/
// @match        https://sgp.fastfibra.net.br/admin/atendimento/cliente/*/ocorrencia/add/
// @match        http://45.164.128.5:8000/admin/atendimento/cliente/*/ocorrencia/add/
// @match        https://45.164.128.5:8000/admin/atendimento/cliente/*/ocorrencia/add/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=net.br
// ==/UserScript==

/* global $ */

(function () {
    'use strict';

    // Preenchimento automático conforme o tipo de ocorrência
    var scriptElem = document.createElement('script');

    scriptElem.innerHTML = `
        $('#id_tipo').change(function () {
            if ($('#id_conteudo').val() == '') {

                if ($(this).val() == 123) {
                    $('#id_conteudo').val($('#id_conteudo_B').val());

                } else if ($(this).val() == 124) {
                    $('#id_conteudo').val($('#id_conteudo_C').val());

                } else if ($(this).val() == 131) {
                    $('#id_conteudo').val($('#id_conteudo_D').val());

                } else {
                    $('#id_conteudo').val($('#id_conteudo_A').val());
                }

            } else {
                console.log('Campo do Conteúdo com informações');
            }

            var innerHeight_conteudo = $('#id_conteudo').prop('scrollHeight');
            $('#id_conteudo').height(innerHeight_conteudo);
        });
    `;

    document.body.appendChild(scriptElem);

    function preencherConteudo() {

        var preenchimentoA = '';
        var preenchimentoB = '';
        var preenchimentoC = '';
        var preenchimentoD = '';

        var cliente = '';
        var idCliente = '';
        var cpf_cnpj = '';
        var responsavel = '';

        window.addEventListener('load', function () {

            setTimeout(function () {

                // Busca os dados exclusivamente no cabeçalho do cliente
                var cabecalho = document.querySelector('.cliente-header-ident');

                if (!cabecalho) {
                    console.log('Cabeçalho do cliente não encontrado!');
                    return;
                }

                // Nova estrutura HTML
                var camposCliente = cabecalho.querySelectorAll('.tbold');

                if (camposCliente.length >= 3) {

                    idCliente = camposCliente[0].textContent.trim();
                    cliente = camposCliente[1].textContent.trim();
                    cpf_cnpj = camposCliente[2].textContent.trim();

                    // Identifica pessoa física ou jurídica pelo CPF/CNPJ
                    console.log(cpf_cnpj);
                    console.log(cpf_cnpj.length);
                    if (cpf_cnpj.length == 14) {
                        let aux = cliente.split(' ');
                        responsavel = aux.slice(0, 2).join(' ');
                    }

                } else {
                    console.log('Não foi possível identificar os dados do cliente!');
                    return;
                }

                // Verifica o campo Conteúdo
                var campoConteudo = $('#id_conteudo');

                if (campoConteudo.length) {

                    // MODELO A - CROQUI OS
                    preenchimentoA += 'Etiqueta (ID Cliente): ' + idCliente + '\n';
                    preenchimentoA += 'Responsável: ' + responsavel + '\n';
                    preenchimentoA += 'Plano Desejado: \n';
                    preenchimentoA += 'Contrato Físico: \n';
                    preenchimentoA += 'Rede Neutra: \n';
                    preenchimentoA += 'Equipamento: \n';
                    preenchimentoA += 'Ponto Adicional: \n';
                    preenchimentoA += 'Endereço: \n';
                    preenchimentoA += 'Serviço: \n';
                    preenchimentoA += 'Relato Atendimento: \n';
                    preenchimentoA += 'Forma de pagamento: \n';
                    preenchimentoA += 'Obs: ';

                    $('body').append("<textarea hidden id='id_conteudo_A'></textarea>");
                    $('#id_conteudo_A').val(preenchimentoA);

                    console.log('Campo A criado com Sucesso!');

                    // MODELO B - PÓS-VENDA INSTALAÇÃO/TRANSFERÊNCIA
                    preenchimentoB += 'Pós-venda INSTALAÇÃO/TRANSFERÊNCIA\n';
                    preenchimentoB += 'A INSTALAÇÃO foi feita de forma correta e o técnico fez um bom atendimento?\n';
                    preenchimentoB += '(   ) SIM (   ) NÃO\n';
                    preenchimentoB += 'Os equipamentos foram instalados no local solicitado?\n';
                    preenchimentoB += '(   ) SIM (   ) NÃO\n';
                    preenchimentoB += 'O nosso serviço atendeu a suas expectativas?\n';
                    preenchimentoB += '(   ) SIM (   ) NÃO\n';
                    preenchimentoB += 'Você indicaria nossos serviços?\n';
                    preenchimentoB += '(   ) SIM (   ) NÃO\n';
                    preenchimentoB += '• Benefício de indicação – OK\n';
                    preenchimentoB += '• Informação/Aplicativo financeiro – OK\n';
                    preenchimentoB += '• Instagram – OK\n';
                    preenchimentoB += '• Clube certo – OK\n';
                    preenchimentoB += 'Pesquisa respondida por';

                    $('body').append("<textarea hidden id='id_conteudo_B'></textarea>");
                    $('#id_conteudo_B').val(preenchimentoB);

                    console.log('Campo B criado com Sucesso!');

                    // MODELO C - PÓS-VENDA VISITA TÉCNICA/ADEQUAÇÃO
                    preenchimentoC += 'PÓS-VENDA VISITA TÉCNICA/ADEQUAÇÃO\n';
                    preenchimentoC += 'A VISITA TÉCNICA foi feita de forma correta e o técnico fez um bom atendimento?\n';
                    preenchimentoC += '(  ) SIM (   ) NÃO\n';
                    preenchimentoC += 'Após a visita técnica, o problema foi solucionado?\n';
                    preenchimentoC += '(  ) SIM (   ) NÃO\n';
                    preenchimentoC += 'O novo plano atendeu a suas expectativas?\n';
                    preenchimentoC += '(  ) SIM (   ) NÃO\n';
                    preenchimentoC += 'Você indicaria nossos serviços?\n';
                    preenchimentoC += '(  ) SIM (   ) NÃO\n';
                    preenchimentoC += '• Benefício de indicação – OK\n';
                    preenchimentoC += '• Informação/Aplicativo financeiro – OK\n';
                    preenchimentoC += '• Instagram – OK\n';
                    preenchimentoC += '• Clube certo – OK\n';
                    preenchimentoC += 'Pesquisa respondida por';

                    $('body').append("<textarea hidden id='id_conteudo_C'></textarea>");
                    $('#id_conteudo_C').val(preenchimentoC);

                    console.log('Campo C criado com Sucesso!');

                    // MODELO D - SERVIÇO DE REDE
                    preenchimentoD += 'SERVIÇO DE REDE \n';
                    preenchimentoD += 'Endereço: \n';
                    preenchimentoD += 'Relato: \n';
                    preenchimentoD += 'Serviço: \n';
                    preenchimentoD += 'Obs: ';

                    $('body').append("<textarea hidden id='id_conteudo_D'></textarea>");
                    $('#id_conteudo_D').val(preenchimentoD);

                    console.log('Campo D criado com Sucesso!');

                } else {
                    console.log('Campo Conteúdo não encontrado!');
                }

            }, 0);

        });
    }

    preencherConteudo();

})();
