# 🍕 Pizzaria La Bonna - Site Oficial

Site moderno e responsivo para a Pizzaria La Bonna, desenvolvido com HTML5, CSS3 e JavaScript vanilla.

## 📁 Estrutura do Projeto

```
Labona/
├── index.html              # Página principal
├── css/
│   ├── style.css          # Estilos principais
│   └── responsive.css     # Estilos responsivos
├── js/
│   ├── main.js           # JavaScript principal
│   ├── cardapio.js       # Sistema do cardápio
│   └── animations.js     # Animações e efeitos
├── images/               # Imagens do site
├── pages/               # Páginas específicas
│   ├── cardapio-campinas.html
│   ├── cardapio-campinas2.html
│   ├── cardapio-sumare.html
│   ├── cardapio-campinas4.html
│   └── cardapio-varanda.html
└── README.md           # Este arquivo
```

## 🚀 Funcionalidades

### ✨ Interface Moderna
- Design responsivo para todos os dispositivos
- Animações suaves e interativas
- Efeitos visuais modernos (parallax, hover, etc.)
- Tema baseado nas cores da marca

### 🏢 Informações das Unidades
- **5 unidades** em Campinas e Sumaré
- Horários de funcionamento
- Telefones para delivery
- Links diretos para pedidos online

### 📱 Responsividade
- Otimizado para mobile, tablet e desktop
- Menu hamburger para dispositivos móveis
- Cards adaptativos
- Textos e imagens responsivos

### 🍕 Sistema de Cardápio
- Cardápio interativo por categorias
- Modal com detalhes dos produtos
- Simulação de carrinho de compras
- Preços atualizados

### 📞 Contato e Pedidos
- Formulário de contato funcional
- Integração com WhatsApp
- Links diretos para sistemas de delivery
- Botão flutuante do WhatsApp

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos e flexbox/grid
- **JavaScript ES6+** - Interatividade e funcionalidades
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia (Poppins + Dancing Script)

## 🎨 Paleta de Cores

- **Primária**: #d73027 (Vermelho da pizza)
- **Secundária**: #ffc107 (Dourado)
- **Neutras**: #1a1a1a, #ffffff, #f8f9fa
- **Acentos**: #28a745 (Sucesso), #dc3545 (Erro)

## 📋 Como Usar

1. **Visualizar o site**: Abra o arquivo `index.html` em qualquer navegador
2. **Customizar**: Edite os arquivos CSS para alterar cores, fontes ou layouts
3. **Adicionar conteúdo**: Modifique o HTML ou o JavaScript do cardápio
4. **Deploy**: Faça upload dos arquivos para qualquer servidor web

## 🔧 Customização

### Alterar Cores
Edite as variáveis CSS no arquivo `css/style.css`:
```css
:root {
    --primary-color: #d73027;
    --secondary-color: #ffc107;
    /* ... outras variáveis */
}
```

### Adicionar Produtos ao Cardápio
Edite o objeto `cardapioData` no arquivo `js/cardapio.js`:
```javascript
const cardapioData = {
    pizzas: [
        {
            id: 1,
            nome: "Nova Pizza",
            descricao: "Descrição da pizza",
            preco: "R$ 35,90",
            // ...
        }
    ]
}
```

### Alterar Informações das Unidades
Modifique a seção de unidades no `index.html` ou crie novas páginas em `pages/`.

## 📱 Funcionalidades Mobile

- Menu de navegação colapsível
- Botões de toque otimizados
- Formulários adaptados para tela pequena
- Imagens responsivas
- Performance otimizada

## 🎯 Otimizações

### Performance
- CSS e JavaScript minificados
- Imagens otimizadas
- Lazy loading implementado
- Animações com `requestAnimationFrame`

### SEO
- Meta tags apropriadas
- Estrutura semântica HTML5
- Schema markup preparado
- URLs amigáveis

### Acessibilidade
- Contraste adequado de cores
- Navegação por teclado
- Textos alternativos
- ARIA labels onde necessário

## 🔗 Integrações

### Sistemas de Delivery
- **Pedir Delivery** - Para algumas unidades
- **Anota AI** - Para unidade Sumaré
- **WhatsApp** - Para a unidade Varanda

### Redes Sociais
- Instagram (@labonnavaranda)
- WhatsApp Business

## 📞 Contatos das Unidades

### Carlos Lourenço - Campinas
- **Endereço**: Rua Francisco Duarte de Rezende, 603
- **Telefone**: (19) 3254-1971
- **Horário**: 18:30h às 22:45h

### Jardim das Andorinhas - Campinas
- **Endereço**: Avenida das Andorinhas, 04
- **Telefone**: (19) 3251-2336
- **Horário**: 18:30h às 22:45h

### Jd. Dall'Orto - Sumaré
- **Endereço**: Rua Caldas Novas, 484
- **Telefone**: (19) 3854-5554
- **Horário**: 18:30h às 22:45h

### Parque Fazendinha - Campinas
- **Endereço**: Rua Lucindo Silva, 203
- **Telefone**: (19) 99323-6565
- **Horário**: 18:30h às 22:45h

### La Bonna Varanda - Sumaré
- **Endereço**: Rua Caldas Novas, 484
- **Telefone**: (19) 99224-4578
- **Horário**: 18:30h às 23:45h
- **Instagram**: @labonnavaranda

## 🚀 Próximas Melhorias

- [ ] Sistema de pedidos integrado
- [ ] Cadastro de clientes
- [ ] Programa de fidelidade
- [ ] Blog/notícias
- [ ] Galeria de fotos
- [ ] Avaliações de clientes
- [ ] Mapa interativo
- [ ] Chat online

## 📝 Licença

Este projeto foi desenvolvido especificamente para a Pizzaria La Bonna. Todos os direitos reservados.

## 👨‍💻 Desenvolvimento

Desenvolvido com ❤️ por [Seu Nome] para levar o sabor da La Bonna até você!

---

**🍕 Pizzaria La Bonna - A tradição italiana em cada fatia!**
