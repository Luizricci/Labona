// Cardápio Dinâmico - Pizzaria La Bonna

// Dados do cardápio (simulando uma API)
const cardapioData = {
    pizzas: [
        {
            id: 1,
            nome: "Margherita",
            descricao: "Molho de tomate, mussarela, manjericão fresco e azeite de oliva",
            preco: "R$ 32,90",
            tags: ["vegetariana", "clássica"],
            categoria: "pizzas",
            destaque: true
        },
        {
            id: 2,
            nome: "Portuguesa",
            descricao: "Molho de tomate, mussarela, presunto, ovos, cebola, azeitona e orégano",
            preco: "R$ 38,90",
            tags: ["tradicional", "ovos"],
            categoria: "pizzas",
            destaque: false
        },
        {
            id: 3,
            nome: "Calabresa",
            descricao: "Molho de tomate, mussarela, calabresa fatiada, cebola e orégano",
            preco: "R$ 35,90",
            tags: ["tradicional", "picante"],
            categoria: "pizzas",
            destaque: true
        },
        {
            id: 4,
            nome: "Quatro Queijos",
            descricao: "Molho de tomate, mussarela, parmesão, provolone, gorgonzola e orégano",
            preco: "R$ 42,90",
            tags: ["vegetariana", "queijos"],
            categoria: "pizzas",
            destaque: false
        },
        {
            id: 5,
            nome: "Frango com Catupiry",
            descricao: "Molho de tomate, mussarela, frango desfiado, catupiry e orégano",
            preco: "R$ 39,90",
            tags: ["frango", "catupiry"],
            categoria: "pizzas",
            destaque: true
        },
        {
            id: 6,
            nome: "Bacon",
            descricao: "Molho de tomate, mussarela, bacon crocante, cebola e orégano",
            preco: "R$ 41,90",
            tags: ["bacon", "defumado"],
            categoria: "pizzas",
            destaque: false
        },
        {
            id: 7,
            nome: "Napolitana",
            descricao: "Molho de tomate, mussarela, tomate fatiado, manjericão e orégano",
            preco: "R$ 34,90",
            tags: ["vegetariana", "tomate"],
            categoria: "pizzas",
            destaque: false
        },
        {
            id: 8,
            nome: "Palmito",
            descricao: "Molho de tomate, mussarela, palmito, tomate, cebola e orégano",
            preco: "R$ 37,90",
            tags: ["vegetariana", "palmito"],
            categoria: "pizzas",
            destaque: false
        }
    ],
    bebidas: [
        {
            id: 21,
            nome: "Coca-Cola 2L",
            descricao: "Refrigerante de cola tradicional",
            preco: "R$ 8,90",
            tags: ["refrigerante", "cola"],
            categoria: "bebidas",
            destaque: false
        },
        {
            id: 22,
            nome: "Guaraná Antarctica 2L",
            descricao: "Refrigerante de guaraná brasileiro",
            preco: "R$ 8,90",
            tags: ["refrigerante", "guaraná"],
            categoria: "bebidas",
            destaque: true
        },
        {
            id: 23,
            nome: "Suco de Laranja 500ml",
            descricao: "Suco natural de laranja",
            preco: "R$ 6,90",
            tags: ["natural", "laranja"],
            categoria: "bebidas",
            destaque: false
        },
        {
            id: 24,
            nome: "Água Mineral 500ml",
            descricao: "Água mineral sem gás",
            preco: "R$ 3,50",
            tags: ["água", "natural"],
            categoria: "bebidas",
            destaque: false
        },
        {
            id: 25,
            nome: "Cerveja Heineken 600ml",
            descricao: "Cerveja premium holandesa",
            preco: "R$ 12,90",
            tags: ["cerveja", "premium"],
            categoria: "bebidas",
            destaque: true
        },
        {
            id: 26,
            nome: "Suco de Uva 500ml",
            descricao: "Suco natural de uva",
            preco: "R$ 7,50",
            tags: ["natural", "uva"],
            categoria: "bebidas",
            destaque: false
        }
    ],
    sobremesas: [
        {
            id: 31,
            nome: "Pizza Doce de Chocolate",
            descricao: "Massa doce, chocolate ao leite, granulado e açúcar de confeiteiro",
            preco: "R$ 28,90",
            tags: ["chocolate", "doce"],
            categoria: "sobremesas",
            destaque: true
        },
        {
            id: 32,
            nome: "Pizza Doce de Banana",
            descricao: "Massa doce, banana fatiada, canela, açúcar e leite condensado",
            preco: "R$ 26,90",
            tags: ["banana", "canela"],
            categoria: "sobremesas",
            destaque: false
        },
        {
            id: 33,
            nome: "Pudim de Leite",
            descricao: "Pudim tradicional caseiro com calda de caramelo",
            preco: "R$ 8,90",
            tags: ["pudim", "caseiro"],
            categoria: "sobremesas",
            destaque: false
        },
        {
            id: 34,
            nome: "Sorvete 2 Bolas",
            descricao: "Duas bolas de sorvete - sabores: chocolate, baunilha ou morango",
            preco: "R$ 12,90",
            tags: ["sorvete", "gelado"],
            categoria: "sobremesas",
            destaque: true
        }
    ],
    promocoes: [
        {
            id: 41,
            nome: "Combo Família",
            descricao: "2 pizzas grandes + 1 refrigerante 2L + 1 sobremesa",
            preco: "R$ 75,90",
            precoOriginal: "R$ 89,70",
            tags: ["combo", "família"],
            categoria: "promocoes",
            destaque: true
        },
        {
            id: 42,
            nome: "Pizza + Bebida",
            descricao: "1 pizza média + 1 refrigerante 600ml",
            preco: "R$ 42,90",
            precoOriginal: "R$ 48,80",
            tags: ["combo", "individual"],
            categoria: "promocoes",
            destaque: true
        },
        {
            id: 43,
            nome: "Terça da Pizza",
            descricao: "Toda terça-feira: 2 pizzas grandes por R$ 59,90",
            preco: "R$ 59,90",
            precoOriginal: "R$ 77,80",
            tags: ["promoção", "terça"],
            categoria: "promocoes",
            destaque: true
        },
        {
            id: 44,
            nome: "Happy Hour",
            descricao: "Das 18h às 20h: Cerveja + Porção por R$ 24,90",
            preco: "R$ 24,90",
            precoOriginal: "R$ 32,80",
            tags: ["happy-hour", "cerveja"],
            categoria: "promocoes",
            destaque: false
        }
    ]
};

