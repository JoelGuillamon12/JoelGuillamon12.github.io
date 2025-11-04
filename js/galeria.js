// ============================================
// GALERÍA DINÁMICA - JavaScript
// ============================================

/**
 * Array de imágenes para la galería
 * En un proyecto real, estas imágenes se cargarían desde una API o base de datos
 */
const galleryImages = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=600&fit=crop',
        alt: 'Proyecto E-commerce Moderno',
        title: 'E-commerce Moderno'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=600&fit=crop',
        alt: 'Dashboard Empresarial',
        title: 'Dashboard Empresarial'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=600&fit=crop',
        alt: 'Aplicación Web Responsive',
        title: 'App Web Responsive'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=600&fit=crop',
        alt: 'Portfolio Creativo',
        title: 'Portfolio Creativo'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=600&fit=crop',
        alt: 'Landing Page Corporativa',
        title: 'Landing Page Corporativa'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=600&h=600&fit=crop',
        alt: 'Plataforma Educativa',
        title: 'Plataforma Educativa'
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=600&fit=crop',
        alt: 'Blog Profesional',
        title: 'Blog Profesional'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=600&h=600&fit=crop',
        alt: 'Sistema de Reservas',
        title: 'Sistema de Reservas'
    },
    {
        id: 9,
        src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=600&fit=crop',
        alt: 'CRM Personalizado',
        title: 'CRM Personalizado'
    }
];

/**
 * Inicializar galería al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Galería inicializada');
    loadGallery();
    initModal();
});

/**
 * Cargar imágenes en la galería
 */
function loadGallery() {
    const galleryContainer = document.getElementById('galleryContainer');
    
    if (!galleryContainer) {
        console.error('Contenedor de galería no encontrado');
        return;
    }
    
    // Limpiar contenedor
    galleryContainer.innerHTML = '';
    
    // Crear elementos de galería
    galleryImages.forEach((image, index) => {
        const galleryItem = createGalleryItem(image, index);
        galleryContainer.appendChild(galleryItem);
    });
    
    console.log(`${galleryImages.length} imágenes cargadas en la galería`);
}

/**
 * Crear elemento de galería
 * @param {Object} image - Datos de la imagen
 * @param {number} index - Índice para animación
 * @returns {HTMLElement} - Elemento de galería
 */
function createGalleryItem(image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item fade-in';
    item.style.animationDelay = `${index * 0.05}s`;
    item.dataset.imageId = image.id;
    
    // Crear imagen
    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt;
    img.loading = 'lazy';
    
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';
    overlay.innerHTML = '<span>🔍</span>';
    
    // Agregar elementos al item
    item.appendChild(img);
    item.appendChild(overlay);
    
    // Agregar evento de clic para abrir modal
    item.addEventListener('click', function() {
        openModal(image);
    });
    
    // Efecto de hover mejorado
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    return item;
}

/**
 * Inicializar modal de imágenes
 */
function initModal() {
    const modal = document.getElementById('imageModal');
    const modalClose = document.getElementById('modalClose');
    
    if (!modal || !modalClose) {
        console.error('Elementos del modal no encontrados');
        return;
    }
    
    // Cerrar modal al hacer clic en la X
    modalClose.addEventListener('click', closeModal);
    
    // Cerrar modal al hacer clic fuera de la imagen
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con la tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * Abrir modal con imagen
 * @param {Object} image - Datos de la imagen
 */
function openModal(image) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    if (!modal || !modalImage) {
        console.error('Elementos del modal no encontrados');
        return;
    }
    
    // Establecer imagen
    modalImage.src = image.src;
    modalImage.alt = image.alt;
    
    // Mostrar modal con animación
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevenir scroll del body
    
    // Animación de entrada
    modalImage.style.opacity = '0';
    modalImage.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        modalImage.style.transition = 'all 0.3s ease';
        modalImage.style.opacity = '1';
        modalImage.style.transform = 'scale(1)';
    }, 10);
    
    console.log(`Modal abierto con imagen: ${image.title}`);
}

/**
 * Cerrar modal
 */
function closeModal() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    if (!modal || !modalImage) return;
    
    // Animación de salida
    modalImage.style.opacity = '0';
    modalImage.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restaurar scroll del body
        modalImage.src = '';
    }, 300);
    
    console.log('Modal cerrado');
}

/**
 * Filtrar galería por categoría (función adicional)
 * Esta función puede ser utilizada si se implementan filtros en el futuro
 * @param {string} category - Categoría a filtrar
 */
function filterGallery(category) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            item.classList.add('fade-in');
        } else {
            item.style.display = 'none';
        }
    });
    
    console.log(`Galería filtrada por: ${category}`);
}

/**
 * Lazy loading de imágenes (optimización adicional)
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    // Observar imágenes cuando se agreguen al DOM
    const observeImages = () => {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    };
    
    // Llamar después de cargar la galería
    setTimeout(observeImages, 100);
}