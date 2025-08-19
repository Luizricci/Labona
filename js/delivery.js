// Integração com Sistemas de Delivery - Pizzaria La Bonna
// Este arquivo demonstra como integrar com diferentes plataformas de delivery

class DeliveryIntegration {
    constructor() {
        this.platforms = {
            pedir: {
                name: 'Pedir Delivery',
                baseUrl: 'https://pedir.delivery/app/',
                unidades: {
                    carlosLourenco: 'labonnacampinas',
                    andorinhas: 'labonna2',
                    fazendinha: 'labonna-pqfazendinha'
                }
            },
            anotaAi: {
                name: 'Anota AI',
                baseUrl: 'https://pedido.anota.ai/loja/',
                unidades: {
                    sumare: 'pizzaria-la-bonna-3'
                }
            },
            whatsapp: {
                name: 'WhatsApp Business',
                baseUrl: 'https://wa.me/',
                numero: '5519992244578'
            }
        };
    }

    // Redireciona para o sistema de delivery da unidade
    fazerPedido(unidade) {
        const config = CONFIG.unidades[unidade];
        if (!config || !config.ativo) {
            this.showError('Unidade não disponível para pedidos online.');
            return;
        }

        if (config.delivery) {
            window.open(config.delivery, '_blank');
            this.trackPedido(unidade, 'delivery_platform');
        } else {
            this.redirectToWhatsApp(unidade);
        }
    }