// Inicialização do cardápio
document.addEventListener('DOMContentLoaded', function() {
    initCardapio();
});

function initCardapio() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const cardapioContainer = document.getElementById('cardapio-items');
    
    if (!cardapioContainer) return;

    // Event listeners para os botões de categoria
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Atualiza botões ativos
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Carrega itens da categoria
            loadCategoryItems(category, cardapioContainer);
        });
    });

    // Carrega pizzas por padrão
    loadCategoryItems('pizzas', cardapioContainer);
}

function loadCategoryItems(category, container) {
    // Adiciona efeito de loading
    container.innerHTML = '<div class="loading-cardapio">Carregando...</div>';
    
    setTimeout(() => {
        const items = cardapioData[category] || [];
        container.innerHTML = '';
        
        if (items.length === 0) {
            container.innerHTML = '<div class="no-items">Nenhum item encontrado nesta categoria.</div>';
            return;
        }
        
        items.forEach(item => {
            const itemElement = createCardapioItem(item);
            container.appendChild(itemElement);
        });
        
        // Adiciona animação de entrada
        container.querySelectorAll('.cardapio-item').forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
}

function createCardapioItem(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cardapio-item';
    itemDiv.dataset.itemId = item.id;
    
    // Preço com desconto se for promoção
    const precoHTML = item.precoOriginal ? 
        `<div class="item-price">
            <span class="price-original">${item.precoOriginal}</span>
            <span class="price-current">${item.preco}</span>
        </div>` :
        `<span class="item-price">${item.preco}</span>`;
    
    itemDiv.innerHTML = `
        <div class="item-header">
            <h3 class="item-name">${item.nome}</h3>
            ${precoHTML}
        </div>
        <p class="item-description">${item.descricao}</p>
        <div class="item-tags">
            ${item.tags.map(tag => 
                `<span class="item-tag ${item.destaque ? 'destaque' : ''}">${tag}</span>`
            ).join('')}
        </div>
        <div class="item-actions">
            <button class="btn btn-primary btn-small" onclick="selecionarParaPedido(${item.id})">
                <i class="fab fa-whatsapp"></i>
                Pedir no WhatsApp
            </button>
            <button class="btn btn-secondary btn-small" onclick="verDetalhes(${item.id})">
                <i class="fas fa-info"></i>
                Detalhes
            </button>
        </div>
    `;
    
    return itemDiv;
}

// Função para adicionar item ao pedido (mantida para compatibilidade)
function adicionarAoPedido(itemId) {
    // Redireciona para a nova função de seleção
    selecionarParaPedido(itemId);
}

// Função para ver detalhes do item
function verDetalhes(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    // Cria modal de detalhes
    showItemModal(item);
}

function findItemById(id) {
    for (const category in cardapioData) {
        const item = cardapioData[category].find(item => item.id === id);
        if (item) return item;
    }
    return null;
}

function showItemModal(item) {
    // Remove modal existente
    const existingModal = document.querySelector('.item-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Cria modal
    const modal = document.createElement('div');
    modal.className = 'item-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeItemModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${item.nome}</h2>
                <button class="modal-close" onclick="closeItemModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="item-image">
                    <img src="images/pizza-placeholder.jpg" alt="${item.nome}" onerror="this.style.display='none'">
                </div>
                <div class="item-details">
                    <p class="item-description">${item.descricao}</p>
                    <div class="item-info">
                        <span class="item-category">${getCategoryName(item.categoria)}</span>
                        <span class="item-price-large">${item.preco}</span>
                    </div>
                    <div class="item-tags">
                        ${item.tags.map(tag => 
                            `<span class="item-tag">${tag}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <div class="unidade-selector">
                    <label for="unidade-select">Escolha a unidade:</label>
                    <select id="unidade-select" class="unidade-select">
                        <option value="">Selecione uma unidade</option>
                        <option value="carlosLourenco">(19) 3254-1971 - Carlos Lourenço</option>
                        <option value="andorinhas">(19) 3251-2336 - Jd. Andorinhas</option>
                        <option value="sumare">(19) 3854-5554 - Sumaré</option>
                        <option value="fazendinha">(19) 99323-6565 - Pq. Fazendinha</option>
                        <option value="varanda">(19) 99224-4578 - La Bonna Varanda</option>
                    </select>
                </div>
                <div class="quantity-selector">
                    <button onclick="changeQuantity(-1)">-</button>
                    <span id="modal-quantity">1</span>
                    <button onclick="changeQuantity(1)">+</button>
                </div>
                <button class="btn btn-primary" onclick="enviarPedidoWhatsApp(${item.id})">
                    <i class="fab fa-whatsapp"></i>
                    Enviar Pedido WhatsApp
                </button>
            </div>
        </div>
    `;
    
    // Estilos do modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Anima entrada
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-overlay').style.opacity = '1';
    }, 10);
}

function closeItemModal() {
    const modal = document.querySelector('.item-modal');
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        modal.querySelector('.modal-overlay').style.opacity = '0';
        
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function changeQuantity(delta) {
    const quantityElement = document.getElementById('modal-quantity');
    let currentQuantity = parseInt(quantityElement.textContent);
    let newQuantity = currentQuantity + delta;
    
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > 10) newQuantity = 10;
    
    quantityElement.textContent = newQuantity;
}

// Função para selecionar item para pedido
function selecionarParaPedido(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    // Mostra modal de seleção de unidade
    showUnidadeSelectorModal(item);
}

// Modal para seleção de unidade
function showUnidadeSelectorModal(item) {
    // Remove modal existente
    const existingModal = document.querySelector('.unidade-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Cria modal
    const modal = document.createElement('div');
    modal.className = 'unidade-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeUnidadeModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Escolha a Unidade</h2>
                <button class="modal-close" onclick="closeUnidadeModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="item-selected">
                    <h3>${item.nome}</h3>
                    <p>${item.descricao}</p>
                    <span class="price">${item.preco}</span>
                </div>
                <div class="quantity-selector-simple">
                    <label>Quantidade:</label>
                    <button onclick="changeSimpleQuantity(-1)">-</button>
                    <span id="simple-quantity">1</span>
                    <button onclick="changeSimpleQuantity(1)">+</button>
                </div>
                <div class="unidades-list">
                    <h4>Selecione a unidade para fazer o pedido:</h4>
                    <div class="unidades-grid">
                        <div class="unidade-option" onclick="enviarParaWhatsApp('carlosLourenco', ${item.id})">
                            <div class="unidade-info">
                                <h5>Carlos Lourenço</h5>
                                <p>Jardim Carlos Lourenço - Campinas/SP</p>
                                <span class="telefone">(19) 3254-1971</span>
                                <span class="horario">18:30h às 22:45h</span>
                            </div>
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        
                        <div class="unidade-option" onclick="enviarParaWhatsApp('andorinhas', ${item.id})">
                            <div class="unidade-info">
                                <h5>Jardim das Andorinhas</h5>
                                <p>Jardim das Andorinhas - Campinas/SP</p>
                                <span class="telefone">(19) 3251-2336</span>
                                <span class="horario">18:30h às 22:45h</span>
                            </div>
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        
                        <div class="unidade-option" onclick="enviarParaWhatsApp('sumare', ${item.id})">
                            <div class="unidade-info">
                                <h5>Jd. Dall'Orto</h5>
                                <p>Jardim Dall'Orto - Sumaré/SP</p>
                                <span class="telefone">(19) 3854-5554</span>
                                <span class="horario">18:30h às 22:45h</span>
                            </div>
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        
                        <div class="unidade-option" onclick="enviarParaWhatsApp('fazendinha', ${item.id})">
                            <div class="unidade-info">
                                <h5>Parque Fazendinha</h5>
                                <p>Parque Fazendinha - Campinas/SP</p>
                                <span class="telefone">(19) 99323-6565</span>
                                <span class="horario">18:30h às 22:45h</span>
                            </div>
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        
                        <div class="unidade-option varanda" onclick="enviarParaWhatsApp('varanda', ${item.id})">
                            <div class="unidade-info">
                                <h5>La Bonna Varanda</h5>
                                <p>Jd. Dall'Orto - Sumaré/SP</p>
                                <span class="telefone">(19) 99224-4578</span>
                                <span class="horario">18:30h às 23:45h</span>
                                <span class="destaque">Espaço Físico</span>
                            </div>
                            <i class="fab fa-whatsapp"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Estilos do modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Anima entrada
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-overlay').style.opacity = '1';
    }, 10);
}

function closeUnidadeModal() {
    const modal = document.querySelector('.unidade-modal');
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'scale(0.8)';
        modal.querySelector('.modal-overlay').style.opacity = '0';
        
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    }
}

function changeSimpleQuantity(delta) {
    const quantityElement = document.getElementById('simple-quantity');
    let currentQuantity = parseInt(quantityElement.textContent);
    let newQuantity = currentQuantity + delta;
    
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > 10) newQuantity = 10;
    
    quantityElement.textContent = newQuantity;
}

