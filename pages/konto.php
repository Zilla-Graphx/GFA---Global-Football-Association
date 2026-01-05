<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>GFA - Benutzerkonto - Spilli</title>

    <link rel="stylesheet" href="../css/main.css" />

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>

    <div class="page-bg"></div>

    <div class="dashboard-wrapper">
        
        <aside class="sidebar-glass">
            <div class="sidebar-header">
                <img src="../assets/images/logos/GFA-Logo-transparent.png" alt="GFA Logo" class="sidebar-logo">
                <h3 class="nav-label">GFA ADMIN</h3>
            </div>
            <nav class="sidebar-nav">
                <a href="../index.html"><i class="fas fa-arrow-left"></i> <span class="nav-label">Startseite</span></a>
                <hr>
                <a href="#" class="active"><i class="fas fa-chart-line"></i> <span class="nav-label">Karriere</span></a>
                <a href="#"><i class="fas fa-user-cog"></i> <span class="nav-label">Einstellungen</span></a>
                <hr>
                <a href="#" class="logout"><i class="fas fa-sign-out-alt"></i> <span class="nav-label">Logout</span></a>
            </nav>
        </aside>

        <main class="content-area">
            
            <section class="profile-master-card glass-card">
                <div class="profile-left">
                    <div class="user-avatar-container">
                        <img src="../assets/images/benutzer/Mario Steinberger.png" alt="Mario Steinberger" class="user-photo">
                        <div class="online-dot"></div>
                    </div>
                    <div class="user-main-titles">
                        <h1>Spilli</h1>
                        <p class="role-text">Präsident der GFA</p>
                        <div class="badge-row">
                            <span class="mini-trophy-badge"><i class="fas fa-trophy"></i> 8x BL</span>
                            <span class="mini-trophy-badge"><i class="fas fa-trophy"></i> 4x CL</span>
                        </div>
                    </div>
                </div>

                <div class="profile-center">
                    <span class="label">Aktueller Verein</span>
                    <div class="club-display">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/1200px-Manchester_United_FC_crest.svg.png" alt="ManUtd">
                        <div class="club-names">
                            <strong>Manchester United</strong>
                            <span>Premier League | England</span>
                        </div>
                    </div>
                </div>

                <div class="profile-right">
                    <div class="big-stat-item">
                        <span class="label">Karriere-Tore</span>
                        <span class="val">1651</span>
                    </div>
                    <div class="big-stat-item">
                        <span class="label">Siegquote</span>
                        <span class="val orange">66,6%</span>
                    </div>
                </div>
            </section>

            <div class="country-separator"><img src="https://flagcdn.com/w40/de.png"> Deutschland</div>
            
            <section class="glass-table-wrap bl-style">
                <div class="table-header">
                    <div class="header-left">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Bundesliga_logo_%282017%29.svg/1200px-Bundesliga_logo_%282017%29.svg.png" class="league-logo-responsive">
                        <h2>Bundesliga</h2>
                    </div>
                    <div class="header-records">
                        <div class="record-item">Höchster Sieg: <span class="val">12:0</span></div>
                        <div class="record-item">Höchste Niederlage: <span class="val">0:7</span></div>
                    </div>
                </div>

                <div class="excel-data-area">
                    <div class="table-responsive">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Statistik</th><th>Spiele</th><th>S</th><th>U</th><th>N</th><th>Pkt</th><th>Tore</th><th>G-Tore</th><th>Diff</th><th>Quote</th><th>Pkt/S</th><th>T/S</th><th>Ggt/S</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="total-row bl-total-line">
                                    <td>11 Saisons</td><td>353</td><td>238</td><td>61</td><td>54</td><td>775</td><td>818</td><td>380</td><td>+438</td><td>67,42%</td><td>2,20</td><td>2,32</td><td>1,08</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="expand-trigger" onclick="toggleTable('bl-details')">
                        <span>Saisondetails anzeigen</span>
                        <i class="fas fa-chevron-down" id="bl-icon"></i>
                    </div>

                    <div id="bl-details" class="collapsible-content">
                        <div class="table-responsive">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Saison</th><th>Spiele</th><th>S</th><th>U</th><th>N</th><th>Pkt</th><th>Tore</th><th>G-Tore</th><th>Diff</th><th>Quote</th><th>Platz</th><th>Verein</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>2021-3</td><td>34</td><td>26</td><td>3</td><td>5</td><td>81</td><td>85:28</td><td>+57</td><td>76,5%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2022-1</td><td>34</td><td>21</td><td>6</td><td>7</td><td>69</td><td>81:40</td><td>+41</td><td>61,7%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2022-2</td><td>34</td><td>20</td><td>6</td><td>8</td><td>66</td><td>75:40</td><td>+35</td><td>58,8%</td><td>2.</td><td>Wolfsburg</td></tr>
                                    <tr><td>2022-3</td><td>34</td><td>24</td><td>4</td><td>6</td><td>76</td><td>88:38</td><td>+50</td><td>70,6%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2023-1</td><td>34</td><td>22</td><td>5</td><td>7</td><td>71</td><td>80:44</td><td>+36</td><td>64,7%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2023-2</td><td>34</td><td>18</td><td>8</td><td>8</td><td>62</td><td>66:34</td><td>+32</td><td>52,9%</td><td>3.</td><td>Wolfsburg</td></tr>
                                    <tr><td>2023-3</td><td>34</td><td>23</td><td>7</td><td>4</td><td>76</td><td>75:44</td><td>+31</td><td>67,6%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2024-1</td><td>34</td><td>25</td><td>5</td><td>4</td><td>80</td><td>90:38</td><td>+52</td><td>73,5%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                    <tr><td>2024-2</td><td>34</td><td>21</td><td>6</td><td>7</td><td>69</td><td>78:32</td><td>+46</td><td>61,8%</td><td>2.</td><td>Wolfsburg</td></tr>
                                    <tr><td>2024-3</td><td>13</td><td>10</td><td>3</td><td>0</td><td>33</td><td>35:9</td><td>+26</td><td>76,9%</td><td>3.</td><td>Wolfsburg</td></tr>
                                    <tr><td>2025-3</td><td>34</td><td>29</td><td>3</td><td>2</td><td>90</td><td>106:23</td><td>+83</td><td>85,3%</td><td>1. (M)</td><td>Wolfsburg</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <div class="country-separator"><img src="https://flagcdn.com/w40/gb-eng.png"> England</div>
            
            <section class="glass-table-wrap pl-style">
                <div class="table-header">
                    <div class="header-left">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/1200px-Premier_League_Logo.svg.png" class="league-logo-responsive">
                        <h2>Premier League</h2>
                    </div>
                    <div class="header-records">
                        <div class="record-item">Höchster Sieg: <span class="val">9:1</span></div>
                    </div>
                </div>

                <div class="excel-data-area">
                    <div class="table-responsive">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Statistik</th><th>Spiele</th><th>S</th><th>U</th><th>N</th><th>Pkt</th><th>Tore</th><th>Diff</th><th>Quote</th><th>Titel</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="total-row pl-total-line">
                                    <td>6 Saisons</td><td>187</td><td>142</td><td>24</td><td>21</td><td>450</td><td>512:185</td><td>+327</td><td>75,9%</td><td class="gold-text">6</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="expand-trigger" onclick="toggleTable('pl-details')">
                        <span>Saisondetails anzeigen</span>
                        <i class="fas fa-chevron-down" id="pl-icon"></i>
                    </div>

                    <div id="pl-details" class="collapsible-content">
                        <div class="table-responsive">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>Saison</th><th>Spiele</th><th>S</th><th>U</th><th>N</th><th>Pkt</th><th>Tore</th><th>Diff</th><th>Quote</th><th>Platz</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>2023-3</td><td>38</td><td>29</td><td>4</td><td>5</td><td>91</td><td>84:32</td><td>+52</td><td>76,3%</td><td>1. (M)</td></tr>
                                    <tr><td>2024-1</td><td>38</td><td>26</td><td>5</td><td>7</td><td>83</td><td>85:42</td><td>+43</td><td>68,4%</td><td>3.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <nav class="mobile-nav">
            <a href="../index.html" class="nav-item">
                <i class="fas fa-home"></i>
                <span>Home</span>
            </a>
            <a href="#" class="nav-item active">
                <i class="fas fa-chart-line"></i>
                <span>Karriere</span>
            </a>
            <a href="#" class="nav-item">
                <i class="fas fa-trophy"></i>
                <span>Titel</span>
            </a>
            <a href="#" class="nav-item">
                <i class="fas fa-cog"></i>
                <span>Optionen</span>
            </a>
        </nav>
    </div>

    <script>
        function toggleTable(id) {
            const content = document.getElementById(id);
            const iconId = id.substring(0, 2) + '-icon';
            const icon = document.getElementById(iconId);
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                icon.style.transform = "rotate(0deg)";
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
                icon.style.transform = "rotate(180deg)";
            }
        }
    </script>
</body>
</html>