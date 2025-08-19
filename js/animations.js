// Animações e Efeitos Visuais - Pizzaria La Bonna

// Configurações das animações
const ANIMATION_CONFIG = {
    duration: {
        fast: 200,
        medium: 300,
        slow: 600,
        verySlow: 1000
    },
    easing: {
        easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        easeIn: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)',
        easeInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    }
};

// Inicialização das animações
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initHoverEffects();
    initLoadingAnimations();
    initParallax();
    initCounters();
    initTextAnimations();
    
    console.log('🎨 Animações La Bonna carregadas!');
});

// === ANIMAÇÕES DE SCROLL ===
function initScrollAnimations() {
    // Configuração do Intersection Observer
    const observerOptions = {
        threshold: [0, 0.1, 0.5, 1],
        rootMargin: '-50px 0px -50px 0px'
    };

    // Observer para fade-in elements
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const delay = element.dataset.animationDelay || 0;
                
                setTimeout(() => {
                    element.classList.add('animate-in');
                }, parseInt(delay));
                
                fadeObserver.unobserve(element);
            }
        });
    }, observerOptions);

    // Observer para elementos que devem animar múltiplas vezes
    const repeatObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const element = entry.target;
            if (entry.isIntersecting) {
                element.classList.add('in-view');
            } else {
                element.classList.remove('in-view');
            }
        });
    }, { threshold: 0.3 });

    // Adiciona animação aos elementos
    const fadeElements = document.querySelectorAll('.fade-in, .section-header, .unidade-card, .about-item, .step, .delivery-card');
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = `all ${ANIMATION_CONFIG.duration.slow}ms ${ANIMATION_CONFIG.easing.easeOut}`;
        el.dataset.animationDelay = index * 100;
        fadeObserver.observe(el);
    });

    // Elementos com animação repetida
    const repeatElements = document.querySelectorAll('.floating-card, .hero-image');
    repeatElements.forEach(el => {
        repeatObserver.observe(el);
    });

    // Animação especial para cards do cardápio
    const cardapioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.cardapio-item');
                animateCardapioCards(cards);
                cardapioObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const cardapioSection = document.querySelector('.cardapio-items');
    if (cardapioSection) {
        cardapioObserver.observe(cardapioSection);
    }
}

function animateCardapioCards(cards) {
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = `all ${ANIMATION_CONFIG.duration.medium}ms ${ANIMATION_CONFIG.easing.bounce}`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, index * 50);
    });
}

// === EFEITOS HOVER ===
function initHoverEffects() {
    // Hover para cards de unidades
    document.querySelectorAll('.unidade-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Hover para botões com efeito ripple
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });

    // Hover para imagens com zoom suave
    document.querySelectorAll('.hero-img, .about-img').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Hover para navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple ${ANIMATION_CONFIG.duration.slow}ms ${ANIMATION_CONFIG.easing.easeOut};
        pointer-events: none;
    `;

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, ANIMATION_CONFIG.duration.slow);
}

// === ANIMAÇÕES DE LOADING ===
function initLoadingAnimations() {
    // Animação de entrada da página
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(20px)';
    
    window.addEventListener('load', function() {
        document.body.style.transition = `all ${ANIMATION_CONFIG.duration.slow}ms ${ANIMATION_CONFIG.easing.easeOut}`;
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    });

    // Loading para mudanças de conteúdo
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const container = document.getElementById('cardapio-items');
            if (container) {
                fadeOutContent(container, () => {
                    // O conteúdo será carregado pelo cardapio.js
                    setTimeout(() => fadeInContent(container), 300);
                });
            }
        });
    });
}

function fadeOutContent(element, callback) {
    element.style.transition = `opacity ${ANIMATION_CONFIG.duration.fast}ms ease`;
    element.style.opacity = '0';
    
    setTimeout(() => {
        if (callback) callback();
    }, ANIMATION_CONFIG.duration.fast);
}

function fadeInContent(element) {
    element.style.opacity = '1';
}

// === EFEITO PARALLAX ===
function initParallax() {
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        // Parallax para hero background
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const heroSpeed = 0.5;
            heroSection.style.backgroundPosition = `center ${scrolled * heroSpeed}px`;
        }

        // Parallax para floating cards
        const floatingCards = document.querySelectorAll('.floating-card');
        floatingCards.forEach((card, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = scrolled * speed;
            card.style.transform = `translateY(${yPos}px)`;
        });

        // Parallax para elementos com data-parallax
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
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

// === CONTADORES ANIMADOS ===
function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = parseInt(element.dataset.duration) || 2000;
    const start = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function para suavizar a animação
        const easedProgress = easeOutQuart(progress);
        const current = Math.floor(startValue + (target - startValue) * easedProgress);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function easeOutQuart(t) {
    return 1 - (--t) * t * t * t;
}

// === ANIMAÇÕES DE TEXTO ===
function initTextAnimations() {
    // Typewriter effect
    const typewriterElements = document.querySelectorAll('[data-typewriter]');
    typewriterElements.forEach(element => {
        const text = element.textContent;
        const speed = parseInt(element.dataset.speed) || 50;
        
        element.textContent = '';
        element.style.borderRight = '2px solid var(--primary-color)';
        
        typeWriter(element, text, speed);
    });

    // Text reveal animation
    const revealElements = document.querySelectorAll('[data-text-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealText(entry.target);
                revealObserver.unobserve(entry.target);
            }
        });
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

function typeWriter(element, text, speed) {
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor após completar
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }
    
    setTimeout(type, 500); // Delay inicial
}

function revealText(element) {
    const text = element.textContent;
    element.innerHTML = '';
    
    const words = text.split(' ');
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.textContent = word + ' ';
        span.style.opacity = '0';
        span.style.transform = 'translateY(20px)';
        span.style.display = 'inline-block';
        span.style.transition = `all ${ANIMATION_CONFIG.duration.medium}ms ${ANIMATION_CONFIG.easing.easeOut}`;
        
        element.appendChild(span);
        
        setTimeout(() => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// === ANIMAÇÕES ESPECIAIS ===

// Animação de pulso para elementos importantes
function pulseElement(element, duration = 1000) {
    element.style.animation = `pulse ${duration}ms ${ANIMATION_CONFIG.easing.easeInOut} infinite`;
}

// Animação de shake para erros
function shakeElement(element, duration = 500) {
    element.style.animation = `shake ${duration}ms ${ANIMATION_CONFIG.easing.easeInOut}`;
    
    setTimeout(() => {
        element.style.animation = '';
    }, duration);
}

// Animação de bounce para sucesso
function bounceElement(element, duration = 600) {
    element.style.animation = `bounce ${duration}ms ${ANIMATION_CONFIG.easing.bounce}`;
    
    setTimeout(() => {
        element.style.animation = '';
    }, duration);
}

// Animação de fade com slide
function slideAndFade(element, direction = 'up', duration = 300) {
    const directions = {
        up: 'translateY(20px)',
        down: 'translateY(-20px)',
        left: 'translateX(20px)',
        right: 'translateX(-20px)'
    };

    element.style.opacity = '0';
    element.style.transform = directions[direction];
    element.style.transition = `all ${duration}ms ${ANIMATION_CONFIG.easing.easeOut}`;
    
    setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'translate(0)';
    }, 10);
}

// Animação de rotação
function rotateElement(element, degrees = 360, duration = 500) {
    element.style.transition = `transform ${duration}ms ${ANIMATION_CONFIG.easing.easeInOut}`;
    element.style.transform = `rotate(${degrees}deg)`;
    
    setTimeout(() => {
        element.style.transform = 'rotate(0deg)';
    }, duration);
}

// === CSS ANIMATIONS (injeta dinamicamente) ===
const animationStyles = `
<style>
/* Animações CSS */
@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
}

