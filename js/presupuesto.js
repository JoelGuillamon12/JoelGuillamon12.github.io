// ============================================
// PRESUPUESTO - Validación y Cálculo Dinámico
// ============================================

/**
 * Variables globales
 */
let budgetData = {
    producto: 0,
    plazo: 3,
    extras: 0,
    descuento: 0,
    total: 0
};

/**
 * Inicializar formulario al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Formulario de presupuesto inicializado');
    
    // Inicializar validación en tiempo real
    initRealTimeValidation();
    
    // Inicializar cálculo de presupuesto
    initBudgetCalculation();
    
    // Inicializar envío de formulario
    initFormSubmit();
    
    // Inicializar reset de formulario
    initFormReset();
});

/**
 * Validación en tiempo real de campos
 */
function initRealTimeValidation() {
    // Validar nombre
    const nombreInput = document.getElementById('nombre');
    nombreInput.addEventListener('input', function() {
        validateNombre(this);
    });
    nombreInput.addEventListener('blur', function() {
        validateNombre(this);
    });
    
    // Validar apellidos
    const apellidosInput = document.getElementById('apellidos');
    apellidosInput.addEventListener('input', function() {
        validateApellidos(this);
    });
    apellidosInput.addEventListener('blur', function() {
        validateApellidos(this);
    });
    
    // Validar teléfono
    const telefonoInput = document.getElementById('telefono');
    telefonoInput.addEventListener('input', function() {
        // Solo permitir números
        this.value = this.value.replace(/[^0-9]/g, '');
        validateTelefono(this);
    });
    telefonoInput.addEventListener('blur', function() {
        validateTelefono(this);
    });
    
    // Validar email
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('input', function() {
        validateEmail(this);
    });
    emailInput.addEventListener('blur', function() {
        validateEmail(this);
    });
}

/**
 * Validar campo nombre
 * @param {HTMLElement} input - Campo de entrada
 * @returns {boolean} - True si es válido
 */
function validateNombre(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('errorNombre');
    
    // Expresión regular: solo letras y espacios, máximo 15 caracteres
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,15}$/;
    
    if (value === '') {
        input.classList.remove('success', 'error');
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!regex.test(value)) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.classList.add('show');
        return false;
    }
    
    input.classList.add('success');
    input.classList.remove('error');
    errorElement.classList.remove('show');
    return true;
}

/**
 * Validar campo apellidos
 * @param {HTMLElement} input - Campo de entrada
 * @returns {boolean} - True si es válido
 */
function validateApellidos(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('errorApellidos');
    
    // Expresión regular: solo letras y espacios, máximo 40 caracteres
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,40}$/;
    
    if (value === '') {
        input.classList.remove('success', 'error');
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!regex.test(value)) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.classList.add('show');
        return false;
    }
    
    input.classList.add('success');
    input.classList.remove('error');
    errorElement.classList.remove('show');
    return true;
}

/**
 * Validar campo teléfono
 * @param {HTMLElement} input - Campo de entrada
 * @returns {boolean} - True si es válido
 */
function validateTelefono(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('errorTelefono');
    
    // Expresión regular: exactamente 9 dígitos
    const regex = /^[0-9]{9}$/;
    
    if (value === '') {
        input.classList.remove('success', 'error');
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!regex.test(value)) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.classList.add('show');
        return false;
    }
    
    input.classList.add('success');
    input.classList.remove('error');
    errorElement.classList.remove('show');
    return true;
}

/**
 * Validar campo email
 * @param {HTMLElement} input - Campo de entrada
 * @returns {boolean} - True si es válido
 */
function validateEmail(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById('errorEmail');
    
    // Expresión regular para email
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (value === '') {
        input.classList.remove('success', 'error');
        errorElement.classList.remove('show');
        return false;
    }
    
    if (!regex.test(value)) {
        input.classList.add('error');
        input.classList.remove('success');
        errorElement.classList.add('show');
        return false;
    }
    
    input.classList.add('success');
    input.classList.remove('error');
    errorElement.classList.remove('show');
    return true;
}

/**
 * Validar todos los campos del formulario
 * @returns {boolean} - True si todos los campos son válidos
 */
function validateAllFields() {
    const nombre = document.getElementById('nombre');
    const apellidos = document.getElementById('apellidos');
    const telefono = document.getElementById('telefono');
    const email = document.getElementById('email');
    const producto = document.getElementById('producto');
    const condiciones = document.getElementById('condiciones');
    
    let isValid = true;
    
    // Validar campos de contacto
    if (!validateNombre(nombre)) {
        isValid = false;
        nombre.focus();
    }
    
    if (!validateApellidos(apellidos)) {
        isValid = false;
        if (isValid) apellidos.focus();
    }
    
    if (!validateTelefono(telefono)) {
        isValid = false;
        if (isValid) telefono.focus();
    }
    
    if (!validateEmail(email)) {
        isValid = false;
        if (isValid) email.focus();
    }
    
    // Validar producto seleccionado
    if (producto.value === '') {
        isValid = false;
        producto.style.borderColor = 'var(--error-color)';
        if (isValid) producto.focus();
    } else {
        producto.style.borderColor = 'var(--success-color)';
    }
    
    // Validar condiciones
    const errorCondiciones = document.getElementById('errorCondiciones');
    if (!condiciones.checked) {
        isValid = false;
        errorCondiciones.classList.add('show');
    } else {
        errorCondiciones.classList.remove('show');
    }
    
    return isValid;
}

/**
 * Inicializar cálculo dinámico de presupuesto
 */
