// Mythical Creatures Data with enhanced visual information
const mythicalCreatures = [
    {
        id: 1,
        name: "Dragon",
        origin: "European & Asian Mythology",
        icon: "fa-dragon",
        color: "#ff6b6b",
        gradient: "linear-gradient(135deg, #ff6b6b 0%, #ff8b94 50%, #ffa5a5 100%)",
        imageEmoji: "🐉",
        description: "Powerful, majestic reptilian creatures that breathe fire and guard ancient treasures. Dragons symbolize wisdom, strength, and good fortune in Eastern cultures, while representing chaos and evil in Western traditions.",
        powers: ["Fire breathing", "Flight", "Superhuman strength", "Ancient wisdom", "Magic resistance"],
        weaknesses: ["Dragon-slayer weapons", "Specific weak spots", "Magical vulnerabilities"]
    },
    {
        id: 2,
        name: "Phoenix",
        origin: "Greek & Egyptian Mythology",
        icon: "fa-phoenix",
        color: "#ffd93d",
        gradient: "linear-gradient(135deg, #ffd93d 0%, #ffed4e 50%, #fff59d 100%)",
        imageEmoji: "🔥",
        description: "A magnificent bird that is cyclically reborn from ashes. The phoenix represents immortality, resurrection, and the sun, living for 500-1000 years before bursting into flame and being reborn.",
        powers: ["Rebirth from ashes", "Healing tears", "Fire immunity", "Longevity", "Solar connection"],
        weaknesses: ["Vulnerable during rebirth", "Limited to one rebirth cycle", "Dependence on fire"]
    },
    {
        id: 3,
        name: "Unicorn",
        origin: "European Folklore",
        icon: "fa-horse",
        color: "#4ecdc4",
        gradient: "linear-gradient(135deg, #4ecdc4 0%, #6ee7df 50%, #95e1d3 100%)",
        imageEmoji: "🦄",
        description: "A graceful horse-like creature with a single spiraling horn. Unicorns symbolize purity, grace, and magic, often appearing only to those pure of heart and possessing healing abilities.",
        powers: ["Healing magic", "Purification", "Invisibility to unworthy eyes", "Super speed", "Horn magic"],
        weaknesses: ["Vulnerable to dark magic", "Can be trapped by pure maidens", "Horn can be broken"]
    },
    {
        id: 4,
        name: "Griffin",
        origin: "Middle Eastern & Mediterranean Mythology",
        icon: "fa-dove",
        color: "#6bcf7f",
        gradient: "linear-gradient(135deg, #6bcf7f 0%, #a855f7 50%, #c084fc 100%)",
        imageEmoji: "🦅",
        description: "A majestic creature with the body of a lion and the head and wings of an eagle. Griffins are known as guardians of treasure and divine power, combining the king of beasts with the king of birds.",
        powers: ["Flight", "Super strength", "Keen eyesight", "Guardian abilities", "Divine connection"],
        weaknesses: ["Pride", "Possessiveness over treasure", "Ground vulnerability"]
    },
    {
        id: 5,
        name: "Kraken",
        origin: "Norse & Scandinavian Mythology",
        icon: "fa-octopus",
        color: "#3498db",
        gradient: "linear-gradient(135deg, #3498db 0%, #5dade2 50%, #85c1e9 100%)",
        imageEmoji: "🐙",
        description: "A colossal sea monster resembling a giant octopus or squid, said to dwell off the coasts of Norway and Greenland. The Kraken terrorizes sailors and can drag entire ships down to the ocean depths.",
        powers: ["Immense size", "Multiple tentacles", "Ink cloud", "Deep sea adaptation", "Ship destruction"],
        weaknesses: ["Surface vulnerability", "Slow movement on land", "Dependence on water"]
    },
    {
        id: 6,
        name: "Cerberus",
        origin: "Greek Mythology",
        icon: "fa-dog",
        color: "#95a5a6",
        gradient: "linear-gradient(135deg, #95a5a6 0%, #bdc3c7 50%, #d5dbdb 100%)",
        imageEmoji: "🐕",
        description: "The three-headed dog guarding the gates of the Underworld. Cerberus prevents the dead from leaving and the living from entering, serving as Hades' loyal guardian.",
        powers: ["Three heads", "Super strength", "Underworld connection", "Poisonous bite", "Fear induction"],
        weaknesses: ["Music enchantment", "Specific magical bindings", "Separated from Underworld"]
    },
    {
        id: 7,
        name: "Pegasus",
        origin: "Greek Mythology",
        icon: "fa-horse",
        color: "#ecf0f1",
        gradient: "linear-gradient(135deg, #ecf0f1 0%, #f8f9f9 50%, #ffffff 100%)",
        imageEmoji: "🐴",
        description: "A divine winged horse born from the blood of Medusa. Pegasus represents inspiration, poetry, and the creative arts, carrying heroes and gods on epic journeys.",
        powers: ["Flight", "Divine speed", "Weather control", "Inspiration aura", "Magical hooves"],
        weaknesses: ["Mortal vulnerabilities", "Can be tamed", "Dependence on divine favor"]
    },
    {
        id: 8,
        name: "Hydra",
        origin: "Greek Mythology",
        icon: "fa-dragon",
        color: "#27ae60",
        gradient: "linear-gradient(135deg, #27ae60 0%, #06b6d4 100%)",
        imageEmoji: "🐍",
        description: "A serpentine water monster with multiple heads, regrowing two heads for each one severed. The Hydra represents unstoppable force and the futility of violence against certain evils.",
        powers: ["Multiple heads", "Regeneration", "Poisonous breath", "Water control", "Immortality"],
        weaknesses: ["Fire prevents regeneration", "Specific weak spot", "Vulnerable to divine weapons"]
    },
    {
        id: 9,
        name: "Sphinx",
        origin: "Egyptian & Greek Mythology",
        icon: "fa-cat",
        color: "#f39c12",
        gradient: "linear-gradient(135deg, #f39c12 0%, #e74c3c 50%, #d5dbdb 100%)",
        imageEmoji: "🦁",
        description: "A creature with the head of a human, body of a lion, and wings of an eagle. The Sphinx guards sacred places and challenges travelers with riddles, devouring those who fail.",
        powers: ["Riddle mastery", "Super intelligence", "Guardian abilities", "Flight", "Wisdom"],
        weaknesses: ["Riddle vulnerability", "Pride", "Can be outsmarted"]
    },
    {
        id: 10,
        name: "Chimera",
        origin: "Greek Mythology",
        icon: "fa-fire",
        color: "#e74c3c",
        gradient: "linear-gradient(135deg, #e74c3c 0%, #ec7063 50%, #f1948a 100%)",
        imageEmoji: "🔥",
        description: "A monstrous fire-breathing creature with the body of a lioness, a goat's head rising from her back, and a tail that ends in a snake's head. The Chimera represents impossible combinations and chaos.",
        powers: ["Fire breathing", "Multiple attack methods", "Fear induction", "Chaos magic", "Hybrid abilities"],
        weaknesses: ["Internal conflict", "Vulnerable to coordinated attacks", "Predictable patterns"]
    },
    {
        id: 11,
        name: "Centaur",
        origin: "Greek Mythology",
        icon: "fa-horse",
        color: "#8e44ad",
        gradient: "linear-gradient(135deg, #8e44ad 0%, #a855f7 50%, #c084fc 100%)",
        imageEmoji: "🏹",
        description: "Creatures with the upper body of a human and the lower body of a horse. Centaurs represent the duality of civilization and wildness, known for their archery skills and wisdom.",
        powers: ["Super speed", "Archery mastery", "Enhanced strength", "Wild wisdom", "Healing knowledge"],
        weaknesses: ["Internal conflict", "Wine vulnerability", "Civilization vs wildness struggle"]
    },
    {
        id: 12,
        name: "Mermaid",
        origin: "Global Maritime Folklore",
        icon: "fa-fish",
        color: "#00bcd4",
        gradient: "linear-gradient(135deg, #00bcd4 0%, #4dd0e1 50%, #80deea 100%)",
        imageEmoji: "🧜‍♀️",
        description: "Aquatic creatures with the upper body of a human and a tail of a fish. Mermaids embody the mystery and danger of the ocean, capable of both saving and drowning sailors.",
        powers: ["Water breathing", "Siren song", "Weather influence", "Longevity", "Sea creature communication"],
        weaknesses: ["Land vulnerability", "Dryness", "Emotional sensitivity"]
    }
];

