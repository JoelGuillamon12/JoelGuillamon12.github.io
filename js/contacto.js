// ============================================
// CONTACTO - Mapa Interactivo con Leaflet
// ============================================

/**
 * Coordenadas de la empresa (Gran Vía, Madrid)
 */
const companyLocation = {
    lat: 40.4200,
    lng: -3.7050,
    name: 'WebDev Pro',
    address: 'Calle Gran Vía, 123, 28013 Madrid, España'
};

/**
 * Variable global para el mapa
 */
let map;
let companyMarker;
let userMarker;
let routeLayer;

/**
 * Inicializar mapa al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página de contacto inicializada');
    initMap();
    initRouteCalculation();
});

/**
 * Inicializar mapa de Leaflet con OpenStreetMap
 */
function initMap() {
    try {
        // Crear mapa centrado en la ubicación de la empresa
        map = L.map('map').setView([companyLocation.lat, companyLocation.lng], 15);
        
        // Agregar capa de OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);
        
        // Crear icono personalizado para la empresa
        const companyIcon = L.divIcon({
            className: 'custom-marker',
            html: '<div style="background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; width: 40px; height: 40px; border-radius: 50% 50% 50% 0; display: flex; align-items: center; justify-content: center; font-size: 20px; transform: rotate(-45deg); box-shadow: 0 4px 10px rgba(0,0,0,0.3);"><span style="transform: rotate(45deg);">💻</span></div>',
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        // Agregar marcador de la empresa
        companyMarker = L.marker([companyLocation.lat, companyLocation.lng], {
            icon: companyIcon
        }).addTo(map);
        
        // Agregar popup al marcador
        companyMarker.bindPopup(`
            <div style="text-align: center; padding: 10px;">
                <h3 style="margin: 0 0 10px 0; color: #2563eb; font-size: 1.2rem;">
                    ${companyLocation.name}
                </h3>
                <p style="margin: 0; line-height: 1.6;">
                    📍 ${companyLocation.address}
                </p>
                <p style="margin: 10px 0 0 0;">
                    <a href="https://www.google.com/maps/dir/?api=1&destination=${companyLocation.lat},${companyLocation.lng}" 
                       target="_blank" 
                       rel="noopener"
                       style="color: #2563eb; text-decoration: none; font-weight: 600;">
                        🗺️ Abrir en Google Maps
                    </a>
                </p>
            </div>
        `).openPopup();
        
        // Agregar círculo alrededor de la ubicación
        L.circle([companyLocation.lat, companyLocation.lng], {
            color: '#2563eb',
            fillColor: '#2563eb',
            fillOpacity: 0.1,
            radius: 200
        }).addTo(map);
        
        console.log('Mapa inicializado correctamente');
        
    } catch (error) {
        console.error('Error al inicializar el mapa:', error);
        document.getElementById('map').innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #ef4444;">
                <p>⚠️ Error al cargar el mapa. Por favor, recarga la página.</p>
            </div>
        `;
    }
}

/**
 * Inicializar cálculo de ruta
 */
function initRouteCalculation() {
    const calculateBtn = document.getElementById('calculateRoute');
    const userLocationInput = document.getElementById('userLocation');
    
    if (!calculateBtn || !userLocationInput) {
        console.error('Elementos de ruta no encontrados');
        return;
    }
    
    // Calcular ruta al hacer clic en el botón
    calculateBtn.addEventListener('click', function() {
        const userAddress = userLocationInput.value.trim();
        
        if (userAddress === '') {
            alert('⚠️ Por favor, introduce tu dirección.');
            userLocationInput.focus();
            return;
        }
        
        calculateRoute(userAddress);
    });
    
    // Calcular ruta al presionar Enter
    userLocationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateBtn.click();
        }
    });
}

/**
 * Calcular ruta desde la ubicación del usuario
 * @param {string} userAddress - Dirección del usuario
 */
async function calculateRoute(userAddress) {
    try {
        console.log('Calculando ruta desde:', userAddress);
        
        // Mostrar mensaje de carga
        const calculateBtn = document.getElementById('calculateRoute');
        const originalText = calculateBtn.textContent;
        calculateBtn.textContent = '⏳ Calculando...';
        calculateBtn.disabled = true;
        
        // Geocodificar la dirección del usuario usando Nominatim (OpenStreetMap)
        const geocodeUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(userAddress)}&limit=1`;
        
        const response = await fetch(geocodeUrl);
        const data = await response.json();
        
        if (data.length === 0) {
            throw new Error('No se pudo encontrar la dirección');
        }
        
        const userLat = parseFloat(data[0].lat);
        const userLng = parseFloat(data[0].lon);
        
        console.log('Ubicación del usuario:', userLat, userLng);
        
        // Eliminar marcador de usuario anterior si existe
        if (userMarker) {
            map.removeLayer(userMarker);
        }
        
        // Eliminar ruta anterior si existe
        if (routeLayer) {
            map.removeLayer(routeLayer);
        }
        
        // Crear icono para el usuario
        const userIcon = L.divIcon({
            className: 'custom-marker',
            html: '<div style="background: #10b981; color: white; width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">📍</div>',
            iconSize: [35, 35],
            iconAnchor: [17, 35]
        });
        
        // Agregar marcador del usuario
        userMarker = L.marker([userLat, userLng], {
            icon: userIcon
        }).addTo(map);
        
        userMarker.bindPopup(`
            <div style="text-align: center; padding: 10px;">
                <h3 style="margin: 0 0 10px 0; color: #10b981; font-size: 1.1rem;">
                    Tu ubicación
                </h3>
                <p style="margin: 0;">
                    📍 ${data[0].display_name}
                </p>
            </div>
        `).openPopup();
        
        // Obtener ruta usando OSRM (Open Source Routing Machine)
        const routeUrl = `https://router.project-osrm.org/route/v1/driving/${userLng},${userLat};${companyLocation.lng},${companyLocation.lat}?overview=full&geometries=geojson`;
        
        const routeResponse = await fetch(routeUrl);
        const routeData = await routeResponse.json();
        
        if (routeData.code !== 'Ok') {
            throw new Error('No se pudo calcular la ruta');
        }
        
        // Obtener coordenadas de la ruta
        const routeCoordinates = routeData.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
        
        // Dibujar la ruta en el mapa
        routeLayer = L.polyline(routeCoordinates, {
            color: '#2563eb',
            weight: 5,
            opacity: 0.7,
            lineJoin: 'round'
        }).addTo(map);
        
        // Ajustar el mapa para mostrar toda la ruta
        const bounds = L.latLngBounds([
            [userLat, userLng],
            [companyLocation.lat, companyLocation.lng]
        ]);
        map.fitBounds(bounds, { padding: [50, 50] });
        
        // Calcular distancia y duración
        const distance = (routeData.routes[0].distance / 1000).toFixed(2); // km
        const duration = Math.round(routeData.routes[0].duration / 60); // minutos
        
        // Mostrar información de la ruta
        alert(`✅ Ruta calculada correctamente!\n\n📏 Distancia: ${distance} km\n⏱️ Tiempo estimado: ${duration} minutos\n\nLa ruta se ha dibujado en el mapa.`);
        
        console.log(`Ruta calculada: ${distance} km, ${duration} minutos`);
        
        // Restaurar botón
        calculateBtn.textContent = originalText;
        calculateBtn.disabled = false;
        
    } catch (error) {
        console.error('Error al calcular la ruta:', error);
        alert(`⚠️ Error al calcular la ruta: ${error.message}\n\nPor favor, verifica la dirección e intenta nuevamente.`);
        
        // Restaurar botón
        const calculateBtn = document.getElementById('calculateRoute');
        calculateBtn.textContent = '🗺️ Calcular Ruta';
        calculateBtn.disabled = false;
    }
}

/**
 * Obtener ubicación actual del usuario (opcional)
 * Esta función puede ser llamada para usar la geolocalización del navegador
 */
function getUserCurrentLocation() {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                console.log('Ubicación actual del usuario:', userLat, userLng);
                
                // Aquí se puede usar la ubicación para calcular la ruta automáticamente
                // calculateRouteFromCoords(userLat, userLng);
            },
            function(error) {
                console.error('Error al obtener ubicación:', error);
            }
        );
    } else {
        console.log('Geolocalización no disponible');
    }
}