@keyframes shake {
    0%, 100% {
        transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
        transform: translateX(-5px);
    }
    20%, 40%, 60%, 80% {
        transform: translateX(5px);
    }
}

@keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
        transform: translateY(0);
    }
    40%, 43% {
        transform: translateY(-15px);
    }
    70% {
        transform: translateY(-7px);
    }
    90% {
        transform: translateY(-3px);
    }
}

@keyframes slideInUp {
    from {
        transform: translateY(100%);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes slideInDown {
    from {
        transform: translateY(-100%);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes slideInLeft {
    from {
        transform: translateX(-100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes zoomIn {
    from {
        transform: scale(0);
        opacity: 0;
    }
    to {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes fadeInUp {
    from {
        transform: translateY(30px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

/* Classes utilitárias para animações */
.animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
}

.animate-slideInUp {
    animation: slideInUp 0.6s ease-out;
}

.animate-slideInDown {
    animation: slideInDown 0.6s ease-out;
}

.animate-slideInLeft {
    animation: slideInLeft 0.6s ease-out;
}

.animate-slideInRight {
    animation: slideInRight 0.6s ease-out;
}

.animate-zoomIn {
    animation: zoomIn 0.5s ease-out;
}

.animate-fadeInUp {
    animation: fadeInUp 0.6s ease-out;
}

/* Animação hover para cards */
.hover-lift {
    transition: all 0.3s ease;
}

.hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

/* Loading spinner personalizado */
.loading-spinner {
    display: inline-block;
    width: 40px;
    height: 40px;
    border: 3px solid var(--gray-light);
    border-radius: 50%;
    border-top-color: var(--primary-color);
    animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Efeito de digitação */
.typewriter {
    overflow: hidden;
    border-right: 2px solid var(--primary-color);
    white-space: nowrap;
    animation: typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite;
}

@keyframes typing {
    from { width: 0; }
    to { width: 100%; }
}

@keyframes blink-caret {
    from, to { border-color: transparent; }
    50% { border-color: var(--primary-color); }
}

/* Animações para elementos in-view */
.floating-card.in-view {
    animation: float 3s ease-in-out infinite;
}

.hero-image.in-view img {
    animation: glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
    from {
        box-shadow: 0 8px 25px rgba(215, 48, 39, 0.3);
    }
    to {
        box-shadow: 0 8px 25px rgba(215, 48, 39, 0.6);
    }
}

/* Prefers reduced motion */
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
</style>
`;

// Injeta os estilos de animação
document.head.insertAdjacentHTML('beforeend', animationStyles);

// === FUNÇÕES EXPORTADAS ===
window.AnimationsLaBonna = {
    pulseElement,
    shakeElement,
    bounceElement,
    slideAndFade,
    rotateElement,
    createRippleEffect,
    animateCounter
};