// Application State
let viewedCreatures = new Set();
let favoriteCreatures = new Set();
let currentSection = 'home';
let currentTheme = 'dark';

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after page loads
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2500);
    
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    loadViewedCreatures();
    loadFavoriteCreatures();
    renderCreatures();
    updateProgress();
    setupModalClose();
    setupThemeToggle();
    addExtraParticles();
    setupScrollEffects();
}

// Navigation System
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            navigateToSection(section);
        });
    });
}

// Theme Toggle Function
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    currentTheme = savedTheme;
    updateTheme();
    
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    updateTheme();
}

function updateTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

// Favorites Functions
function loadFavoriteCreatures() {
    const saved = localStorage.getItem('favoriteCreatures');
    if (saved) {
        favoriteCreatures = new Set(JSON.parse(saved));
    }
}

function saveFavoriteCreatures() {
    localStorage.setItem('favoriteCreatures', JSON.stringify([...favoriteCreatures]));
}

function toggleFavorite(creatureId) {
    if (favoriteCreatures.has(creatureId)) {
        favoriteCreatures.delete(creatureId);
    } else {
        favoriteCreatures.add(creatureId);
    }
    saveFavoriteCreatures();
    renderFavorites();
}

function renderFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    const emptyFavorites = document.getElementById('emptyFavorites');
    
    if (favoriteCreatures.size === 0) {
        favoritesGrid.style.display = 'none';
        emptyFavorites.style.display = 'block';
    } else {
        favoritesGrid.style.display = 'grid';
        emptyFavorites.style.display = 'none';
        
        favoritesGrid.innerHTML = '';
        favoriteCreatures.forEach(creatureId => {
            const creature = mythicalCreatures.find(c => c.id === creatureId);
            if (creature) {
                const card = createFavoriteCard(creature);
                favoritesGrid.appendChild(card);
            }
        });
    }
}

