document.addEventListener('DOMContentLoaded', function() {
    console.log('StudyZen - Script carregado');
    
    //MENU 
    function initMenu() {
        const hamburguer = document.querySelector('.hamburguer');
        const sidebar = document.querySelector('.sidebar');
        const sidebarOverlay = document.querySelector('.sidebar-overlay');
        const sidebarClose = document.querySelector('.sidebar-close');
        
        console.log('Iniciando menu:', { hamburguer, sidebar, sidebarOverlay, sidebarClose });

        if (!sidebar) {
            console.log('Sidebar não encontrado nesta página');
            return;
        }

        if (!hamburguer) {
            console.error('Botão hamburguer não encontrado');
            return;
        }

        // Abre o menu
        hamburguer.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Abrindo menu...');
            sidebar.classList.add('active');
            if (sidebarOverlay) sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Fecha menu
        if (sidebarClose) {
            sidebarClose.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Fechando menu...');
                closeMenu();
            });
        }

        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Fechando menu pelo overlay...');
                closeMenu();
            });
        }

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && sidebar.classList.contains('active')) {
                closeMenu();
            }
        });

        const sidebarLinks = document.querySelectorAll('.sidebar a');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Não prevenir default para links que levam a outras páginas
                if (this.getAttribute('href') && this.getAttribute('href') !== '#') {
                    setTimeout(closeMenu, 300);
                } else {
                    e.preventDefault();
                }
            });
        });

        function closeMenu() {
            sidebar.classList.remove('active');
            if (sidebarOverlay) sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        console.log('Menu inicializado com sucesso');
    }

    initMenu();

    //pesquisa
    const searchBar = document.getElementById('searchBar');
    
    if (searchBar) {
        searchBar.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase().trim();
            searchInContent(searchTerm);
        });
        
        addClearSearchButton();
    }
    
    function searchInContent(searchTerm) {
        let encontrouResultado = false;
        
        const cards = document.querySelectorAll('.card-exercicio');
        if (cards.length > 0) {
            cards.forEach(card => {
                const title = card.querySelector('h4')?.textContent.toLowerCase() || '';
                const description = card.querySelector('p')?.textContent.toLowerCase() || '';
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.classList.add('resultado-destacado');
                    encontrouResultado = true;
                } else {
                    card.style.display = 'none';
                    card.classList.remove('resultado-destacado');
                }
            });
        }
        
        const questaoCards = document.querySelectorAll('.questao-card');
        if (questaoCards.length > 0) {
            questaoCards.forEach(card => {
                const pergunta = card.querySelector('h5')?.textContent.toLowerCase() || '';
                if (pergunta.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.classList.add('resultado-destacado');
                    encontrouResultado = true;
                } else {
                    card.style.display = 'none';
                    card.classList.remove('resultado-destacado');
                }
            });
        }
        
        if (searchTerm && !encontrouResultado) {
            showNoResultsMessage(searchTerm);
        } else {
            hideNoResultsMessage();
        }
        
        updateClearButton(searchTerm);
    }
    
    function addClearSearchButton() {
        const searchContainer = searchBar.parentElement;
        if (!searchContainer.querySelector('.clear-search')) {
            const clearBtn = document.createElement('button');
            clearBtn.innerHTML = '<i class="fas fa-times"></i>';
            clearBtn.className = 'clear-search btn btn-sm btn-outline-secondary';
            clearBtn.style.cssText = `
                position: absolute;
                right: 10px;
                top: 50%;
                transform: translateY(-50%);
                border: none;
                background: transparent;
                display: none;
                z-index: 10;
            `;
            clearBtn.title = 'Limpar busca';
            
            clearBtn.addEventListener('click', function() {
                searchBar.value = '';
                searchBar.focus();
                searchBar.dispatchEvent(new Event('keyup'));
            });
            
            searchContainer.style.position = 'relative';
            searchContainer.appendChild(clearBtn);
        }
    }
    
    function updateClearButton(searchTerm) {
        const clearBtn = document.querySelector('.clear-search');
        if (clearBtn) {
            clearBtn.style.display = searchTerm ? 'block' : 'none';
        }
    }
    
    function showNoResultsMessage(searchTerm) {
        let messageEl = document.getElementById('no-results-message');
        if (!messageEl) {
            messageEl = document.createElement('div');
            messageEl.id = 'no-results-message';
            messageEl.className = 'alert alert-warning mt-3';
            messageEl.innerHTML = `
                <i class="fas fa-search"></i> 
                Nenhum resultado encontrado para: "<strong>${searchTerm}</strong>"
                <button class="btn btn-sm btn-outline-secondary ms-2" onclick="limparBusca()">
                    Limpar busca
                </button>
            `;
            
            const main = document.querySelector('main');
            if (main) {
                main.appendChild(messageEl);
            }
        } else {
            messageEl.style.display = 'block';
        }
    }
    
    function hideNoResultsMessage() {
        const messageEl = document.getElementById('no-results-message');
        if (messageEl) {
            messageEl.style.display = 'none';
        }
    }

    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            if (category) {
                window.location.href = `http://127.0.0.1:5500/funcPages/exerc.html?categoria=${category}`;
            }
        });
    });

    // configuracoes
    inicializarConfiguracoesUsuario();
    inicializarModoEscuro();
    inicializarSistemaLogin();
    
    updateSearchPlaceholder();

    console.log('Todos os sistemas inicializados');
});