function initBudgetCalculation() {
    const productoSelect = document.getElementById('producto');
    const plazoInput = document.getElementById('plazo');
    const extrasCheckboxes = document.querySelectorAll('input[name="extras"]');
    
    // Calcular al cambiar producto
    productoSelect.addEventListener('change', calculateBudget);
    
    // Calcular al cambiar plazo
    plazoInput.addEventListener('input', calculateBudget);
    
    // Calcular al cambiar extras
    extrasCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculateBudget);
    });
}

/**
 * Calcular presupuesto total
 */
function calculateBudget() {
    const productoSelect = document.getElementById('producto');
    const plazoInput = document.getElementById('plazo');
    const extrasCheckboxes = document.querySelectorAll('input[name="extras"]:checked');
    
    // Obtener precio del producto
    budgetData.producto = parseFloat(productoSelect.value) || 0;
    
    // Obtener plazo
    budgetData.plazo = parseInt(plazoInput.value) || 1;
    
    // Calcular descuento según plazo
    if (budgetData.plazo >= 7) {
        budgetData.descuento = 0.15; // 15%
    } else if (budgetData.plazo >= 5) {
        budgetData.descuento = 0.10; // 10%
    } else if (budgetData.plazo >= 3) {
        budgetData.descuento = 0.05; // 5%
    } else {
        budgetData.descuento = 0; // 0%
    }
    
    // Calcular extras
    budgetData.extras = 0;
    extrasCheckboxes.forEach(checkbox => {
        budgetData.extras += parseFloat(checkbox.value);
    });
    
    // Calcular total
    const subtotal = budgetData.producto + budgetData.extras;
    const descuentoAmount = subtotal * budgetData.descuento;
    budgetData.total = subtotal - descuentoAmount;
    
    // Actualizar visualización
    updateBudgetDisplay();
}

/**
 * Actualizar visualización del presupuesto
 */
function updateBudgetDisplay() {
    const budgetAmount = document.getElementById('budgetAmount');
    const budgetDetails = document.getElementById('budgetDetails');
    
    // Formatear cantidad
    const formattedAmount = new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(budgetData.total);
    
    budgetAmount.textContent = formattedAmount;
    
    // Crear detalles
    let details = '';
    
    if (budgetData.producto > 0) {
        details += `Producto: ${budgetData.producto}€`;
        
        if (budgetData.extras > 0) {
            details += ` | Extras: ${budgetData.extras}€`;
        }
        
        if (budgetData.descuento > 0) {
            const descuentoPorcentaje = (budgetData.descuento * 100).toFixed(0);
            const descuentoAmount = ((budgetData.producto + budgetData.extras) * budgetData.descuento).toFixed(2);
            details += ` | Descuento (${descuentoPorcentaje}%): -${descuentoAmount}€`;
        }
        
        details += ` | Plazo: ${budgetData.plazo} ${budgetData.plazo === 1 ? 'mes' : 'meses'}`;
    } else {
        details = 'Selecciona un producto para ver el presupuesto';
    }
    
    budgetDetails.textContent = details;
    
    console.log('Presupuesto calculado:', budgetData);
}

/**
 * Inicializar envío de formulario
 */
function initFormSubmit() {
    const form = document.getElementById('budgetForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        console.log('Intentando enviar formulario...');
        
        // Validar todos los campos
        if (!validateAllFields()) {
            alert('⚠️ Por favor, completa correctamente todos los campos obligatorios.');
            return;
        }
        
        // Verificar que se haya seleccionado un producto
        if (budgetData.producto === 0) {
            alert('⚠️ Por favor, selecciona un producto.');
            return;
        }
        
        // Recopilar datos del formulario
        const formData = {
            nombre: document.getElementById('nombre').value.trim(),
            apellidos: document.getElementById('apellidos').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            email: document.getElementById('email').value.trim(),
            producto: document.getElementById('producto').options[document.getElementById('producto').selectedIndex].text,
            plazo: budgetData.plazo,
            extras: Array.from(document.querySelectorAll('input[name="extras"]:checked')).map(cb => {
                return cb.parentElement.querySelector('label').textContent.trim();
            }),
            presupuestoTotal: budgetData.total
        };
        
        console.log('Datos del formulario:', formData);
        
        // Simular envío exitoso
        alert(`✅ ¡Presupuesto enviado correctamente!\n\nGracias ${formData.nombre}, hemos recibido tu solicitud.\n\nPresupuesto total: ${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(formData.presupuestoTotal)}\n\nTe contactaremos pronto en el correo: ${formData.email}`);
        
        // Resetear formulario
        form.reset();
        budgetData = {
            producto: 0,
            plazo: 3,
            extras: 0,
            descuento: 0,
            total: 0
        };
        updateBudgetDisplay();
        
        // Limpiar clases de validación
        document.querySelectorAll('.success, .error').forEach(el => {
            el.classList.remove('success', 'error');
        });
    });
}

/**
 * Inicializar reset de formulario
 */
function initFormReset() {
    const form = document.getElementById('budgetForm');
    
    form.addEventListener('reset', function() {
        console.log('Formulario reseteado');
        
        // Resetear datos de presupuesto
        budgetData = {
            producto: 0,
            plazo: 3,
            extras: 0,
            descuento: 0,
            total: 0
        };
        
        // Actualizar visualización
        setTimeout(() => {
            updateBudgetDisplay();
            
            // Limpiar clases de validación
            document.querySelectorAll('.success, .error').forEach(el => {
                el.classList.remove('success', 'error');
            });
            
            // Ocultar mensajes de error
            document.querySelectorAll('.error-message').forEach(el => {
                el.classList.remove('show');
            });
        }, 10);
    });
}