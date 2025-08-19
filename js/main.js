// Pizzaria La Bonna - JavaScript Principal

// Aguarda o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todos os componentes
    initNavigation();
    initScrollEffects();
    initContactForm();
    initAnimations();
    initUtilities();
    
    console.log('🍕 Pizzaria La Bonna - Site carregado com sucesso!');
});

// === FUNÇÃO PARA WHATSAPP DIRETO ===
function abrirWhatsAppUnidade(unidadeId) {
    const unidades = {
        'carlosLourenco': {
            nome: 'Carlos Lourenço',
            whatsapp: '5519999999999', // Substitua pelo número real
            endereco: 'R. Carlos Lourenço da Silva, 1027 - Jardim Rosana, Campinas - SP'
        },
        'imperatriz': {
            nome: 'Vila Imperatriz',
            whatsapp: '5519999999998', // Substitua pelo número real
            endereco: 'R. da Imperatriz, 123 - Vila Imperatriz, Campinas - SP'
        },
        'indaia': {
            nome: 'Indaiá',
            whatsapp: '5519999999997', // Substitua pelo número real
            endereco: 'Av. Indaiá, 456 - Jardim Indaiá, Campinas - SP'
        },
        'sumare': {
            nome: 'Sumaré',
            whatsapp: '5519999999996', // Substitua pelo número real
            endereco: 'R. Principal, 789 - Centro, Sumaré - SP'
        },
        'paraisopolis': {
            nome: 'Paraisópolis',
            whatsapp: '5519999999995', // Substitua pelo número real
            endereco: 'Av. Central, 321 - Centro, Paraisópolis - SP'
        }
    };

    const unidade = unidades[unidadeId];
    if (unidade) {
        const mensagem = `Olá! Gostaria de fazer um pedido na unidade ${unidade.nome}.

📍 Endereço: ${unidade.endereco}

Poderia me enviar o cardápio completo e os preços atualizados?

Obrigado!`;

        const whatsappUrl = `https://wa.me/${unidade.whatsapp}?text=${encodeURIComponent(mensagem)}`;
        window.open(whatsappUrl, '_blank');
    }
}

// === NAVEGAÇÃO ===
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');

    // Toggle do menu hamburger
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Previne scroll quando menu está aberto
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Fecha menu ao clicar em link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Fecha menu ao clicar fora
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Header com efeito de scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Adiciona/remove classe baseada no scroll
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(15px)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.boxShadow = 'none';
        }

        lastScrollTop = scrollTop;
    }, { passive: true });

    // Smooth scroll para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// === EFEITOS DE SCROLL ===