function inicializarConfiguracoesUsuario() {
    const configLink = document.getElementById('config-link');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    if (configLink) {
        configLink.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') {
                e.preventDefault();
                abrirModalConfiguracoes();
            }
        });
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleModoEscuro();
        });
    }
}

function inicializarModoEscuro() {
    const modoEscuroAtivo = localStorage.getItem('modoEscuro') === 'true';
    if (modoEscuroAtivo) {
        document.body.classList.add('modo-escuro');
        atualizarIconeModoEscuro(true);
    }
}

function toggleModoEscuro() {
    const body = document.body;
    const estaEscuro = body.classList.contains('modo-escuro');
    
    if (estaEscuro) {
        body.classList.remove('modo-escuro');
        localStorage.setItem('modoEscuro', 'false');
    } else {
        body.classList.add('modo-escuro');
        localStorage.setItem('modoEscuro', 'true');
    }
    
    atualizarIconeModoEscuro(!estaEscuro);
    closeSidebar();
}

function atualizarIconeModoEscuro(estaEscuro) {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.innerHTML = estaEscuro 
            ? '<i class="fas fa-sun"></i> Modo Claro'
            : '<i class="fas fa-moon"></i> Modo Escuro';
    }
}

// login
function inicializarSistemaLogin() {
    verificarEstadoLogin();
    
    const loginLink = document.getElementById('login-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
    
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            fazerLogout();
        });
    }
}

function verificarEstadoLogin() {
    const loginItem = document.getElementById('login-item');
    const logoutItem = document.getElementById('logout-item');
    
    if (!loginItem || !logoutItem) return;
    
    let usuarioLogado = false;
    let user = null;
    
    if (typeof auth !== 'undefined') {
        usuarioLogado = auth.isLoggedIn();
        user = auth.getCurrentUser();
    } else {
        user = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
        usuarioLogado = !!user;
    }
    
    if (usuarioLogado) {
        loginItem.style.display = 'none';
        logoutItem.style.display = 'block';
        if (user && user.name) {
            const logoutText = logoutItem.querySelector('a');
            if (logoutText) {
                logoutText.innerHTML = `<i class="fas fa-sign-out-alt"></i> Sair (${user.name})`;
            }
        }
    } else {
        loginItem.style.display = 'block';
        logoutItem.style.display = 'none';
    }
}

function fazerLogout() {
    if (confirm('Deseja realmente sair?')) {
        if (typeof auth !== 'undefined') {
            auth.logout();
        } else {
            localStorage.removeItem('usuarioLogado');
            window.location.href = 'index.html';
        }
    }
}