function createFavoriteCard(creature) {
    const card = document.createElement('div');
    card.className = 'favorite-card';
    card.dataset.creatureId = creature.id;
    
    const isFavorite = favoriteCreatures.has(creature.id);
    
    card.innerHTML = `
        <button class="remove-favorite" onclick="toggleFavorite(${creature.id})" ${isFavorite ? 'style="display: flex;" : ''}>
            <i class="fas fa-heart"></i>
        </button>
        <div class="favorite-emoji">${creature.imageEmoji}</div>
        <h3 class="favorite-name">${creature.name}</h3>
        <p class="favorite-origin">${creature.origin}</p>
    `;
    
    return card;
}

function navigateToSection(sectionName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    // Update active section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');
    
    currentSection = sectionName;
}

// Progress Tracking
function loadViewedCreatures() {
    const saved = localStorage.getItem('viewedCreatures');
    if (saved) {
        viewedCreatures = new Set(JSON.parse(saved));
    }
}

function saveViewedCreatures() {
    localStorage.setItem('viewedCreatures', JSON.stringify([...viewedCreatures]));
}

function markCreatureAsViewed(creatureId) {
    viewedCreatures.add(creatureId);
    saveViewedCreatures();
    updateProgress();
    updateCreatureCard(creatureId);
}

