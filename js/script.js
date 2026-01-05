/* ==========================================================================
   GFA PROJECT - MAIN JAVASCRIPT LOGIC (Fixed Auth & Navigation)
   ========================================================================== */

// --- 0. SICHERHEITS & AUTH CHECK ---
function checkAuth() {
    const isAuthenticated = localStorage.getItem('gfa_auth') || localStorage.getItem('gfa_logged_in');
    const path = window.location.pathname;
    const isLoginPage = path.includes('login.php');
    
    if (!isAuthenticated && !isLoginPage) {
        if (path.includes('/pages/')) {
            window.location.href = 'login.php';
        } else {
            window.location.href = 'pages/login.php';
        }
    }
}
checkAuth();

// --- Logout Funktion ---
function logout() {
    localStorage.removeItem('gfa_auth');
    localStorage.removeItem('gfa_logged_in');
    
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'login.php';
    } else {
        window.location.href = 'pages/login.php';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM ELEMENTE
    const trigger = document.getElementById('nav-trigger');
    const mobileTrigger = document.getElementById('mobile-menu-btn');
    const bottomLigenTrigger = document.getElementById('b-tab-ligen');
    const menu = document.getElementById('megamenu-panel');
    const arrow = document.getElementById('arrow-icon');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const linksContainer = document.getElementById('dynamic-links');
    const subMenu = document.getElementById('sub-menu');
    const subMenuList = document.getElementById('sub-menu-list');
    const subMenuTitle = document.getElementById('sub-menu-title');
    const cardTitle = document.getElementById('card-title');
    const cardDesc = document.getElementById('card-desc');
    const cardImage = document.getElementById('card-image');
    
    const mobileOverlay = document.getElementById('mobile-nav-overlay');
    const mobileAccContainer = document.getElementById('mobile-accordion-container');

    // --- NAVIGATION LOGIK ---
    const kontoButtons = document.querySelectorAll('.login-btn, .mobile-bottom-bar .b-tab:last-child');
    kontoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const inPagesFolder = window.location.pathname.includes('/pages/');
            const target = inPagesFolder ? 'konto.php' : 'pages/konto.php';
            if (!window.location.pathname.includes('konto.php')) {
                window.location.href = target;
            }
        });
    });

    const logoutButtons = document.querySelectorAll('.logout-btn, .logout-trigger');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(confirm("Möchten Sie sich wirklich ausloggen?")) {
                logout();
            }
        });
    });

    // 2. DATENSTRUKTUR (GFA)
    const gfaData = {
        "Deutschland": {
            landImage: "assets/laender/Deutschland.png",
            categories: {
                "Ligen": [
                    { name: "1. Bundesliga", logo: "assets/logos/Bundesliga-logo.svg.png" },
                    { name: "2. Bundesliga", logo: "assets/logos/2-Bundesliga-logo.png" }
                ],
                "Pokalwettbewerbe": [{ name: "DFB-Pokal", logo: "assets/logos/dfbpokal.png" }],
                "Teams": [
                    { name: "FC Bayern München", logo: "assets/logos/FC_Bayern_München_Logo.svg.png" },
                    { name: "Borussia Dortmund", logo: "assets/logos/Borussia_Dortmund_logo.svg.png" }
                ],
                "Statistiken": [{ name: "Ewige Tabelle" }],
                "Historie": [{ name: "Meisterliste" }]
            }
        },
        "England": {
            landImage: "assets/laender/England.png",
            categories: {
                "Ligen": [{ name: "Premier League", logo: "assets/logos/premierleague.png" }],
                "Pokalwettbewerbe": [{ name: "FA Cup" }]
            }
        },
        "Spanien": { landImage: "assets/laender/Spanien.png", categories: { "Ligen": [{ name: "La Liga" }] } },
        "Frankreich": { landImage: "assets/laender/Frankreich.png", categories: { "Ligen": [{ name: "Ligue 1" }] } },
        "Italien": { landImage: "assets/laender/Italien.png", categories: { "Ligen": [{ name: "Serie A" }] } },
        "International": { landImage: "assets/laender/Europa.png", categories: { "UEFA": [{ name: "Champions League" }] } }
    };

    let currentCountry = "Deutschland";
    const isMobile = () => window.innerWidth <= 1024;

    function setCardContent(title, desc, imagePath, isLogo = false) {
        if (!cardTitle || isMobile()) return;
        cardTitle.textContent = title;
        cardDesc.textContent = desc;
        if (imagePath && cardImage) {
            let fixedPath = imagePath;
            if (window.location.pathname.includes('/pages/') && !imagePath.startsWith('../')) {
                fixedPath = '../' + imagePath;
            }
            cardImage.style.backgroundImage = `url('${fixedPath}')`;
            cardImage.style.backgroundSize = isLogo ? "contain" : "cover";
        }
    }

    function renderCategories(country) {
        if (!linksContainer) return;
        currentCountry = country;
        linksContainer.innerHTML = '';
        const data = gfaData[country];
        if (!data) return;

        Object.keys(data.categories).forEach(catName => {
            const a = document.createElement('a');
            a.className = 'country-item';
            a.innerHTML = `<i class="fas fa-chevron-right"></i> ${catName}`;
            a.addEventListener('mouseenter', () => { if (!isMobile()) showSubDetails(catName); });
            linksContainer.appendChild(a);
        });
    }

    function showSubDetails(category) {
        if (!subMenuList) return;
        subMenuTitle.textContent = category;
        const list = gfaData[currentCountry].categories[category];
        subMenuList.innerHTML = '';
        list.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="#"><span>${item.name}</span> <i class="fas fa-chevron-right"></i></a>`;
            subMenuList.appendChild(li);
        });
        subMenu.classList.add('visible');
    }

    // Desktop Menu Trigger
    if (trigger && menu) {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = menu.classList.toggle('open');
            if (arrow) arrow.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
        });
    }

    // Mobile Menu
    if (mobileTrigger) mobileTrigger.addEventListener('click', () => mobileOverlay.classList.toggle('open'));
    if (bottomLigenTrigger) bottomLigenTrigger.addEventListener('click', () => mobileOverlay.classList.toggle('open'));

    renderCategories('Deutschland');
});