// funcoes globais
function updateSearchPlaceholder() {
    const searchBar = document.getElementById('searchBar');
    if (!searchBar) return;
    
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        searchBar.placeholder = 'Buscar categorias de estudo...';
    } else if (path.includes('exerc.html')) {
        searchBar.placeholder = 'Buscar em questões e respostas...';
    } else if (path.includes('listExerc.html')) {
        searchBar.placeholder = 'Buscar categorias de exercícios...';
    } else if (path.includes('flashCard.html')) {
        searchBar.placeholder = 'Buscar flashcards...';
    } else if (path.includes('sim.html')) {
        searchBar.placeholder = 'Buscar simulados...';
    } else {
        searchBar.placeholder = 'Buscar exercícios...';
    }
}

function limparBusca() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.value = '';
        searchBar.dispatchEvent(new Event('keyup'));
    }
    
    document.querySelectorAll('.resultado-destacado').forEach(el => {
        el.classList.remove('resultado-destacado');
    });
    
    document.querySelectorAll('[style*="display: none"]').forEach(el => {
        el.style.display = 'block';
    });
    
    hideNoResultsMessage();
}

function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    
    if (sidebar) sidebar.classList.remove('active');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function abrirModalConfiguracoes() {
    closeSidebar();
    alert('Modal de configurações - Em desenvolvimento');
}

window.addEventListener('load', function() {
    console.log('Página totalmente carregada');
    verificarEstadoLogin();
});

window.initMenu = initMenu;
window.closeSidebar = closeSidebar;

// funcoes do dashboard

// Funções de navegação
function goToExercises() {
    window.location.href = 'funcPages/listExerc.html';
}

function goToSimulados() {
    window.location.href = 'funcPages/sim.html';
}

function goToDesempenho() {
    window.location.href = 'funcPages/desempenho.html';
}

// atualiza usuario
function updateUserInterface() {
    const user = auth.getCurrentUser();
    const userDashboard = document.getElementById('userDashboard');
    const guestBanner = document.getElementById('guestBanner');
    const welcomeMessage = document.getElementById('welcomeMessage');
    
    if (user) {
        if (userDashboard) userDashboard.style.display = 'block';
        if (guestBanner) guestBanner.style.display = 'none';
        
        if (welcomeMessage) {
            welcomeMessage.textContent = `Bem-vindo, ${user.name}!`;
        }
        
        updateDashboardStats();
        initTimerWidget();
    } else {
        if (userDashboard) userDashboard.style.display = 'none';
        if (guestBanner) guestBanner.style.display = 'block';
        
        const dashboardTimer = document.getElementById('dashboardStartTimer');
        if (dashboardTimer) {
            clearDashboardTimer();
        }
    }
}

function updateDashboardStats() {
    const user = auth.getCurrentUser();
    
    if (user && user.progress) {
        document.getElementById('pontosTotal').textContent = user.progress.pontos || 0;
        document.getElementById('exerciciosCompletos').textContent = user.progress.exerciciosCompletos || 0;
        document.getElementById('simuladosRealizados').textContent = user.progress.simuladosRealizados || 0;
        document.getElementById('tempoEstudo').textContent = `${Math.floor((user.progress.tempoEstudo || 0) / 60)}h`;
        
        updateProgressBars(user.progress);
    }
}

function updateProgressBars(progress) {
    const metaPontos = document.getElementById('metaPontos');
    const metaExercicios = document.getElementById('metaExercicios');
    const metaTempo = document.getElementById('metaTempo');
    
    if (metaPontos) {
        const pontosPercent = Math.min((progress.pontos || 0) / 100 * 100, 100);
        metaPontos.style.width = `${pontosPercent}%`;
    }
    
    if (metaExercicios) {
        const exerciciosPercent = Math.min((progress.exerciciosCompletos || 0) / 10 * 100, 100);
        metaExercicios.style.width = `${exerciciosPercent}%`;
    }
    
    if (metaTempo) {
        const tempoPercent = Math.min((progress.tempoEstudo || 0) / 300 * 100, 100); // 300 minutos = 5 horas
        metaTempo.style.width = `${tempoPercent}%`;
    }
}

