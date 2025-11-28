/* ===================================
   AJ-TECH Website - JavaScript
   Fonctionnalités: Navigation, Multilingue, Animations
   =================================== */

// ===================================
// VARIABLES GLOBALES
// ===================================
let currentLang = 'fr'; // Langue par défaut

// ===================================
// MENU MOBILE TOGGLE
// ===================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Fermer le menu en cliquant sur un lien
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
    });
});

// ===================================
// NAVIGATION ACTIVE STATE
// ===================================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// CHANGEMENT DE LANGUE
// ===================================
const langButtons = document.querySelectorAll('.lang-btn');

function changeLanguage(lang) {
    currentLang = lang;
    
    // Changer l'attribut lang du HTML
    document.documentElement.lang = lang;
    
    // Sélectionner tous les éléments avec des attributs data-lang
    const elements = document.querySelectorAll('[data-fr]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            // Si c'est un input ou textarea, changer le placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else {
                // Sinon, changer le textContent
                element.textContent = text;
            }
        }
    });
    
    // Mettre à jour les options du select
    updateSelectOptions(lang);
    
    // Sauvegarder la langue dans localStorage
    try {
        localStorage.setItem('ajtech-lang', lang);
    } catch (e) {
        console.log('localStorage non disponible');
    }
    
    // Animation de changement
    document.body.style.opacity = '0.8';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 200);
}

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        langButtons.forEach(b => b.classList.remove('active'));
        
        // Ajouter la classe active au bouton cliqué
        btn.classList.add('active');
        
        // Récupérer la langue sélectionnée
        const selectedLang = btn.getAttribute('data-lang');
        changeLanguage(selectedLang);
    });
});

// ===================================
// CHARGER LA LANGUE SAUVEGARDÉE
// ===================================
window.addEventListener('DOMContentLoaded', () => {
    let savedLang = 'fr';
    
    try {
        savedLang = localStorage.getItem('ajtech-lang') || 'fr';
    } catch (e) {
        console.log('localStorage non disponible');
    }
    
    currentLang = savedLang;
    
    // Activer le bon bouton de langue
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === savedLang) {
            btn.classList.add('active');
        }
    });
    
    // Appliquer la langue
    changeLanguage(savedLang);
});

// ===================================
// SMOOTH SCROLL
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// HEADER SCROLL EFFECT
// ===================================
const header = document.querySelector('.header');
let lastScroll = 0;

if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            return;
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scroll Down - Hide Header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll Up - Show Header
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        }

        lastScroll = currentScroll;
    });
}

// ===================================
// ANIMATIONS AU SCROLL (Fade In)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les cartes de projets
window.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const statItems = document.querySelectorAll('.stat-item');
    const contactItems = document.querySelectorAll('.contact-item');

    // Ajouter l'animation initiale
    const allItems = [...projectCards, ...statItems, ...contactItems];
    allItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        item.style.transitionDelay = `${index * 0.1}s`;
        
        observer.observe(item);
    });
});

// ===================================
// COMPTEUR ANIMÉ POUR LES STATS
// ===================================
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (target === 13 ? '+' : target === 100 ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (target === 13 ? '+' : target === 100 ? '%' : '');
        }
    }, 16);
}

// Observer pour démarrer les compteurs
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector('h3');
            if (h3) {
                const text = h3.textContent;
                
                if (text.includes('13')) {
                    animateCounter(h3, 13, 2000);
                } else if (text.includes('100')) {
                    animateCounter(h3, 100, 2000);
                } else if (text.includes('2025')) {
                    h3.textContent = '2025';
                }
            }
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

window.addEventListener('DOMContentLoaded', () => {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => statsObserver.observe(item));
});

// ===================================
// GESTION DES ERREURS D'IMAGES
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn(`Image non trouvée: ${this.src}`);
            this.style.display = 'none';
            
            const placeholder = document.createElement('div');
            placeholder.style.width = this.width || '100px';
            placeholder.style.height = this.height || '100px';
            placeholder.style.background = 'linear-gradient(135deg, #004D7A, #E31E24)';
            placeholder.style.borderRadius = '10px';
            placeholder.style.display = 'flex';
            placeholder.style.alignItems = 'center';
            placeholder.style.justifyContent = 'center';
            placeholder.style.color = 'white';
            placeholder.style.fontWeight = 'bold';
            placeholder.innerHTML = 'AJ-TECH';
            
            this.parentNode.insertBefore(placeholder, this);
        });
    });
});

// ===================================
// ANIMATION DES BOUTONS (RIPPLE)
// ===================================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function(e) {
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.width = ripple.style.height = '0';
        ripple.style.left = e.offsetX + 'px';
        ripple.style.top = e.offsetY + 'px';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Ajouter l'animation CSS pour le ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// GESTION DU FORMULAIRE DE CONTACT
// ===================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Animation du bouton pendant l'envoi
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;
        
        const loadingText = currentLang === 'fr' ? 'Envoi en cours...' : 
                           currentLang === 'en' ? 'Sending...' : 
                           currentLang === 'ht' ? 'Ap voye...' : 
                           'Enviando...';
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + loadingText;
        submitBtn.disabled = true;
        
        // Simuler l'envoi
        setTimeout(() => {
            // Construction du message WhatsApp
            const whatsappMessage = `*Nouveau message de contact AJ-TECH*
            
*Nom:* ${formData.name}
*Email:* ${formData.email}
${formData.phone ? `*Téléphone:* ${formData.phone}` : ''}
*Sujet:* ${formData.subject}

*Message:*
${formData.message}`;
            
            // Encoder le message pour WhatsApp
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappURL = `https://wa.me/50937142870?text=${encodedMessage}`;
            
            // Ouvrir WhatsApp dans un nouvel onglet
            window.open(whatsappURL, '_blank');
            
            // Afficher le message de succès
            const successText = currentLang === 'fr' ? '✅ Message envoyé avec succès ! Vous allez être redirigé vers WhatsApp.' : 
                              currentLang === 'en' ? '✅ Message sent successfully! You will be redirected to WhatsApp.' :
                              currentLang === 'ht' ? '✅ Mesaj voye avèk siksè! W ap redirije nan WhatsApp.' :
                              '✅ ¡Mensaje enviado con éxito! Serás redirigido a WhatsApp.';
            
            if (formMessage) {
                formMessage.className = 'form-message success';
                formMessage.textContent = successText;
            }
            
            // Réinitialiser le formulaire
            contactForm.reset();
            
            // Restaurer le bouton
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Masquer le message après 5 secondes
            setTimeout(() => {
                if (formMessage) {
                    formMessage.style.display = 'none';
                }
            }, 5000);
            
        }, 1500);
    });
}

// Validation en temps réel de l'email
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.value) && this.value !== '') {
            this.style.borderColor = '#E31E24';
        } else {
            this.style.borderColor = '#E0E0E0';
        }
    });
}

// Mise à jour des options du select lors du changement de langue
function updateSelectOptions(lang) {
    const selectOptions = document.querySelectorAll('#subject option');
    selectOptions.forEach(option => {
        const text = option.getAttribute(`data-${lang}`);
        if (text) {
            option.textContent = text;
        }
    });
}

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🚀 AJ-TECH Website', 'color: #004D7A; font-size: 24px; font-weight: bold;');
console.log('%cDéveloppé par AJ-TECH.JG', 'color: #E31E24; font-size: 14px;');
console.log('%c© 2025 - Association des Jeunes Techniciens Haïtiens', 'color: #666; font-size: 12px;');

// ===================================
// PERFORMANCE MONITORING
// ===================================
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`⚡ Page chargée en ${loadTime}ms`);
});