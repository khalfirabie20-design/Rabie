// Sélection des éléments
const colorButtons = document.querySelectorAll('.color-btn');
const carBody = document.getElementById('car-body');

// Fonction pour changer la couleur de la voiture
function changeCarColor(color) {
    // Calculer une couleur légèrement plus foncée pour le toit
    const roofColor = adjustBrightness(color, -20);
    
    // Sélectionner tous les éléments de carrosserie
    const bodyParts = carBody.querySelectorAll('rect[fill], path[fill]');
    
    bodyParts.forEach(part => {
        const currentFill = part.getAttribute('fill');
        
        // Changer la couleur principale de la carrosserie
        if (currentFill === '#FFD700') {
            part.setAttribute('fill', color);
        }
        // Changer la couleur du toit (version plus foncée)
        else if (currentFill === '#FFC700') {
            part.setAttribute('fill', roofColor);
        }
    });
    
    // Mettre à jour le logo Renault
    const logo = document.querySelector('#renault-logo path[fill="#FFD700"]');
    if (logo) {
        logo.setAttribute('fill', color);
    }
}

// Fonction pour ajuster la luminosité d'une couleur
function adjustBrightness(color, amount) {
    // Convertir hex en RGB
    let r, g, b;
    
    if (color.startsWith('#')) {
        const hex = color.replace('#', '');
        r = parseInt(hex.substr(0, 2), 16);
        g = parseInt(hex.substr(2, 2), 16);
        b = parseInt(hex.substr(4, 2), 16);
    } else {
        return color;
    }
    
    // Ajuster la luminosité
    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));
    
    // Convertir en hex
    return '#' + 
        r.toString(16).padStart(2, '0') + 
        g.toString(16).padStart(2, '0') + 
        b.toString(16).padStart(2, '0');
}

// Ajouter des écouteurs d'événements aux boutons de couleur
colorButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Retirer la classe active de tous les boutons
        colorButtons.forEach(btn => btn.classList.remove('active'));
        
        // Ajouter la classe active au bouton cliqué
        this.classList.add('active');
        
        // Changer la couleur de la voiture
        const color = this.getAttribute('data-color');
        changeCarColor(color);
    });
});

// Animation de rotation des roues au survol
const wheels = document.querySelectorAll('#wheels circle');
const carContainer = document.querySelector('.car-container');

carContainer.addEventListener('mouseenter', function() {
    wheels.forEach((wheel, index) => {
        wheel.style.transition = 'transform 2s linear';
        wheel.style.transformOrigin = 'center';
        wheel.style.transform = 'rotate(360deg)';
    });
});

carContainer.addEventListener('mouseleave', function() {
    wheels.forEach(wheel => {
        wheel.style.transform = 'rotate(0deg)';
    });
});

// Animation de rebond au chargement
window.addEventListener('load', function() {
    const svg = document.querySelector('.car-container svg');
    svg.style.animation = 'bounce 1s ease-out';
});

// Ajouter l'animation bounce dans le style
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);
