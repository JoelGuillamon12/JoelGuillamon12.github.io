// ============================================
// SCRIPT PRINCIPAL - Funciones generales
// ============================================

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('WebDev Pro - Sitio web cargado correctamente');
    
    // Inicializar menú móvil
    initMobileMenu();
    
    // Inicializar scroll de navbar
    initNavbarScroll();
    
    // Cargar noticias si estamos en index.html
    if (document.getElementById('newsContainer')) {
        loadNews();
    }
    
    // Animaciones de scroll
    initScrollAnimations();
});

/**
 * Menú móvil hamburguesa
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animar el icono hamburguesa
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(10px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-10px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });
        
        // Cerrar menú al hacer clic en un enlace
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '';
                });
            });
        });
    }
}

/**
 * Efecto de scroll en la barra de navegación
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

/**
 * Cargar noticias desde archivo JSON usando Ajax
 */
function loadNews() {
    const newsContainer = document.getElementById('newsContainer');
    
    if (!newsContainer) return;
    
    // Crear objeto XMLHttpRequest
    const xhr = new XMLHttpRequest();
    
    // Configurar la petición
    xhr.open('GET', './data/noticias.json', true);
    
    // Definir qué hacer cuando se reciba la respuesta
    xhr.onload = function() {
        if (xhr.status === 200) {
            try {
                // Parsear el JSON
                const data = JSON.parse(xhr.responseText);
                
                // Limpiar el contenedor
                newsContainer.innerHTML = '';
                
                // Crear las tarjetas de noticias
                data.noticias.forEach((noticia, index) => {
                    const newsCard = createNewsCard(noticia, index);
                    newsContainer.appendChild(newsCard);
                });
                
                console.log('Noticias cargadas correctamente');
            } catch (error) {
                console.error('Error al parsear JSON:', error);
                newsContainer.innerHTML = '<p class="news-loading">Error al cargar las noticias</p>';
            }
        } else {
            console.error('Error al cargar noticias:', xhr.status);
            newsContainer.innerHTML = '<p class="news-loading">Error al cargar las noticias</p>';
        }
    };
    
    // Manejar errores de red
    xhr.onerror = function() {
        console.error('Error de red al cargar noticias');
        newsContainer.innerHTML = '<p class="news-loading">Error de conexión</p>';
    };
    
    // Enviar la petición
    xhr.send();
}

/**
 * Crear tarjeta de noticia
 * @param {Object} noticia - Datos de la noticia
 * @param {number} index - Índice para animación
 * @returns {HTMLElement} - Elemento de tarjeta de noticia
 */
function createNewsCard(noticia, index) {
    const card = document.createElement('div');
    card.className = 'news-card fade-in';
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Formatear fecha
    const fecha = new Date(noticia.fecha);
    const fechaFormateada = fecha.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <img src="${noticia.imagen}" alt="${noticia.titulo}" class="news-image" loading="lazy">
        <div class="news-content">
            <p class="news-date">${fechaFormateada}</p>
            <h3>${noticia.titulo}</h3>
            <p>${noticia.descripcion}</p>
        </div>
    `;
    
    return card;
}

/**
 * Animaciones al hacer scroll
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos con clase fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Función auxiliar para formatear números como moneda
 * @param {number} amount - Cantidad a formatear
 * @returns {string} - Cantidad formateada
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

/**
 * Smooth scroll para enlaces internos
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});