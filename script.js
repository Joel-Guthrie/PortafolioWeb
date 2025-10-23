// ============================================
// MENU HAMBURGUESA
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(8px, 8px)' 
        : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(8px, -8px)' 
        : 'none';
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    });
});

// ============================================
// SMOOTH SCROLL PROFESIONAL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// NAVBAR CON EFECTO GLASSMORPHISM
// ============================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(26, 29, 41, 0.85)';
        navbar.style.backdropFilter = 'blur(15px)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'var(--secondary-color)';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
    
    // Ocultar/mostrar navbar al hacer scroll
    if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// ANIMACIONES DE ENTRADA CON INTERSECTION OBSERVER
// ============================================
const fadeInOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.classList.add('animated');
            }, index * 100);
        }
    });
}, fadeInOptions);

// Aplicar animaciones a diferentes elementos
document.querySelectorAll('.service-card, .project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px) scale(0.95)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    fadeInObserver.observe(el);
});

// ============================================
// ANIMACIÓN STAGGERED PARA STATS
// ============================================
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting && !entry.target.classList.contains('stat-animated')) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) rotateX(0)';
                entry.target.classList.add('stat-animated');
                
                // Animar número
                const statNumber = entry.target.querySelector('h3');
                const text = statNumber.textContent;
                const number = parseInt(text);
                const suffix = text.replace(number, '');
                
                animateCounter(statNumber, 0, number, 2000, suffix);
            }, index * 150);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) rotateX(15deg)';
    card.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    statsObserver.observe(card);
});

// ============================================
// CONTADOR ANIMADO PROFESIONAL
// ============================================
function animateCounter(element, start, end, duration, suffix = '') {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const value = Math.floor(easeOutQuart * (end - start) + start);
        element.textContent = value + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ============================================
// ANIMACIÓN TIMELINE
// ============================================
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting && !entry.target.classList.contains('timeline-animated')) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                entry.target.classList.add('timeline-animated');
                
                // Animar el punto
                const dot = entry.target.querySelector('.timeline-dot');
                if (dot) {
                    dot.style.animation = 'pulse 1.5s ease-in-out';
                }
            }, index * 200);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    timelineObserver.observe(item);
});

// ============================================
// EFECTO PARALLAX SUAVE EN HERO
// ============================================
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero-content');
            const heroImage = document.querySelector('.hero-image');
            
            if (hero && scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.4}px)`;
                hero.style.opacity = `${1 - scrolled / 700}`;
            }
            
            if (heroImage && scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${scrolled * 0.2}px) scale(${1 - scrolled / 3000})`;
            }
            
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================
// EFECTO DE ESCRITURA TYPEWRITER
// ============================================
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '3px solid var(--primary-color)';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 120);
        } else {
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 500);
        }
    };
    
    setTimeout(typeWriter, 800);
}

