// ===== MAPA GLOBAL =====
let map;
let markers = [];

// Inicializar mapa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    initializeCharts();
    setupRegionData();
});

// Inicializar mapa do Leaflet
function initializeMap() {
    map = L.map('map').setView([20, 0], 3);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Adicionar marcadores de regiões
    const regions = [
        { name: 'São Paulo, Brasil', lat: -23.5505, lng: -46.6333, temp: 28, co2: 450 },
        { name: 'New York, EUA', lat: 40.7128, lng: -74.0060, temp: 15, co2: 510 },
        { name: 'Londrina, Reino Unido', lat: 51.5074, lng: -0.1278, temp: 12, co2: 480 },
        { name: 'Paris, França', lat: 48.8566, lng: 2.3522, temp: 13, co2: 470 },
        { name: 'Tóquio, Japão', lat: 35.6762, lng: 139.6503, temp: 16, co2: 520 },
        { name: 'Sydney, Austrália', lat: -33.8688, lng: 151.2093, temp: 22, co2: 430 },
        { name: 'Ciudad de México', lat: 19.4326, lng: -99.1332, temp: 18, co2: 440 },
        { name: 'Cairo, Egito', lat: 30.0444, lng: 31.2357, temp: 35, co2: 460 },
    ];

    regions.forEach(region => {
        const marker = L.circleMarker([region.lat, region.lng], {
            radius: 8,
            fillColor: getColorByTemperature(region.temp),
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);

        marker.bindPopup(`
            <strong>${region.name}</strong><br>
            Temperatura: ${region.temp}°C<br>
            CO₂: ${region.co2} ppm
        `);

        markers.push(marker);
    });
}

// Obter cor baseado na temperatura
function getColorByTemperature(temp) {
    if (temp < 0) return '#0066cc'; // Azul escuro
    if (temp < 10) return '#0099ff'; // Azul
    if (temp < 20) return '#00cc99'; // Verde
    if (temp < 25) return '#ffcc00'; // Amarelo
    if (temp < 30) return '#ff9900'; // Laranja
    return '#ff3300'; // Vermelho
}

// Controles do mapa
function zoomIn() {
    map.zoomIn();
}

function zoomOut() {
    map.zoomOut();
}

function resetMap() {
    map.setView([20, 0], 3);
}

// ===== MODAL DE LOGIN =====
const loginModal = document.getElementById('loginModal');

function openLoginModal() {
    loginModal.style.display = 'block';
}

function closeLoginModal() {
    loginModal.style.display = 'none';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target == loginModal) {
        loginModal.style.display = 'none';
    }
}

// Processar login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        console.log('Login tentado com:', email);
        alert('Login realizado com sucesso! (Prototipo)');
        closeLoginModal();
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
    }
}

function toggleSignUp() {
    alert('Funcionalidade de cadastro será implementada em breve!');
}

// ===== DADOS POR REGIÃO =====
const regionData = {
    global: {
        temperature: 20.0,
        humidity: 72,
        wind: 12.5,
        clouds: 45,
        seaLevel: 0.45,
        aqi: 68
    },
    americas: {
        temperature: 18.5,
        humidity: 65,
        wind: 15.2,
        clouds: 52,
        seaLevel: 0.48,
        aqi: 72
    },
    europe: {
        temperature: 11.2,
        humidity: 75,
        wind: 14.1,
        clouds: 48,
        seaLevel: 0.42,
        aqi: 65
    },
    africa: {
        temperature: 25.8,
        humidity: 55,
        wind: 18.5,
        clouds: 38,
        seaLevel: 0.40,
        aqi: 78
    },
    asia: {
        temperature: 19.4,
        humidity: 68,
        wind: 11.3,
        clouds: 42,
        seaLevel: 0.46,
        aqi: 75
    },
    oceania: {
        temperature: 22.1,
        humidity: 70,
        wind: 16.8,
        clouds: 50,
        seaLevel: 0.50,
        aqi: 60
    }
};

function setupRegionData() {
    updateRegionData();
}

function updateRegionData() {
    const region = document.getElementById('region-select').value;
    const data = regionData[region];

    // Atualizar valores dos cards de métrica
    document.getElementById('temp-value').textContent = data.temperature.toFixed(1) + '°C';
    document.getElementById('humidity-value').textContent = data.humidity + '%';
    document.getElementById('wind-value').textContent = data.wind.toFixed(1) + ' km/h';
    document.getElementById('clouds-value').textContent = data.clouds + '%';
    document.getElementById('sea-level-value').textContent = data.seaLevel.toFixed(2) + 'm';
    document.getElementById('aqi-value').textContent = data.aqi;

    // Animar mudança de valores
    animateValueChange('temp-value');
    animateValueChange('humidity-value');
    animateValueChange('wind-value');
    animateValueChange('clouds-value');
}

function animateValueChange(elementId) {
    const element = document.getElementById(elementId);
    element.style.transform = 'scale(1.1)';
    element.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// ===== SCROLL SUAVE =====
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== MUDANÇA DE TEMA (opcional) =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
}

// ===== EVENTOS DE CARREGAMENTO =====
window.addEventListener('load', function() {
    // Animar elementos quando aparecerem na tela
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.metric-card, .about-card, .chart-wrapper');
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});