// Função principal para enviar pedido via WhatsApp
function enviarParaWhatsApp(unidadeKey, itemId) {
    const item = findItemById(itemId);
    const quantidade = parseInt(document.getElementById('simple-quantity')?.textContent || '1');
    
    if (!item) return;
    
    // Configurações das unidades
    const unidades = {
        carlosLourenco: {
            nome: 'Carlos Lourenço',
            endereco: 'Rua Francisco Duarte de Rezende, 603 - Jardim Carlos Lourenço',
            cidade: 'Campinas/SP',
            telefone: '5519932541971',
            whatsapp: '5519932541971'
        },
        andorinhas: {
            nome: 'Jardim das Andorinhas',
            endereco: 'Avenida das Andorinhas, 04 - Jardim das Andorinhas',
            cidade: 'Campinas/SP',
            telefone: '5519932512336',
            whatsapp: '5519932512336'
        },
        sumare: {
            nome: 'Jd. Dall\'Orto',
            endereco: 'Rua Caldas Novas, 484 - Jardim Dall\'Orto',
            cidade: 'Sumaré/SP',
            telefone: '5519938545554',
            whatsapp: '5519938545554'
        },
        fazendinha: {
            nome: 'Parque Fazendinha',
            endereco: 'Rua Lucindo Silva, 203 - Parque Fazendinha',
            cidade: 'Campinas/SP',
            telefone: '5519993236565',
            whatsapp: '5519993236565'
        },
        varanda: {
            nome: 'La Bonna Varanda',
            endereco: 'Rua Caldas Novas, 484 - Jd. Dall\'Orto',
            cidade: 'Sumaré/SP',
            telefone: '5519992244578',
            whatsapp: '5519992244578'
        }
    };
    
    const unidade = unidades[unidadeKey];
    if (!unidade) return;
    
    // Cria mensagem formatada
    const mensagem = criarMensagemPedido(item, quantidade, unidade);
    
    // Abre WhatsApp
    const url = `https://wa.me/${unidade.whatsapp}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
    
    // Fecha modal
    closeUnidadeModal();
    
    // Mostra notificação
    if (window.LaBonna && window.LaBonna.showNotification) {
        window.LaBonna.showNotification(
            `Redirecionando para WhatsApp da unidade ${unidade.nome}!`, 
            'success'
        );
    }
}

function criarMensagemPedido(item, quantidade, unidade) {
    const agora = new Date();
    const data = agora.toLocaleDateString('pt-BR');
    const hora = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    const valorUnitario = parseFloat(item.preco.replace('R$ ', '').replace(',', '.'));
    const valorTotal = (valorUnitario * quantidade).toFixed(2).replace('.', ',');
    
    return `🍕 *PEDIDO PIZZARIA LA BONNA*

📅 *Data:* ${data}
🕒 *Horário:* ${hora}
🏪 *Unidade:* ${unidade.nome}
📍 *Endereço:* ${unidade.endereco}, ${unidade.cidade}

📋 *PEDIDO:*
▫️ ${quantidade}x ${item.nome}
💰 Valor unitário: ${item.preco}
💰 *Valor total: R$ ${valorTotal}*

📝 *Descrição:*
${item.descricao}

---
🚚 Gostaria de solicitar delivery
🏪 Ou prefiro retirar no balcão

📞 *Por favor, confirmem a disponibilidade e me informem:*
• Tempo de preparo
• Taxa de entrega (se delivery)
• Forma de pagamento

Obrigado! 😊`;
}

// Função para o modal de detalhes com WhatsApp
function enviarPedidoWhatsApp(itemId) {
    const unidadeSelect = document.getElementById('unidade-select');
    const quantidade = parseInt(document.getElementById('modal-quantity').textContent);
    
    if (!unidadeSelect.value) {
        window.LaBonna.showNotification('Por favor, selecione uma unidade!', 'warning');
        return;
    }
    
    enviarParaWhatsApp(unidadeSelect.value, itemId);
    closeItemModal();
}

function getCategoryName(category) {
    const names = {
        pizzas: 'Pizzas',
        bebidas: 'Bebidas',
        sobremesas: 'Sobremesas',
        promocoes: 'Promoções'
    };
    return names[category] || category;
}

function updateCarrinhoCounter() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
    const totalItems = carrinho.reduce((total, item) => total + item.quantidade, 0);
    
    // Atualiza badge do carrinho se existir
    const carrinhoCounter = document.querySelector('.carrinho-counter');
    if (carrinhoCounter) {
        carrinhoCounter.textContent = totalItems;
        carrinhoCounter.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// Funcionalidades adicionais do cardápio
function filtrarCardapio(termo) {
    const items = document.querySelectorAll('.cardapio-item');
    const termoLower = termo.toLowerCase();
    
    items.forEach(item => {
        const nome = item.querySelector('.item-name').textContent.toLowerCase();
        const descricao = item.querySelector('.item-description').textContent.toLowerCase();
        const tags = Array.from(item.querySelectorAll('.item-tag')).map(tag => tag.textContent.toLowerCase());
        
        const matches = nome.includes(termoLower) || 
                       descricao.includes(termoLower) || 
                       tags.some(tag => tag.includes(termoLower));
        
        item.style.display = matches ? 'block' : 'none';
    });
}

function ordenarCardapio(criterio) {
    const container = document.getElementById('cardapio-items');
    const items = Array.from(container.querySelectorAll('.cardapio-item'));
    
    items.sort((a, b) => {
        const aData = findItemById(parseInt(a.dataset.itemId));
        const bData = findItemById(parseInt(b.dataset.itemId));
        
        switch (criterio) {
            case 'nome':
                return aData.nome.localeCompare(bData.nome);
            case 'preco':
                const aPreco = parseFloat(aData.preco.replace('R$ ', '').replace(',', '.'));
                const bPreco = parseFloat(bData.preco.replace('R$ ', '').replace(',', '.'));
                return aPreco - bPreco;
            case 'destaque':
                return bData.destaque - aData.destaque;
            default:
                return 0;
        }
    });
    
    // Reorganiza elementos
    container.innerHTML = '';
    items.forEach(item => container.appendChild(item));
}

// Funcionalidade de favoritos
function toggleFavorito(itemId) {
    let favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
    const index = favoritos.indexOf(itemId);
    
    if (index > -1) {
        favoritos.splice(index, 1);
        window.LaBonna.showNotification('Removido dos favoritos', 'info');
    } else {
        favoritos.push(itemId);
        window.LaBonna.showNotification('Adicionado aos favoritos', 'success');
    }
    
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    updateFavoritoButtons();
}

function updateFavoritoButtons() {
    const favoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
    
    document.querySelectorAll('.favorito-btn').forEach(btn => {
        const itemId = parseInt(btn.dataset.itemId);
        btn.classList.toggle('active', favoritos.includes(itemId));
    });
}

// Exporta funções para uso global
window.CardapioLaBonna = {
    filtrarCardapio,
    ordenarCardapio,
    toggleFavorito,
    adicionarAoPedido,
    verDetalhes
};

// CSS para o modal (injeta dinamicamente)
const modalStyles = `
<style>
.item-modal .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.item-modal .modal-content {
    position: relative;
    background: white;
    border-radius: var(--border-radius-large);
    max-width: 600px;
    width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    transform: scale(0.8);
    transition: transform 0.3s ease;
    box-shadow: var(--shadow-large);
}

.item-modal .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid var(--gray-light);
}

