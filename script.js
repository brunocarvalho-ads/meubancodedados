//Comunicação com o Banco de Dados - NO_SQL - JSON

fetch('dados.json')
    .then(response => response.json())
    .then(data => {
        const conteudo = document.querySelector('.conteudo');

        // Extraindo os dados do JSON
        const produtos = data[0].produtos;
        const vendedores = data[1].vendedor;
        const precos = data[2].preco;
        const imagens = data[3].imagemProdutos;
        const clientes = data[4].clientes;

        // Criando as vendas dinamicamente
        const vendas = [
            { produto: produtos.prod123, vendedor: vendedores.vend456, preco: precos.preco789, imagem: imagens.image001, cliente: clientes.cliente001 },
            { produto: produtos.prod124, vendedor: vendedores.vend457, preco: precos.preco790, imagem: imagens.image002, cliente: clientes.cliente002 },
            { produto: produtos.prod125, vendedor: vendedores.vend458, preco: precos.preco791, imagem: imagens.image003, cliente: clientes.cliente003 },
            { produto: produtos.prod126, vendedor: vendedores.vend459, preco: precos.preco792, imagem: imagens.image004, cliente: clientes.cliente004 },
            { produto: produtos.prod127, vendedor: vendedores.vend460, preco: precos.preco793, imagem: imagens.image005, cliente: clientes.cliente005 }
        ];

        // Renderizando as vendas no HTML
        vendas.forEach((venda, index) => {
            const vendaDiv = document.createElement('div');
            vendaDiv.innerHTML = `
                <h2>Venda ${index + 1}</h2>
                <div>${venda.imagem}</div>
                <div>Produto: ${venda.produto}</div>
                <div>Preço: R$ ${venda.preco}</div>
                <div>Vendedor: ${venda.vendedor}</div>
                <div>Cliente: ${venda.cliente}</div>
                <button class="botao">Comprar</button>
            `;
            conteudo.appendChild(vendaDiv);
        });
    })
    .catch(error => console.error('Erro ao carregar os dados:', error));