// ============================================
// HOVER 3D EFFECT EN CARDS
// ============================================
document.querySelectorAll('.service-card, .project-card, .stat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// ============================================
// ANIMACIÓN DE SKILL BARS
// ============================================
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('skills-animated')) {
            const items = entry.target.querySelectorAll('.skill-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 100);
            });
            entry.target.classList.add('skills-animated');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(category => {
    category.querySelectorAll('.skill-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
    skillsObserver.observe(category);
});

// ============================================
// PARTÍCULAS FLOTANTES DE FONDO
// ============================================
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.id = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    document.body.insertBefore(particlesContainer, document.body.firstChild);
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => createParticle(particlesContainer), i * 300);
    }
    
    setInterval(() => createParticle(particlesContainer), 3000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 1;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: var(--primary-color);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: -10px;
        opacity: ${Math.random() * 0.5 + 0.2};
        box-shadow: 0 0 ${size * 2}px var(--primary-color);
    `;
    
    container.appendChild(particle);
    
    const duration = Math.random() * 8000 + 5000;
    const endX = (Math.random() - 0.5) * 200;
    
    particle.animate([
        { 
            transform: 'translateY(0) translateX(0) scale(1)',
            opacity: particle.style.opacity 
        },
        { 
            transform: `translateY(${window.innerHeight + 20}px) translateX(${endX}px) scale(0)`,
            opacity: 0 
        }
    ], {
        duration: duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => particle.remove();
}

// ============================================
// FORMULARIO CON VALIDACIÓN Y ANIMACIÓN
// ============================================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
            input.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const button = contactForm.querySelector('.btn-primary');
        const originalText = button.textContent;
        
        button.textContent = 'Enviando...';
        button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = '✓ Enviado';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = 'var(--accent-gradient)';
                button.disabled = false;
                contactForm.reset();
                
                showNotification('¡Mensaje enviado! Me pondré en contacto contigo pronto.');
            }, 2000);
        }, 1500);
    });
}

// ============================================
// SISTEMA DE NOTIFICACIONES
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--accent-gradient);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(255, 107, 53, 0.4);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ============================================
// BOTONES DE ACCIÓN
// ============================================
document.querySelectorAll('.project-link').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Redirigiendo al proyecto...');
    });
});

const btnPrimary = document.querySelector('.hero-buttons .btn-primary');
if (btnPrimary) {
    btnPrimary.addEventListener('click', () => {
        document.querySelector('#contacto').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    });
}

const btnSecondary = document.querySelector('.hero-buttons .btn-secondary');
if (btnSecondary) {
    btnSecondary.addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        if (!jsPDF) {
            alert('Error al cargar el generador de PDF');
            return;
        }

        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const darkBg = [15, 17, 23];
        const primary = [255, 107, 53];
        const textPrimary = [255, 255, 255];
        const textSecondary = [160, 160, 160];

        // Fondo oscuro
        doc.setFillColor(...darkBg);
        doc.rect(0, 0, 210, 297, 'F');
        doc.setFontSize(14);
        doc.text('Email: joel.guthrie@example.com', 20, 45);
        doc.text('Tel: +54 11 1234-5678', 20, 55);
        doc.text('Ubicación: Buenos Aires, Argentina', 20, 65);

        doc.setFontSize(16);
        doc.text('Experiencia', 20, 80);
        doc.setFontSize(12);
        doc.text('- Desarrollador de Sistemas (2023 - Presente)', 25, 90);
        doc.text('- Administrador de Bases de Datos (2023 - 2024)', 25, 100);

        y += 12;
        doc.setFontSize(16);
        doc.setTextColor(...textPrimary);
        doc.setFont('helvetica', 'normal');
        doc.text('Desarrollador de Software', 20, y);

        y += 18;
        doc.setFontSize(12);
        doc.setTextColor(...primary);
        doc.text('Email', 20, y);
        doc.setTextColor(...textSecondary);
        doc.text('joel.guthrie@example.com', 45, y);

        y += 8;
        doc.setTextColor(...primary);
        doc.text('Tel', 20, y);
        doc.setTextColor(...textSecondary);
        doc.text('+54 11 1234-5678', 45, y);

        y += 8;
        doc.setTextColor(...primary);
        doc.text('Ubicación', 20, y);
        doc.setTextColor(...textSecondary);
        doc.text('Buenos Aires, Argentina', 45, y);

        // Experiencia
        y += 16;
        doc.setTextColor(...primary);
        doc.setFontSize(16);
        doc.text('Experiencia', 20, y);

        y += 10;
        doc.setTextColor(...textPrimary);
        doc.setFontSize(12);
        doc.circle(22, y - 3, 1, 'F');
        doc.text('Desarrollador de Sistemas (2023 - Presente)', 25, y);

        y += 8;
        doc.circle(22, y - 3, 1, 'F');
        doc.text('Administrador de Bases de Datos (2023 - 2024)', 25, y);

        // Habilidades
        y += 14;
        doc.setTextColor(...primary);
        doc.setFontSize(16);
        doc.text('Habilidades', 20, y);

        y += 10;
        doc.setTextColor(...textSecondary);
        const skills = 'Python · JavaScript · SQL · PostgreSQL · Django · Git · Docker · Linux';
        doc.text(skills, 25, y, { maxWidth: 165 });

        doc.save('Joel_Guthrie_CV.pdf');
    });
}

// ============================================
// ANIMACIONES CSS ADICIONALES
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 var(--primary-color); }
        50% { transform: scale(1.3); box-shadow: 0 0 0 10px transparent; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
    
    .profile-circle {
        animation: float 6s ease-in-out infinite;
    }
    
    .service-icon, .project-icon {
        transition: transform 0.3s ease;
    }
    
    .service-card:hover .service-icon,
    .project-card:hover .project-icon {
        transform: scale(1.1) rotate(5deg);
    }
`;
document.head.appendChild(style);

// ============================================
// INICIALIZAR PARTÍCULAS
// ============================================
createParticles();

console.log('🚀 Portafolio de Joel Guthrie cargado con animaciones profesionales!');