.item-modal .modal-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: var(--gray-color);
    padding: 0.5rem;
    border-radius: 50%;
    transition: background-color 0.2s ease;
}

.item-modal .modal-close:hover {
    background: var(--gray-light);
}

.item-modal .modal-body {
    padding: 1.5rem;
}

.item-modal .item-image img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: var(--border-radius);
    margin-bottom: 1rem;
}

.item-modal .item-details {
    text-align: left;
}

.item-modal .item-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 1rem 0;
}

.item-modal .item-price-large {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--primary-color);
}

.item-modal .modal-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-top: 1px solid var(--gray-light);
}

.item-modal .quantity-selector {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.item-modal .quantity-selector button {
    width: 40px;
    height: 40px;
    border: 2px solid var(--primary-color);
    background: transparent;
    color: var(--primary-color);
    border-radius: 50%;
    font-size: 1.2rem;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;
}

.item-modal .quantity-selector button:hover {
    background: var(--primary-color);
    color: white;
}

    .item-modal .quantity-selector span {
        font-size: 1.2rem;
        font-weight: 600;
        min-width: 2rem;
        text-align: center;
    }

    .unidade-selector {
        margin-bottom: 1rem;
    }

    .unidade-selector label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: var(--dark-color);
    }

    .unidade-select {
        width: 100%;
        padding: 0.75rem;
        border: 2px solid var(--gray-light);
        border-radius: var(--border-radius);
        font-family: var(--font-primary);
        font-size: 1rem;
        background: var(--light-color);
        transition: border-color var(--transition-fast);
    }

    .unidade-select:focus {
        outline: none;
        border-color: var(--primary-color);
    }

    /* Estilos para modal de seleção de unidade */
    .unidade-modal .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .unidade-modal .modal-content {
        position: relative;
        background: white;
        border-radius: var(--border-radius-large);
        max-width: 800px;
        width: 95%;
        max-height: 90vh;
        overflow-y: auto;
        transform: scale(0.8);
        transition: transform 0.3s ease;
        box-shadow: var(--shadow-large);
    }

    .unidade-modal .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem;
        border-bottom: 1px solid var(--gray-light);
        background: var(--light-alt);
    }

    .unidade-modal .modal-body {
        padding: 1.5rem;
    }

    .item-selected {
        background: var(--light-alt);
        padding: 1rem;
        border-radius: var(--border-radius);
        margin-bottom: 1.5rem;
        text-align: center;
    }

    .item-selected h3 {
        margin-bottom: 0.5rem;
        color: var(--primary-color);
    }

    .item-selected .price {
        display: inline-block;
        background: var(--primary-color);
        color: white;
        padding: 0.25rem 0.75rem;
        border-radius: var(--border-radius-small);
        font-weight: 700;
        margin-top: 0.5rem;
    }

    .quantity-selector-simple {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;
        padding: 1rem;
        background: var(--light-alt);
        border-radius: var(--border-radius);
    }

    .quantity-selector-simple label {
        font-weight: 600;
        color: var(--dark-color);
    }

    .quantity-selector-simple button {
        width: 40px;
        height: 40px;
        border: 2px solid var(--primary-color);
        background: transparent;
        color: var(--primary-color);
        border-radius: 50%;
        font-size: 1.2rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    .quantity-selector-simple button:hover {
        background: var(--primary-color);
        color: white;
    }

    .quantity-selector-simple span {
        font-size: 1.2rem;
        font-weight: 600;
        min-width: 2rem;
        text-align: center;
    }

    .unidades-list h4 {
        text-align: center;
        margin-bottom: 1.5rem;
        color: var(--dark-color);
    }

    .unidades-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1rem;
    }

    .unidade-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem;
        border: 2px solid var(--gray-light);
        border-radius: var(--border-radius);
        cursor: pointer;
        transition: all var(--transition-medium);
        background: var(--light-color);
    }

    .unidade-option:hover {
        border-color: var(--primary-color);
        background: var(--light-alt);
        transform: translateY(-2px);
        box-shadow: var(--shadow-medium);
    }

    .unidade-option.varanda {
        border-color: var(--secondary-color);
    }

    .unidade-option.varanda:hover {
        border-color: var(--secondary-dark);
        background: linear-gradient(135deg, var(--secondary-color), var(--secondary-dark));
        color: white;
    }

    .unidade-info h5 {
        margin: 0 0 0.25rem 0;
        color: var(--dark-color);
        font-size: 1.1rem;
    }

    .unidade-info p {
        margin: 0 0 0.5rem 0;
        color: var(--gray-color);
        font-size: 0.9rem;
    }

    .unidade-info .telefone {
        display: block;
        font-weight: 600;
        color: var(--primary-color);
        font-size: 0.9rem;
    }

    .unidade-info .horario {
        display: block;
        font-size: 0.8rem;
        color: var(--gray-color);
        margin-top: 0.25rem;
    }

    .unidade-info .destaque {
        display: inline-block;
        background: var(--secondary-color);
        color: var(--dark-color);
        padding: 0.125rem 0.5rem;
        border-radius: var(--border-radius-small);
        font-size: 0.7rem;
        font-weight: 600;
        margin-top: 0.5rem;
    }

    .unidade-option i {
        font-size: 2rem;
        color: #25d366;
        flex-shrink: 0;
    }

    .unidade-option:hover i {
        transform: scale(1.1);
    }

    @media (max-width: 768px) {
        .unidade-modal .modal-content {
            width: 98%;
            margin: 1rem;
        }
        
        .unidades-grid {
            grid-template-columns: 1fr;
        }
        
        .quantity-selector-simple {
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .unidade-option {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
        }
        
        .unidade-info {
            text-align: center;
        }
    }.loading-cardapio {
    text-align: center;
    padding: 3rem;
    color: var(--gray-color);
    font-size: 1.1rem;
}

.no-items {
    text-align: center;
    padding: 3rem;
    color: var(--gray-color);
    font-size: 1.1rem;
}

.price-original {
    text-decoration: line-through;
    color: var(--gray-color);
    font-size: 0.9rem;
    margin-right: 0.5rem;
}

.price-current {
    color: var(--primary-color);
    font-weight: 700;
    font-size: 1.1rem;
}

@media (max-width: 768px) {
    .item-modal .modal-content {
        width: 95%;
        margin: 1rem;
    }
    
    .item-modal .modal-footer {
        flex-direction: column;
        gap: 1rem;
    }
    
    .item-modal .quantity-selector {
        order: 1;
    }
}
</style>
`;

// Injeta os estilos do modal
document.head.insertAdjacentHTML('beforeend', modalStyles);
