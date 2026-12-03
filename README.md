# invent-rio_oficina

**Localizador de Itens** é um sistema web para encontrar rapidamente onde cada item está guardado na oficina: em qual depósito, bloco e prateleira.

Os itens ficam organizados por depósito (Mecânica, Motores, Elétrica e Correias), e os usuários autorizados podem adicionar novos depósitos pelo próprio sistema. Qualquer pessoa com o link pode buscar um item pelo nome e ver onde ele está. Quando o mesmo item está em mais de um lugar, o sistema mostra todos os locais.

Só os usuários autorizados podem incluir, editar, excluir ou importar itens de uma planilha. O sistema avisa quando um item já está cadastrado, para evitar duplicados, e mostra os itens que parecem repetidos.

O sistema também controla o estoque dos itens escolhidos: cada um tem quantidade, estoque mínimo e unidade. Qualquer pessoa registra a retirada informando o nome, a aplicação e a linha onde a peça vai ser usada, e tudo fica no histórico do item. Os itens no mínimo ou abaixo aparecem numa lista de estoque baixo, pronta para o pedido de compra.

Dá para filtrar a lista por bloco e prateleira (por exemplo, só o Bloco G), e por até três trechos da descrição (contém / não contém) e fazer a conferência dos itens em forma de check list: cada item é marcado como encontrado ou não encontrado, com a quantidade contada nos itens com controle de estoque. A conferência fica salva com o nome de quem conferiu e pode ser baixada em PDF.

A lista pode ser exportada em PDF ou Excel. Cada depósito tem um QR code para imprimir e colar na entrada: quem lê o código abre direto a lista daquele depósito.
