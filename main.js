// Lógica para el menú móvil (ya existente)
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Lógica para el modo oscuro/claro
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Función para alternar el modo oscuro
function toggleDarkMode() {
    body.classList.toggle('dark-mode');

    // Cambiar el texto del botón
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'Modo Claro';
        localStorage.setItem('theme', 'dark'); // Guardar preferencia
        updateParticlesColor(true); // Actualizar color de partículas a oscuro
    } else {
        themeToggle.textContent = 'Modo Oscuro';
        localStorage.setItem('theme', 'light'); // Guardar preferencia
        updateParticlesColor(false); // Actualizar color de partículas a claro
    }
}

// Función para actualizar el color de las partículas
function updateParticlesColor(isDarkMode) {
    if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS.particles) {
        const particles = window.pJSDom[0].pJS.particles;
        if (isDarkMode) {
            particles.color.value = '#bbdefb'; // Un azul claro para el modo oscuro
            particles.line_linked.color = '#bbdefb';
        } else {
            particles.color.value = '#fcd742'; // Amarillo de One Piece original
            particles.line_linked.color = '#fcd742';
        }
        // Necesitamos refrescar las partículas, aunque a veces no es directo
        // Una solución más robusta sería destruir y recrear particles.js,
        // pero esto puede ser suficiente para la mayoría de los casos.
        pJSDom[0].pJS.fn.particlesCreate();
    }
}

// Comprobar la preferencia del usuario al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.textContent = 'Modo Claro';
        updateParticlesColor(true); // Asegurar que las partículas se actualicen al cargar
    } else {
        themeToggle.textContent = 'Modo Oscuro';
        updateParticlesColor(false); // Asegurar que las partículas se actualicen al cargar
    }
});

// Event listener para el botón de modo oscuro
themeToggle.addEventListener('click', toggleDarkMode);


// Inicializar particles.js (ya existente)
// Nota: La inicialización de particles.js debe ocurrir *después* de que el DOM esté listo
// y idealmente antes de que se intente actualizar sus propiedades.
// Si ya tienes un script de particles.js en tu HTML, asegúrate de que se ejecuta
// ANTES de este archivo main.js o que esta parte esté en el mismo archivo.
particlesJS('particles-js', {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
    "color": {
      "value": "#fcd742" // Amarillo de One Piece - Este será el valor inicial
    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
      "polygon": {
        "nb_sides": 5
      },
      "image": {
        "src": "img/github.svg", // Podrías cambiar esto por un Jolly Roger si quieres
        "width": 100,
        "height": 100
      }
    },
    "opacity": {
      "value": 0.6,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.1,
        "sync": false
      }
    },
    "size": {
      "value": 3,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 40,
        "size_min": 0.1,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#fcd742", // Amarillo de One Piece para las líneas - Este será el valor inicial
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 6,
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
      "attract": {
        "enable": false,
        "rotateX": 600,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": true,
        "mode": "push"
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 140,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 400,
        "size": 40,
        "duration": 2,
        "opacity": 8,
        "speed": 3
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 4
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true
});