function initScrollEffects() {
    // Botão de scroll to top
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Observador para animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Adiciona animações aos elementos
    const animatedElements = document.querySelectorAll(
        '.section-header, .unidade-card, .about-item, .cardapio-item, .step, .delivery-card, .contato-item'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// === FORMULÁRIO DE CONTATO ===
function initContactForm() {
    const form = document.getElementById('contato-form');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coleta dados do formulário
        const formData = new FormData(form);
        const data = {
            nome: formData.get('nome'),
            email: formData.get('email'),
            telefone: formData.get('telefone'),
            unidade: formData.get('unidade'),
            mensagem: formData.get('mensagem')
        };

        // Validação
        if (!validateForm(data)) {
            return;
        }

        // Simula envio do formulário
        submitForm(data);
    });

    // Validação em tempo real
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateForm(data) {
    let isValid = true;

    // Validação do nome
    if (!data.nome || data.nome.trim().length < 2) {
        showFieldError('nome', 'Nome deve ter pelo menos 2 caracteres');
        isValid = false;
    }

    // Validação do email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Email inválido');
        isValid = false;
    }

    // Validação do telefone
    const phoneRegex = /^[\(\)\d\s\-\+]{10,}$/;
    if (!data.telefone || !phoneRegex.test(data.telefone.replace(/\s/g, ''))) {
        showFieldError('telefone', 'Telefone inválido');
        isValid = false;
    }

    // Validação da unidade
    if (!data.unidade) {
        showFieldError('unidade', 'Selecione uma unidade');
        isValid = false;
    }

    // Validação da mensagem
    if (!data.mensagem || data.mensagem.trim().length < 10) {
        showFieldError('mensagem', 'Mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    }

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const name = field.name;

    clearFieldError(field);

    switch (name) {
        case 'nome':
            if (value.length < 2) {
                showFieldError(name, 'Nome deve ter pelo menos 2 caracteres');
                return false;
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(name, 'Email inválido');
                return false;
            }
            break;
        case 'telefone':
            const phoneRegex = /^[\(\)\d\s\-\+]{10,}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                showFieldError(name, 'Telefone inválido');
                return false;
            }
            break;
        case 'mensagem':
            if (value.length < 10) {
                showFieldError(name, 'Mensagem deve ter pelo menos 10 caracteres');
                return false;
            }
            break;
    }

    return true;
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');
    
    // Remove erro anterior
    clearFieldError(field);
    
    // Adiciona classe de erro
    formGroup.classList.add('error');
    field.style.borderColor = 'var(--danger-color)';
    
    // Cria elemento de erro
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: var(--danger-color);
        font-size: 0.8rem;
        position: absolute;
        bottom: -20px;
        left: 0;
    `;
    
    formGroup.style.position = 'relative';
    formGroup.appendChild(errorElement);
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.field-error');
    
    if (existingError) {
        existingError.remove();
    }
    
    formGroup.classList.remove('error');
    field.style.borderColor = '';
}

function submitForm(data) {
    const submitBtn = document.querySelector('#contato-form button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Estado de loading
    submitBtn.innerHTML = '<div class="loading"></div> Enviando...';
    submitBtn.disabled = true;

    // Simula processo de envio
    setTimeout(() => {
        // Aqui você integraria com seu backend
        console.log('Dados do formulário:', data);
        
        // Mostra mensagem de sucesso
        showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        
        // Reset do formulário
        document.getElementById('contato-form').reset();
        
        // Restaura botão
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Para integração real, você pode usar:
        // enviarParaWhatsApp(data);
        
    }, 2000);
}

function enviarParaWhatsApp(data) {
    const mensagem = `
*Nova mensagem do site La Bonna*

*Nome:* ${data.nome}
*Email:* ${data.email}
*Telefone:* ${data.telefone}
*Unidade:* ${data.unidade}

*Mensagem:*
${data.mensagem}
    `.trim();

    const numeroWhatsApp = '5519992244578'; // Número da La Bonna Varanda
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank');
}

// === ANIMAÇÕES ===
function initAnimations() {
    // Animação de typing para o hero
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Pode adicionar efeito de typing aqui se desejar
    }

    // Animação de contadores (se houver estatísticas)
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Parallax suave para elementos específicos
    let ticking = false;
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = 2000;
    const start = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(progress * target);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// === UTILITÁRIOS ===
function initUtilities() {
    // Máscara para telefone
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 11) {
                if (value.length > 6) {
                    value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
                } else if (value.length > 2) {
                    value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
                } else if (value.length > 0) {
                    value = value.replace(/^(\d{0,2})/, '($1');
                }
            }
            
            e.target.value = value;
        });
    });

    // Prevenção de envio duplo de formulários
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                setTimeout(() => {
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });

    // Lazy loading para imagens
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// === NOTIFICAÇÕES ===
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-large);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform var(--transition-medium);
        max-width: 400px;
    `;

    // Adiciona ao DOM
    document.body.appendChild(notification);

    // Anima entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Botão de fechar
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });

    // Auto remove após 5 segundos
    setTimeout(() => {
        if (document.body.contains(notification)) {
            closeNotification(notification);
        }
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.remove();
        }
    }, 300);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: 'var(--success-color)',
        error: 'var(--danger-color)',
        warning: 'var(--warning-color)',
        info: 'var(--primary-color)'
    };
    return colors[type] || colors.info;
}

// === EVENTOS GLOBAIS ===

// Gerenciamento de erro global
window.addEventListener('error', function(e) {
    console.error('Erro capturado:', e.error);
    // Em produção, você pode enviar erros para um serviço de monitoramento
});

// Prevenção de clique direito em imagens (opcional)
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Performance monitoring
window.addEventListener('load', function() {
    // Pode adicionar métricas de performance aqui
    const loadTime = performance.now();
    console.log(`Site carregado em ${Math.round(loadTime)}ms`);
});

// === UTILITÁRIOS PÚBLICOS ===

// Função para alternar tema (para futuro)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Função para compartilhar (Web Share API)
function shareContent(title, text, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        }).catch(err => console.log('Erro ao compartilhar:', err));
    } else {
        // Fallback para clipboard
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copiado para a área de transferência!', 'success');
        });
    }
}

// Exporta funções para uso global
window.LaBonna = {
    showNotification,
    shareContent,
    toggleTheme
};