    // Redireciona para WhatsApp com mensagem pré-formatada
    redirectToWhatsApp(unidade) {
        const config = CONFIG.unidades[unidade];
        const mensagem = this.createWhatsAppMessage(unidade);
        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`;
        
        window.open(url, '_blank');
        this.trackPedido(unidade, 'whatsapp');
    }

    // Cria mensagem padrão para WhatsApp
    createWhatsAppMessage(unidade) {
        const config = CONFIG.unidades[unidade];
        return `Olá! Gostaria de fazer um pedido na unidade ${config.nome} - ${config.cidade}.

*Endereço:* ${config.endereco}, ${config.bairro}

Podem me ajudar com o cardápio e valores?

Obrigado!`;
    }

    // Verifica disponibilidade da unidade
    isUnidadeDisponivel(unidade) {
        const config = CONFIG.unidades[unidade];
        if (!config || !config.ativo) return false;

        // Verifica horário de funcionamento
        return this.isHorarioFuncionamento(config.horario);
    }

    // Verifica se está no horário de funcionamento
    isHorarioFuncionamento(horario) {
        const agora = new Date();
        const horaAtual = agora.getHours() * 100 + agora.getMinutes();
        
        // Extrai horários da string "18:30h às 22:45h"
        const regex = /(\d{2}):(\d{2})h\s+às\s+(\d{2}):(\d{2})h/;
        const match = horario.match(regex);
        
        if (!match) return true; // Se não conseguir parsear, assume que está aberto
        
        const inicio = parseInt(match[1]) * 100 + parseInt(match[2]);
        const fim = parseInt(match[3]) * 100 + parseInt(match[4]);
        
        return horaAtual >= inicio && horaAtual <= fim;
    }

    // Mostra status das unidades
    getStatusUnidades() {
        const status = {};
        
        Object.keys(CONFIG.unidades).forEach(key => {
            const unidade = CONFIG.unidades[key];
            status[key] = {
                nome: unidade.nome,
                disponivel: this.isUnidadeDisponivel(key),
                horario: unidade.horario,
                temDelivery: !!unidade.delivery
            };
        });
        
        return status;
    }

    // Mostra erro personalizado
    showError(message) {
        if (window.LaBonna && window.LaBonna.showNotification) {
            window.LaBonna.showNotification(message, 'error');
        } else {
            alert(message);
        }
    }

    // Tracking de pedidos (para analytics)
    trackPedido(unidade, plataforma) {
        // Integração com Google Analytics, Facebook Pixel, etc.
        console.log(`Pedido iniciado: ${unidade} via ${plataforma}`);
        
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'iniciar_pedido', {
                'event_category': 'delivery',
                'event_label': unidade,
                'value': plataforma
            });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'InitiateCheckout', {
                content_name: `Pedido ${unidade}`,
                content_category: 'delivery',
                currency: 'BRL'
            });
        }

        // Armazena no localStorage para análise interna
        const pedidos = JSON.parse(localStorage.getItem('pedidos_analytics') || '[]');
        pedidos.push({
            unidade,
            plataforma,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        });
        localStorage.setItem('pedidos_analytics', JSON.stringify(pedidos));
    }

    // Calcula taxa de entrega estimada
    calcularTaxaEntrega(cep, unidade) {
        // Implementação simplificada - em produção, usar API de geolocalização
        const taxas = CONFIG.cardapio.taxa_entrega;
        
        // Simula cálculo baseado no CEP
        const cepNum = parseInt(cep.replace(/\D/g, ''));
        const distancia = Math.abs(cepNum - 13000000) / 1000; // CEP base de Campinas
        
        let taxa = taxas.minima + (distancia * 0.5);
        taxa = Math.min(taxa, taxas.maxima);
        
        return {
            valor: taxa,
            gratuita: taxa >= taxas.gratis_acima,
            tempo_estimado: Math.ceil(25 + (distancia * 2)) // minutos
        };
    }

    // Formata moeda brasileira
    formatMoeda(valor) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    }

    // Verifica se CEP está na área de entrega
    verificarAreaEntrega(cep, unidade) {
        // Implementação simplificada
        const cepNum = parseInt(cep.replace(/\D/g, ''));
        
        // Áreas de entrega por unidade (simplificado)
        const areas = {
            carlosLourenco: [13000, 13099, 13200, 13299],
            andorinhas: [13100, 13199, 13300, 13399],
            sumare: [13170, 13179, 13180, 13189],
            fazendinha: [13050, 13059, 13250, 13259],
            varanda: [13170, 13179, 13180, 13189]
        };
        
        const area = areas[unidade] || [];
        const cepPrefix = Math.floor(cepNum / 1000);
        
        return area.some(range => {
            const min = Math.floor(range / 100) * 100;
            const max = min + 99;
            return cepPrefix >= min && cepPrefix <= max;
        });
    }
}

// Instância global do sistema de delivery
const deliverySystem = new DeliveryIntegration();

// Funções globais para uso no HTML
window.DeliveryLaBonna = {
    fazerPedido: (unidade) => deliverySystem.fazerPedido(unidade),
    whatsapp: (unidade) => deliverySystem.redirectToWhatsApp(unidade),
    verificarStatus: () => deliverySystem.getStatusUnidades(),
    calcularEntrega: (cep, unidade) => deliverySystem.calcularTaxaEntrega(cep, unidade),
    verificarArea: (cep, unidade) => deliverySystem.verificarAreaEntrega(cep, unidade)
};

// Inicialização quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    // Atualiza status das unidades na interface
    updateUnidadesStatus();
    
    // Adiciona eventos aos botões de pedido
    document.querySelectorAll('[data-pedido-unidade]').forEach(button => {
        button.addEventListener('click', function() {
            const unidade = this.dataset.pedidoUnidade;
            deliverySystem.fazerPedido(unidade);
        });
    });
    
    console.log('🚚 Sistema de Delivery La Bonna carregado!');
});

function updateUnidadesStatus() {
    const status = deliverySystem.getStatusUnidades();
    
    Object.keys(status).forEach(key => {
        const unidade = status[key];
        const elements = document.querySelectorAll(`[data-unidade="${key}"]`);
        
        elements.forEach(element => {
            if (unidade.disponivel) {
                element.classList.remove('unidade-fechada');
                element.classList.add('unidade-aberta');
            } else {
                element.classList.remove('unidade-aberta');
                element.classList.add('unidade-fechada');
                
                // Adiciona indicador de fechado
                const indicator = element.querySelector('.status-indicator');
                if (indicator) {
                    indicator.textContent = '🔴 Fechado';
                    indicator.style.color = '#dc3545';
                }
            }
        });
    });
}

// Atualiza status a cada 5 minutos
setInterval(updateUnidadesStatus, 5 * 60 * 1000);

// Exporta para uso global
window.deliverySystem = deliverySystem;