function initTimerWidget() {
    const startBtn = document.getElementById('dashboardStartTimer');
    const studyTimeEl = document.getElementById('dashboardStudyTime');
    
    if (startBtn && studyTimeEl) {
        const savedTime = localStorage.getItem('dashboardStudyTime') || 0;
        studyTimeEl.textContent = formatTime(parseInt(savedTime));
        
        let timerInterval = null;
        let startTime = null;
        let totalTime = parseInt(savedTime);
        
        startBtn.addEventListener('click', function() {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
                startBtn.innerHTML = '<i class="fas fa-play"></i>';
                startBtn.classList.remove('btn-danger');
                startBtn.classList.add('btn-outline-primary');
                
                localStorage.setItem('dashboardStudyTime', totalTime);
                
                const user = auth.getCurrentUser();
                if (user) {
                    const minutosEstudados = Math.floor(totalTime / 60000);
                    auth.addStudyTime(user.id, minutosEstudados);
                    updateDashboardStats();
                }
            } else {
                startTime = Date.now() - totalTime;
                startBtn.innerHTML = '<i class="fas fa-stop"></i>';
                startBtn.classList.remove('btn-outline-primary');
                startBtn.classList.add('btn-danger');
                
                timerInterval = setInterval(function() {
                    totalTime = Date.now() - startTime;
                    studyTimeEl.textContent = formatTime(totalTime);
                }, 1000);
            }
        });
    }
}

function updateDashboardStats() {
    const user = auth.getCurrentUser();
    
    if (user && user.progress) {
        document.getElementById('pontosTotal').textContent = user.progress.pontos || 0;
        document.getElementById('exerciciosCompletos').textContent = user.progress.exerciciosCompletos || 0;
        document.getElementById('simuladosRealizados').textContent = user.progress.simuladosRealizados || 0;
        document.getElementById('tempoEstudo').textContent = `${Math.floor((user.progress.tempoEstudo || 0) / 60)}h`;
        
        updateProgressBars(user.progress);
    }
}

function updateProgressBars(progress) {
    const metaPontos = document.getElementById('metaPontos');
    const metaExercicios = document.getElementById('metaExercicios');
    const metaTempo = document.getElementById('metaTempo');
    
    if (metaPontos) {
        const pontosPercent = Math.min((progress.pontos || 0) / 100 * 100, 100);
        metaPontos.style.width = `${pontosPercent}%`;
    }
    
    if (metaExercicios) {
        const exerciciosPercent = Math.min((progress.exerciciosCompletos || 0) / 10 * 100, 100);
        metaExercicios.style.width = `${exerciciosPercent}%`;
    }
    
    if (metaTempo) {
        const tempoPercent = Math.min((progress.tempoEstudo || 0) / 300 * 100, 100);
        metaTempo.style.width = `${tempoPercent}%`;
    }
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function clearDashboardTimer() {
    const startBtn = document.getElementById('dashboardStartTimer');
    const studyTimeEl = document.getElementById('dashboardStudyTime');
    
    if (startBtn && studyTimeEl) {
        startBtn.innerHTML = '<i class="fas fa-play"></i>';
        startBtn.classList.remove('btn-danger');
        startBtn.classList.add('btn-outline-primary');
        studyTimeEl.textContent = '00:00:00';
    }
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateUserInterface() {
    const user = auth.getCurrentUser();
    const userDashboard = document.getElementById('userDashboard');
    const guestBanner = document.getElementById('guestBanner');
    const welcomeMessage = document.getElementById('welcomeMessage');
    
    if (user) {
        if (userDashboard) userDashboard.style.display = 'block';
        if (guestBanner) guestBanner.style.display = 'none';
        
        if (welcomeMessage) {
            welcomeMessage.textContent = `Bem-vindo, ${user.name}!`;
        }
        
        updateDashboardStats();
        initTimerWidget();
    } else {
        if (userDashboard) userDashboard.style.display = 'none';
        if (guestBanner) guestBanner.style.display = 'block';
    }
}