function updateProgress() {
    const totalCreatures = mythicalCreatures.length;
    const viewedCount = viewedCreatures.size;
    const percentage = Math.round((viewedCount / totalCreatures) * 100);
    
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Explored`;
}

// Creature Cards Rendering
function renderCreatures() {
    const grid = document.getElementById('creaturesGrid');
    grid.innerHTML = '';
    
    mythicalCreatures.forEach(creature => {
        const card = createCreatureCard(creature);
        grid.appendChild(card);
    });
}

function createCreatureCard(creature) {
    const card = document.createElement('div');
    card.className = 'creature-card';
    card.dataset.creatureId = creature.id;
    
    const isViewed = viewedCreatures.has(creature.id);
    
    card.innerHTML = `
        ${isViewed ? '<div class="viewed-badge">✓ Viewed</div>' : ''}
        <div class="creature-image" style="background: ${creature.gradient};">
            <div class="creature-emoji">${creature.imageEmoji}</div>
            <i class="fas ${creature.icon}" style="display: none;"></i>
        </div>
        <div class="creature-info">
            <h3 class="creature-name">${creature.name}</h3>
            <p class="creature-origin">${creature.origin}</p>
            <p class="creature-description">${creature.description.substring(0, 100)}...</p>
        </div>
    `;
    
    card.addEventListener('click', () => openCreatureModal(creature));
    
    // Add entrance animation
    setTimeout(() => {
        card.style.animation = 'fadeIn 0.5s ease forwards';
    }, Math.random() * 300);
    
    return card;
}

function updateCreatureCard(creatureId) {
    const card = document.querySelector(`[data-creature-id="${creatureId}"]`);
    if (card && !card.querySelector('.viewed-badge')) {
        const badge = document.createElement('div');
        badge.className = 'viewed-badge';
        badge.textContent = '✓ Viewed';
        card.appendChild(badge);
    }
}

// Modal System
function openCreatureModal(creature) {
    const modal = document.getElementById('creatureModal');
    
    // Update modal content
    document.getElementById('modalTitle').textContent = creature.name;
    document.getElementById('modalOrigin').textContent = creature.origin;
    document.getElementById('modalDescription').textContent = creature.description;
    
    // Update modal image with emoji
    const modalImage = document.getElementById('modalImage');
    modalImage.style.background = creature.gradient;
    modalImage.innerHTML = `
        <div class="modal-emoji">${creature.imageEmoji}</div>
        <i class="fas ${creature.icon}" style="display: none;"></i>
    `;
    
    // Update powers
    const powersList = document.getElementById('modalPowers');
    powersList.innerHTML = '';
    creature.powers.forEach(power => {
        const li = document.createElement('li');
        li.textContent = power;
        powersList.appendChild(li);
    });
    
    // Update weaknesses
    document.getElementById('modalWeaknesses').textContent = creature.weaknesses.join(', ');
    
    // Show modal
    modal.classList.add('active');
    
    // Mark as viewed
    markCreatureAsViewed(creature.id);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('creatureModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function setupModalClose() {
    // Close on X button click
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    
    // Close on background click
    document.getElementById('creatureModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('creatureModal').classList.contains('active')) {
            closeModal();
        }
    });
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        if (currentSection === 'creatures') {
            const cards = Array.from(document.querySelectorAll('.creature-card'));
            const currentIndex = cards.findIndex(card => card.classList.contains('focused'));
            
            if (e.key === 'ArrowLeft' && currentIndex > 0) {
                cards[currentIndex - 1].focus();
            } else if (e.key === 'ArrowRight' && currentIndex < cards.length - 1) {
                cards[currentIndex + 1].focus();
            }
        }
    }
});

// Add focus styles for keyboard navigation
document.querySelectorAll('.creature-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.addEventListener('focus', function() {
        this.classList.add('focused');
    });
    card.addEventListener('blur', function() {
        this.classList.remove('focused');
    });
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Mark all creatures as viewed
    mythicalCreatures.forEach(creature => {
        markCreatureAsViewed(creature.id);
    });
    
    // Show celebration animation
    document.body.style.animation = 'celebration 2s ease';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
}

// Add extra particles for enhanced visual effect
function addExtraParticles() {
    const backgroundAnimation = document.querySelector('.background-animation');
    if (!backgroundAnimation) return;
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${20 + Math.random() * 15}s`;
        backgroundAnimation.appendChild(particle);
    }
}

// Setup scroll effects
function setupScrollEffects() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('.hero-visual');
            if (parallax) {
                const speed = 0.5;
                parallax.style.transform = `translateY(${scrolled * speed}px)`;
            }
        });
    }
}

// Add celebration animation
const style = document.createElement('style');
style.textContent = `
    @keyframes celebration {
        0%, 100% { transform: scale(1) rotate(0deg); }
        25% { transform: scale(1.05) rotate(1deg); }
        50% { transform: scale(1.1) rotate(-1deg); }
        75% { transform: scale(1.05) rotate(1deg); }
    }
    
    .creature-card.focused {
        outline: 3px solid var(--accent-color);
        outline-offset: 3px;
    }
    
    .floating-particle:nth-child(6) {
        left: 15%;
        animation-delay: 1s;
        animation-duration: 22s;
    }
    
    .floating-particle:nth-child(7) {
        left: 25%;
        animation-delay: 3s;
        animation-duration: 18s;
    }
    
    .floating-particle:nth-child(8) {
        left: 45%;
        animation-delay: 5s;
        animation-duration: 25s;
    }
    
    .floating-particle:nth-child(9) {
        left: 65%;
        animation-delay: 7s;
        animation-duration: 20s;
    }
    
    .floating-particle:nth-child(10) {
        left: 85%;
        animation-delay: 9s;
        animation-duration: 30s;
    }
    
    .header {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(style);
