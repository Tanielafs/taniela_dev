// ============================================
// CONFIGURAÇÕES E DADOS
// ============================================

const TYPING_TEXTS = [
    'Desenvolvedora Full Stack',
    'Git/Github',
    'Automações com Python',
    'APIs',
    'Entusiasta UX/UI',
];

const SKILLS = [
    { name: 'React', icon: 'fab fa-react', color: '#61dafb', category: 'Frontend' },
    { name: 'TypeScript', icon: 'fab fa-js', color: '#3178c6', category: 'Frontend' },
    { name: 'Node.js', icon: 'fab fa-node', color: '#339933', category: 'Backend' },
    { name: 'Python', icon: 'fab fa-python', color: '#3776ab', category: 'Backend' },
    { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791', category: 'Database' },
    { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032', category: 'Tools' },
];

// ============================================
// EFEITO DE DIGITAÇÃO NO TERMINAL
// ============================================

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingSpeed = 80;
const deletingSpeed = 50;
const pauseDuration = 2000;

function typeEffect() {
    const currentText = TYPING_TEXTS[currentTextIndex];
    const typingElement = document.getElementById('typing-text');
    
    if (!isDeleting && currentCharIndex <= currentText.length) {
        typingElement.textContent = currentText.substring(0, currentCharIndex);
        currentCharIndex++;
        setTimeout(typeEffect, typingSpeed);
    } else if (!isDeleting && currentCharIndex > currentText.length) {
        setTimeout(() => {
            isDeleting = true;
            typeEffect();
        }, pauseDuration);
    } else if (isDeleting && currentCharIndex > 0) {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        setTimeout(typeEffect, deletingSpeed);
    } else {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % TYPING_TEXTS.length;
        setTimeout(typeEffect, 500);
    }
}

// ============================================
// MENU MOBILE
// ============================================

function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const close = document.getElementById('mobile-menu-close');
    const menu = document.getElementById('mobile-menu');
    const links = menu.querySelectorAll('a');

    toggle.addEventListener('click', () => {
        menu.classList.remove('translate-x-full');
    });

    close.addEventListener('click', () => {
        menu.classList.add('translate-x-full');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('translate-x-full');
        });
    });
}

// ============================================
// SCROLL HEADER
// ============================================

function initScrollHeader() {
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ============================================
// RENDERIZAR HABILIDADES
// ============================================

function renderSkills() {
    const grid = document.getElementById('skills-grid');
    
    SKILLS.forEach((skill, index) => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="flex items-center gap-4 mb-4">
                <div class="w-14 h-14 rounded-lg flex items-center justify-center" style="background: ${skill.color}20;">
                    <i class="${skill.icon} text-2xl" style="color: ${skill.color};"></i>
                </div>
                <div>
                    <h3 class="text-lg font-bold text-white">${skill.name}</h3>
                    <span class="text-xs text-zinc-600 font-mono-terminal uppercase tracking-widest">${skill.category}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// ============================================
// BUSCAR PROJETOS DO GITHUB
// ============================================

async function fetchGithubProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '<div class="col-span-full text-center text-zinc-600">Carregando projetos...</div>';
    
    try {
        const response = await fetch('https://api.github.com/users/Tanielafs/repos?sort=updated&per_page=6');
        const repos = await response.json();
        
        container.innerHTML = '';
        
        repos.forEach((repo, index) => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="flex-grow">
                    <div class="flex items-start justify-between mb-4">
                        <div class="w-12 h-12 bg-[#f8872e]/10 rounded-lg flex items-center justify-center">
                            <i class="fas fa-code text-[#f8872e]"></i>
                        </div>
                        <a href="${repo.html_url}" target="_blank" class="text-zinc-600 hover:text-white transition-colors">
                            <i class="fab fa-github text-xl"></i>
                        </a>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-3">${repo.name}</h3>
                    <p class="text-sm text-zinc-600 mb-4 line-clamp-2">${repo.description || 'Sem descrição disponível'}</p>
                </div>
                <div class="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto">
                    ${repo.language ? `
                        <span class="text-xs font-mono-terminal text-zinc-600">
                            <i class="fas fa-circle text-[8px] text-[#f8872e] mr-1"></i>
                            ${repo.language}
                        </span>
                    ` : ''}
                    <span class="text-xs font-mono-terminal text-zinc-600">
                        <i class="fas fa-star text-[#f8872e] mr-1"></i>
                        ${repo.stargazers_count}
                    </span>
                </div>
            `;
            
            container.appendChild(card);
        });
    } catch (error) {
        container.innerHTML = `
            <div class="col-span-full text-center text-zinc-600">
                <i class="fas fa-exclamation-triangle text-3xl mb-4"></i>
                <p>Erro ao carregar projetos. Tente novamente mais tarde.</p>
            </div>
        `;
        console.error('Erro ao buscar projetos:', error);
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicia efeito de digitação
    typeEffect();
    
    // Inicializa componentes
    initMobileMenu();
    initScrollHeader();
    renderSkills();
    fetchGithubProjects();
    initSmoothScroll();
});