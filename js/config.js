// Configurações do Site - Pizzaria La Bonna
// Este arquivo centraliza as principais configurações do site

const CONFIG = {
    // Informações da empresa
    empresa: {
        nome: "Pizzaria La Bonna",
        slogan: "A tradição italiana em cada fatia",
        email: "contato@pizzarialabonna.com.br",
        site: "https://pizzarialabonna.com.br",
        fundacao: "2000"
    },

    // Unidades
    unidades: {
        carlosLourenco: {
            nome: "Carlos Lourenço",
            cidade: "Campinas/SP",
            endereco: "Rua Francisco Duarte de Rezende, 603",
            bairro: "Jardim Carlos Lourenço",
            telefone: "(19) 3254-1971",
            whatsapp: "5519932541971",
            horario: "18:30h às 22:45h",
            delivery: "https://pedir.delivery/app/labonnacampinas/menu",
            ativo: true
        },
        andorinhas: {
            nome: "Jardim das Andorinhas",
            cidade: "Campinas/SP",
            endereco: "Avenida das Andorinhas, 04",
            bairro: "Jardim das Andorinhas",
            telefone: "(19) 3251-2336",
            whatsapp: "5519932512336",
            horario: "18:30h às 22:45h",
            delivery: "https://pedir.delivery/app/labonna2/menu",
            ativo: true
        },
        sumare: {
            nome: "Jd. Dall'Orto",
            cidade: "Sumaré/SP",
            endereco: "Rua Caldas Novas, 484",
            bairro: "Jardim Dall'Orto",
            telefone: "(19) 3854-5554",
            whatsapp: "5519938545554",
            horario: "18:30h às 22:45h",
            delivery: "https://pedido.anota.ai/loja/pizzaria-la-bonna-3",
            ativo: true
        },
        fazendinha: {
            nome: "Parque Fazendinha",
            cidade: "Campinas/SP",
            endereco: "Rua Lucindo Silva, 203",
            bairro: "Parque Fazendinha",
            telefone: "(19) 99323-6565",
            whatsapp: "5519993236565",
            horario: "18:30h às 22:45h",
            delivery: "https://pedir.delivery/app/labonna-pqfazendinha/menu",
            ativo: true
        },
        varanda: {
            nome: "La Bonna Varanda",
            cidade: "Sumaré/SP",
            endereco: "Rua Caldas Novas, 484",
            bairro: "Jd. Dall'Orto",
            telefone: "(19) 99224-4578",
            whatsapp: "5519992244578",
            horario: "18:30h às 23:45h",
            instagram: "@labonnavaranda",
            tipo: "fisica", // espaço físico
            ativo: true
        }
    },

    // Redes sociais
    redesSociais: {
        instagram: {
            url: "https://www.instagram.com/labonnavaranda",
            handle: "@labonnavaranda",
            ativo: true
        },
        whatsapp: {
            numero: "5519992244578",
            ativo: true
        }
    },

    // Configurações de design
    design: {
        cores: {
            primaria: "#d73027",
            primariaDark: "#b71c1c",
            primariaLight: "#ff5722",
            secundaria: "#ffc107",
            secundariaDark: "#ff8f00",
            escura: "#1a1a1a",
            clara: "#ffffff",
            cinza: "#6c757d",
            sucesso: "#28a745",
            erro: "#dc3545"
        },
        fontes: {
            principal: "'Poppins', sans-serif",
            display: "'Dancing Script', cursive"
        },
        breakpoints: {
            mobile: "480px",
            tablet: "768px",
            desktop: "1024px",
            desktopLarge: "1200px"
        }
    },

    // Configurações técnicas
    tecnico: {
        animacoes: {
            duracao: {
                rapida: 200,
                media: 300,
                lenta: 600
            },
            habilitadas: true
        },
        performance: {
            lazyLoading: true,
            cacheLocal: true,
            compressaoImagens: true
        },
        analytics: {
            googleAnalytics: "", // ID do GA
            facebookPixel: "", // ID do Pixel
            habilitado: false
        }
    },

    // Configurações do cardápio
    cardapio: {
        categorias: ["pizzas", "bebidas", "sobremesas", "promocoes"],
        moeda: "R$",
        decimais: 2,
        separadorDecimal: ",",
        separadorMilhar: ".",
        taxa_entrega: {
            minima: 3.50,
            maxima: 8.00,
            gratis_acima: 50.00
        }
    },

    // Configurações de contato
    contato: {
        email_contato: "contato@pizzarialabonna.com.br",
        email_pedidos: "pedidos@pizzarialabonna.com.br",
        telefone_principal: "(19) 3254-1971",
        whatsapp_principal: "5519992244578"
    },

    // Configurações de SEO
    seo: {
        titulo: "Pizzaria La Bonna - A Melhor Pizza da Região",
        descricao: "Pizzaria La Bonna - Delivery e balcão. 5 unidades em Campinas e Sumaré. Pizzas artesanais com ingredientes frescos e selecionados.",
        palavrasChave: ["pizzaria", "pizza", "delivery", "campinas", "sumaré", "la bonna", "italiana"],
        autor: "Pizzaria La Bonna",
        robots: "index, follow"
    },

    // Textos do site
    textos: {
        hero: {
            titulo: "Pizzaria La Bonna",
            subtitulo: "Bem-vindos à",
            descricao: "A tradição italiana em cada fatia. Pizzas artesanais feitas com ingredientes frescos e muito amor. Há mais de 20 anos servindo as melhores pizzas da região!"
        },
        sobre: {
            titulo: "Sobre a La Bonna",
            subtitulo: "Nossa História",
            descricao: "Tradição italiana que conquista corações há mais de duas décadas"
        },
        footer: {
            texto: "A tradição italiana em cada fatia. Há mais de 20 anos servindo as melhores pizzas da região com ingredientes frescos e muito amor.",
            copyright: "© 2024 Pizzaria La Bonna. Todos os direitos reservados.",
            desenvolvedor: "Desenvolvido com ❤️ para levar sabor até você!"
        }
    },

    // Features do site
    features: {
        delivery: true,
        balcao: true,
        reservaMesa: true, // apenas varanda
        cardapioOnline: true,
        pedidoOnline: true,
        whatsappIntegracao: true,
        formularioContato: true,
        newsletter: false,
        blogNoticias: false,
        avaliacoes: false,
        programaFidelidade: false
    },

    // Configurações de desenvolvimento
    desenvolvimento: {
        modo: "producao", // "desenvolvimento" ou "producao"
        debug: false,
        logs: false,
        versao: "1.0.0",
        dataAtualizacao: "2024-01-15"
    }
};

// Exporta configurações para uso global
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}

// Para uso em Node.js (se necessário no futuro)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
