# TODO - Sitio Web Trabajo Final JavaScript

## Estructura del Proyecto
```
/workspace/html_template/
├── index.html (página de inicio)
├── galeria.html (página de galería)
├── presupuesto.html (página de presupuesto)
├── contacto.html (página de contacto)
├── css/
│   └── style.css (estilos principales)
├── js/
│   ├── script.js (funciones generales)
│   ├── galeria.js (lógica de galería)
│   ├── presupuesto.js (validación y cálculo)
│   └── contacto.js (mapa interactivo)
├── data/
│   └── noticias.json (noticias para cargar con Ajax)
└── images/
    └── (imágenes de la galería y logos)
```

## Tareas a Completar

### 1. Estructura Base y Estilos (style.css)
- [ ] Crear estructura de carpetas
- [ ] Diseñar barra de navegación fija con resaltado
- [ ] Crear footer con redes sociales, dirección y aviso legal
- [ ] Aplicar paleta de colores moderna
- [ ] Hacer diseño responsive

### 2. Página de Inicio (index.html) - 2 puntos
- [ ] Crear estructura HTML5 semántica
- [ ] Incluir 4 secciones mínimo (hero, servicios, noticias, sobre nosotros)
- [ ] Implementar carga de noticias desde JSON con Ajax
- [ ] Agregar animaciones y efectos visuales

### 3. Página de Galería (galeria.html) - 1 punto
- [ ] Crear galería dinámica con JavaScript
- [ ] Implementar lightbox o modal para imágenes
- [ ] Agregar efectos de hover y transiciones

### 4. Página de Presupuesto (presupuesto.html) - 3 puntos
- [ ] Crear formulario de datos de contacto con validación:
  - Nombre: solo letras, máx 15 caracteres
  - Apellidos: solo letras, máx 40 caracteres
  - Teléfono: solo números, 9 dígitos
  - Email: formato válido
- [ ] Crear sección de presupuesto:
  - Select de productos con precios
  - Input numérico para plazo (con descuento)
  - Checkboxes para extras
  - Campo de presupuesto que se actualiza dinámicamente
  - Checkbox de condiciones y botón enviar
- [ ] Implementar cálculo automático sin recargar página

### 5. Página de Contacto (contacto.html) - 1 punto
- [ ] Integrar mapa con Leaflet (OpenStreetMaps)
- [ ] Mostrar ubicación de la empresa
- [ ] Agregar datos de contacto
- [ ] Implementar cálculo de ruta

### 6. JavaScript
- [ ] script.js: funciones generales, carga de noticias
- [ ] galeria.js: lógica de galería dinámica
- [ ] presupuesto.js: validación y cálculo de presupuesto
- [ ] contacto.js: integración de mapa

### 7. Datos
- [ ] Crear noticias.json con estructura de noticias

### 8. Validación y Finalización - 1 punto
- [ ] Validar HTML5 en W3C Validator
- [ ] Agregar comentarios en código
- [ ] Verificar estructura de carpetas
- [ ] Pruebas finales