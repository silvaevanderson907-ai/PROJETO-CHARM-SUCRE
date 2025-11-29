// Script principal encapsulado para evitar poluir escopo global
(function(){
// Dados de produtos — garantimos que os sabores solicitados estejam presentes

const itens = [
	{ nome: 'Ninho com Nutella', descricao: 'Base de biscoito amanteigado,suave creme de ninho, recheado com nutella e uma generosa cobertura de nutella', preco: 25.0, imagem: 'img/WhatsApp Image 2025-11-27 at 01.09.26.jpeg' },

    
	{ nome: 'Oreo 🍪', descricao: 'base de oreo, creme mousse de oreo, mousse de chocolate com nossa ganache de chocolate belga', preco: 29.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.12.jpeg' },


	{ nome: 'Limão 🍋‍🟩', descricao: 'Deliciosa torta de limão com base de biscoito amanteigado, mousse de kimão, finalizada com merengue flambado', preco: 22.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.11.jpeg' },


	{ nome: 'Pink Limonade 🍓🍋‍🟩', descricao: 'Pink lemonade refrescante e doce', preco: 27.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.13.jpeg' },


	{ nome: 'Ferrero Rocher 🍫', descricao: 'Base de biscoito amanteigado de chocolate com nossa mousse de avelã, coberta com ganache de chocolate belga e amendoin torrado. Perfeita para amantes de ferrero rocher', preco: 35.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.14.jpeg' },


	{ nome: 'Maracujá', descricao: 'Irresistível combinação de maracujá fresco com creme suave', preco: 26.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.40.jpeg' },



	{ nome: 'Pistache 💚', descricao: 'Base crocante, delicado mousse de pistache, com uma camada de pistache, finalizada com pasta de pistache e pistache triturado', preco: 34.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.32.15.jpeg' },


	{ nome: 'Red Velvet', descricao: 'Clássico red velvet com cream cheese', preco: 30.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.12.jpeg' },


	{ nome: 'Banoffee', descricao: 'Banana, toffee e calda de chocolate', preco: 28.0, imagem: 'img/README.jpeg' },


	{ nome: 'Doce de Leite', descricao: 'Doce de leite cremoso e tradicional', preco: 24.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.11.jpeg' },


	{ nome: 'Triplo Chocolate', descricao: 'Bolo com três camadas de chocolate intenso', preco: 32.0, imagem: 'img/WhatsApp Image 2025-11-28 at 14.00.13.jpeg' }
];

// Permite sobrescrever imagens com um array global `window.minhasImagens` definido no HTML (opcional)
function aplicarImagensDoUsuario() {
	try {
		if (window.minhasImagens && Array.isArray(window.minhasImagens)) {
			for (let i = 0; i < Math.min(window.minhasImagens.length, itens.length); i++) {
				if (typeof window.minhasImagens[i] === 'string' && window.minhasImagens[i].trim() !== '') {
					itens[i].imagem = window.minhasImagens[i];
				}
			}
		}
	} catch (e) {
		console.warn('Erro ao aplicar imagens do usuário:', e);
	}
}

function renderizarProdutos(itemsPerShelf = 4) {
	aplicarImagensDoUsuario();
	const container = document.getElementById('produtos');
	if (!container) return;
	container.innerHTML = '';

	for (let i = 0; i < itens.length; i += itemsPerShelf) {
		const shelf = document.createElement('div');
		shelf.className = 'shelf';
		const chunk = itens.slice(i, i + itemsPerShelf);
		chunk.forEach(item => {
			const card = document.createElement('div');
			card.className = 'card';
			card.innerHTML = `
				<img src="${item.imagem}" alt="${item.nome}">
				<h3 class="title">${item.nome}</h3>
				<p class="desc">${item.descricao}</p>
			`;
			shelf.appendChild(card);
		});
		container.appendChild(shelf);
	}
}

// exporta funções globais usadas no HTML
window.toggleAdminPanel = toggleAdminPanel;

// Função para alternar painel administrativo
function toggleAdminPanel() {
	const adminContent = document.getElementById('admin-content');
	if (adminContent) {
		adminContent.classList.toggle('hidden');
	}
}
window.toggleAdminPanel = toggleAdminPanel;

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', () => renderizarProdutos());
} else {
	renderizarProdutos();
}

})();
function imprimirPedido() {
	const listaCarrinho = document.getElementById('lista-carrinho');
	if (!listaCarrinho || listaCarrinho.children.length === 0) {
		alert('Carrinho vazio! Adicione produtos antes de imprimir.');
		return;
	}

	const total = getTotalValue();
	const dataHora = new Date().toLocaleString('pt-BR', {
		dateStyle: 'short',
		timeStyle: 'short'
	});

	// Montar HTML de impressão
	let htmlImpressao = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
	<meta charset="UTF-8">
	<title>Pedido - Charm sucrè</title>
	<style>
		@media print {
			@page { margin: 1cm; }
		}
		body {
			font-family: 'Courier New', monospace;
			max-width: 80mm;
			margin: 0 auto;
			padding: 10px;
			font-size: 12px;
			line-height: 1.4;
		}
		.header {
			text-align: center;
			border-bottom: 2px dashed #000;
			padding-bottom: 10px;
			margin-bottom: 10px;
		}
		.header h1 {
			margin: 0;
			font-size: 18px;
			font-weight: bold;
		}
		.header p {
			margin: 5px 0 0;
			font-size: 11px;
		}
		.info {
			margin-bottom: 10px;
			font-size: 11px;
		}
		.items {
			border-top: 1px dashed #000;
			border-bottom: 2px dashed #000;
			padding: 8px 0;
			margin-bottom: 8px;
		}
		.item {
			display: flex;
			justify-content: space-between;
			margin-bottom: 6px;
		}
		.item-name {
			flex: 1;
		}
		.item-price {
			text-align: right;
			font-weight: bold;
		}
		.total-section {
			text-align: right;
			font-size: 14px;
			font-weight: bold;
			margin-top: 10px;
		}
		.footer {
			text-align: center;
			margin-top: 15px;
			padding-top: 10px;
			border-top: 1px dashed #000;
			font-size: 10px;
		}
	</style>
</head>
<body>
	<div class="header">
		<h1>CHARM SUCRÈ</h1>
		<p>Sobremesas Gourmet</p>
	</div>
	
	<div class="info">
		<strong>Pedido:</strong> #${Math.floor(Math.random() * 10000)}<br>
		<strong>Data/Hora:</strong> ${dataHora}
	</div>
	
	<div class="items">
`;

	// Adicionar itens do carrinho
	Array.from(listaCarrinho.children).forEach(li => {
		const texto = li.textContent || li.innerText;
		const match = texto.match(/(.+?)\s*-\s*R\$\s*([\d,]+)/);
		if (match) {
			const nome = match[1].trim();
			const preco = match[2];
			htmlImpressao += `
		<div class="item">
			<span class="item-name">${nome}</span>
			<span class="item-price">R$ ${preco}</span>
		</div>`;
		}
	});

	htmlImpressao += `
	</div>
	
	<div class="total-section">
		TOTAL: R$ ${total.toFixed(2).replace('.', ',')}
	</div>
	
	<div class="footer">
		Obrigado pela preferência!<br>
		Instagram: @charm.sucre
	</div>
	
	<script>
		window.onload = function() {
			window.print();
			setTimeout(function() { window.close(); }, 100);
		};
	</script>
</body>
</html>
`;

	// Abrir janela de impressão
	const janelaImpressao = window.open('', '_blank', 'width=400,height=600');
	if (janelaImpressao) {
		janelaImpressao.document.write(htmlImpressao);
		janelaImpressao.document.close();
	} else {
		alert('Bloqueio de pop-up detectado. Permita pop-ups para imprimir.');
	}
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', () => renderizarProdutos());
} else {
	renderizarProdutos();
};

