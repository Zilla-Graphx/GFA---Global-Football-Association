/* ==========================================================================
   GFA PROJECT - MAIN JAVASCRIPT LOGIC (Fixed Auth & Navigation)
   ========================================================================== */

// --- 0. SICHERHEITS & AUTH CHECK ---
function checkAuth() {
    // Wir prüfen beide möglichen Keys, um sicherzugehen
    const isAuthenticated = localStorage.getItem('gfa_auth') || localStorage.getItem('gfa_logged_in');
    const path = window.location.pathname;
    
    // Prüfen ob wir auf der Login-Seite sind
    const isLoginPage = path.includes('login.html');
    
    // Wenn NICHT eingeloggt und NICHT auf Login-Seite -> Rauswerfen
    if (!isAuthenticated && !isLoginPage) {
        if (path.includes('/pages/')) {
            window.location.href = 'login.html';
        } else {
            window.location.href = 'pages/login.html';
        }
    }
}
checkAuth();

// --- Logout Funktion ---
function logout() {
    localStorage.removeItem('gfa_auth');
    localStorage.removeItem('gfa_logged_in'); // Beide Keys löschen
    
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'pages/login.html';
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
    
    // Desktop "KONTO" Button & Mobile Bottom Bar "Konto" Icon
    const kontoButtons = document.querySelectorAll('.login-btn, .mobile-bottom-bar .b-tab:last-child');
    
    kontoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const inPagesFolder = window.location.pathname.includes('/pages/');
            const target = inPagesFolder ? 'konto.html' : 'pages/konto.html';
            
            if (!window.location.pathname.includes('konto.html')) {
                window.location.href = target;
            }
        });
    });

    // Buttons, die den LOGOUT auslösen
    const logoutButtons = document.querySelectorAll('.logout-btn, .logout-trigger');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(confirm("Möchten Sie sich wirklich ausloggen?")) {
                logout();
            }
        });
    });


    // 2. DATENSTRUKTUR (GFA) - VOLLSTÄNDIG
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
                    { name: "Borussia Dortmund", logo: "assets/logos/Borussia_Dortmund_logo.svg.png" },
                    { name: "RB Leipzig", logo: "assets/logos/RB_Leipzig_logo.svg.png" },
                    { name: "Bayer 04 Leverkusen", logo: "assets/logos/Bayer_04_Leverkusen_logo.svg.png" },
                    { name: "VfL Wolfsburg", logo: "assets/logos/FC_Bayern_München_Logo.svg.png" }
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
        "Spanien": { 
            landImage: "assets/laender/Spanien.png", 
            categories: { "Ligen": [{ name: "La Liga" }] } 
        },
        "Frankreich": { 
            landImage: "assets/laender/Frankreich.png", 
            categories: { "Ligen": [{ name: "Ligue 1" }] } 
        },
        "Italien": { 
            landImage: "assets/laender/Italien.png", 
            categories: { "Ligen": [{ name: "Serie A" }] } 
        },
        "International": {
            landImage: "assets/laender/Europa.png",
            categories: { "UEFA": [{ name: "Champions League" }, { name: "Europa League" }] }
        },
        "Global": {
            landImage: "assets/laender/World.png",
            categories: { "FIFA": [{ name: "Weltmeisterschaft" }] }
        }
    };

    let currentCountry = "Deutschland";
    const isMobile = () => window.innerWidth <= 1024;

    // --- 3. CARD LOGIK ---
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
            cardImage.style.opacity = "0.6";
            cardImage.style.backgroundSize = isLogo ? "contain" : "cover";
        }
    }

    // --- 4. RENDERING LOGIK ---
    function renderCategories(country) {
        if (!linksContainer) return;
        currentCountry = country;
        linksContainer.innerHTML = '';
        if (subMenuList) subMenuList.innerHTML = ''; 
        if (subMenu) subMenu.classList.remove('visible');
        
        const data = gfaData[country];
        if (!data) return;

        Object.keys(data.categories).forEach(catName => {
            const a = document.createElement('a');
            a.className = 'country-item';
            a.innerHTML = `<i class="fas fa-chevron-right"></i> ${catName}`;
            
            const handleCategoryAction = () => {
                document.querySelectorAll('.country-item').forEach(i => i.classList.remove('active'));
                a.classList.add('active');
                showSubDetails(catName);
                if (!isMobile()) setCardContent(catName, `Verbands-Sektion: ${catName}`, data.landImage, false);
            };

            a.addEventListener('mouseenter', () => { if (!isMobile()) handleCategoryAction(); });
            a.addEventListener('click', (e) => { if (isMobile()) { e.preventDefault(); handleCategoryAction(); } });
            linksContainer.appendChild(a);
        });

        if (!isMobile()) {
            const subText = country === "Deutschland" ? "Bundesliga" : country;
            setCardContent(country, `Alle Details zu der ${subText} und mehr!`, data.landImage, false);
        }
    }

    function showSubDetails(category) {
        if (!subMenuTitle || !subMenuList) return;
        subMenuTitle.textContent = category;
        const list = gfaData[currentCountry].categories[category];
        subMenuList.innerHTML = '';
        
        list.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = "#";
            a.innerHTML = `<span>${item.name}</span> <i class="fas fa-chevron-right"></i>`;
            
            const handleSubAction = () => {
                if (!isMobile()) setCardContent(item.name, `${item.name} Details`, item.logo || gfaData[currentCountry].landImage, !!item.logo);
            };

            a.addEventListener('mouseenter', () => { if (!isMobile()) handleSubAction(); });
            a.addEventListener('click', (e) => { if (isMobile()) e.preventDefault(); });

            li.appendChild(a);
            subMenuList.appendChild(li);
        });
        subMenu.classList.add('visible');
    }

    // --- 5. MOBILE APP LOGIK ---
    function toggleMobileMenu() {
        if (!mobileOverlay) return;
        const isOpen = mobileOverlay.classList.toggle('open');
        if (mobileTrigger) {
            mobileTrigger.classList.toggle('is-active');
            const icon = mobileTrigger.querySelector('i');
            if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
        }
        document.body.style.overflow = isOpen ? "hidden" : "auto";
    }

    if (mobileTrigger) mobileTrigger.addEventListener('click', (e) => { e.preventDefault(); toggleMobileMenu(); });
    if (bottomLigenTrigger) bottomLigenTrigger.addEventListener('click', (e) => { e.preventDefault(); toggleMobileMenu(); });

    // --- 6. MENÜ STEUERUNG (Desktop) ---
    function closeDesktopMenu() {
        if (menu && menu.classList.contains('open')) {
            menu.classList.remove('open');
            if (arrow) arrow.style.transform = "rotate(0deg)";
        }
    }

    window.addEventListener('scroll', () => { if (!isMobile() && menu && menu.classList.contains('open')) closeDesktopMenu(); });

    if (trigger) {
        trigger.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (isMobile()) return;
            const isOpen = menu.classList.toggle('open');
            if (arrow) arrow.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => { if (!isMobile()) {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCategories(btn.getAttribute('data-tab'));
        }});
    });

    document.addEventListener('click', (e) => {
        if (menu && menu.classList.contains('open') && !menu.contains(e.target) && e.target !== trigger) closeDesktopMenu();
    });

    // --- 7. MOBILE AKKORDEON ---
    function initMobileAccordion() {
        if (!mobileAccContainer) return;
        mobileAccContainer.innerHTML = '';
        Object.keys(gfaData).forEach(country => {
            const btn = document.createElement('button');
            btn.className = 'm-acc-btn';
            btn.innerHTML = `${country} <i class="fas fa-plus"></i>`;
            const content = document.createElement('div');
            content.className = 'm-acc-content';
            content.style.display = 'none';

            Object.keys(gfaData[country].categories).forEach(cat => {
                gfaData[country].categories[cat].forEach(item => {
                    const a = document.createElement('a');
                    a.href = "#"; a.className = 'm-sub-item'; a.textContent = item.name;
                    content.appendChild(a);
                });
            });

            btn.addEventListener('click', () => {
                const isOpen = content.style.display === 'block';
                content.style.display = isOpen ? 'none' : 'block';
                btn.classList.toggle('active', !isOpen);
                btn.querySelector('i').className = isOpen ? 'fas fa-plus' : 'fas fa-minus';
            });
            mobileAccContainer.appendChild(btn);
            mobileAccContainer.appendChild(content);
        });
    }

    initMobileAccordion();
    renderCategories('Deutschland');
});