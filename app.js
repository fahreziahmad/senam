class App {
    constructor() {
        this.currentView = 'home';
        this.init();
    }

    showView(viewId, navBtnId = null) {
        // Hide all views
        const views = document.querySelectorAll('#app .view');
        views.forEach(view => view.classList.remove('active'));
        
        // Show target view
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.add('active');
            this.currentView = viewId;
        }
        
        // Update nav active state
        if (navBtnId) {
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => item.classList.remove('active'));
            const activeNav = document.getElementById(navBtnId);
            if (activeNav) {
                activeNav.classList.add('active');
            }
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showHome(event) {
        event?.preventDefault();
        this.showView('home', 'nav-btn-home');
    }

    showLogin() {
        this.showView('login');
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('fitmove-theme', newTheme);
    }

    handleDashSearch(query) {
        const grid = document.getElementById('user-module-grid');
        const cards = document.querySelectorAll('.course-card');
        const searchTerm = query.toLowerCase().trim();
        let found = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('h4').innerText.toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease forwards';
                found++;
            } else {
                card.style.display = 'none';
            }
        });

        // Handle No Results state
        let emptyMsg = document.getElementById('search-empty-msg');
        if (found === 0) {
            if (!emptyMsg) {
                emptyMsg = document.createElement('div');
                emptyMsg.id = 'search-empty-msg';
                emptyMsg.style.cssText = 'grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);';
                emptyMsg.innerHTML = `
                    <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                    <h3>Wah, modul "${query}" tidak ditemukan</h3>
                    <p>Coba kata kunci lain seperti "HIIT" atau "Tera"</p>
                `;
                grid.appendChild(emptyMsg);
            }
        } else {
            if (emptyMsg) emptyMsg.remove();
        }
    }

    showStatsModal() {
        const modal = document.getElementById('crud-modal');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('crud-form');
        
        title.innerText = "Laporan Kesehatan Mingguan";
        form.innerHTML = `
            <div style="text-align: center;">
                <div class="glass-card" style="display: inline-block; padding: 1.5rem; border-radius: 2rem; margin-bottom: 2rem; background: linear-gradient(135deg, var(--primary-glow), transparent);">
                    <div style="font-size: 3rem;">📊</div>
                </div>
                <h3 style="margin-bottom: 1rem;">Ringkasan Performa</h3>
                <p style="color: var(--text-secondary); margin-bottom: 2rem;">Berdasarkan aktivitas 7 hari terakhir, Anda telah mencapai <strong style="color: var(--primary);">85%</strong> dari target mingguan.</p>
                
                <div style="width: 100%; background: var(--bg-dark); height: 12px; border-radius: 10px; margin: 2rem 0; overflow: hidden; border: 1px solid var(--glass-border);">
                    <div style="width: 85%; background: linear-gradient(90deg, var(--primary), var(--accent)); height: 100%; box-shadow: 0 0 20px var(--primary-glow);"></div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; text-align: left;">
                    <div class="glass-card" style="padding: 1rem;">
                        <span style="font-size: 0.7rem; color: var(--text-muted);">KALORI TERBAKAR</span>
                        <div style="font-size: 1.2rem; font-weight: 800;">14.2k <small style="font-weight: 400; font-size: 0.7rem;">kkal</small></div>
                    </div>
                    <div class="glass-card" style="padding: 1rem;">
                        <span style="font-size: 0.7rem; color: var(--text-muted);">TOTAL LANGKAH</span>
                        <div style="font-size: 1.2rem; font-weight: 800;">68.402</div>
                    </div>
                    <div class="glass-card" style="padding: 1rem;">
                        <span style="font-size: 0.7rem; color: var(--text-muted);">RATA-RATA HR</span>
                        <div style="font-size: 1.2rem; font-weight: 800;">72 <small style="font-weight: 400; font-size: 0.7rem;">bpm</small></div>
                    </div>
                    <div class="glass-card" style="padding: 1rem;">
                        <span style="font-size: 0.7rem; color: var(--text-muted);">WAKTU TIDUR</span>
                        <div style="font-size: 1.2rem; font-weight: 800;">7.8 <small style="font-weight: 400; font-size: 0.7rem;">jam</small></div>
                    </div>
                </div>
                
                <button type="button" class="btn btn-primary btn-glow" onclick="app.closeModal('crud-modal')" style="width:100%; margin-top:2rem;">Selesai</button>
            </div>
        `;
        modal.classList.add('active');
    }

    scrollToSchedule() {
        const schedule = document.querySelector('.glass-panel h3[style*="1.8rem"]')?.closest('.glass-panel');
        if (schedule) {
            schedule.scrollIntoView({ behavior: 'smooth', block: 'center' });
            schedule.style.borderColor = 'var(--primary)';
            schedule.style.boxShadow = '0 0 40px var(--primary-glow)';
            setTimeout(() => {
                schedule.style.borderColor = 'var(--glass-border)';
                schedule.style.boxShadow = 'var(--shadow-lg)';
            }, 2000);
        }
    }

    scrollToBMI() {
        const bmiCard = document.querySelector('.bmi-calculator');
        if (bmiCard) {
            bmiCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            bmiCard.style.borderColor = 'var(--primary)';
            bmiCard.style.boxShadow = '0 0 40px var(--primary-glow)';
            setTimeout(() => {
                bmiCard.style.borderColor = 'var(--glass-border)';
                bmiCard.style.boxShadow = 'none';
            }, 2000);
        }
    }

    showSettingsModal() {
        const modal = document.getElementById('crud-modal');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('crud-form');
        
        const currentName = document.getElementById('profile-display-name')?.innerText || 'Lionel Messi';
        const currentWeight = document.getElementById('profile-display-weight')?.innerText.replace(' kg', '') || '75';
        const currentHeight = document.getElementById('profile-display-height')?.innerText.replace(' cm', '') || '170';
        const currentAge = document.getElementById('profile-display-age')?.innerText.replace(' yrs', '') || '36';

        title.innerText = "Pengaturan Profil";
        form.innerHTML = `
            <div style="display: grid; gap: 0.5rem;">
                <div class="form-group">
                    <label>Foto Profil</label>
                    <input type="file" id="settings-photo" class="elegant-input" accept="image/*" style="padding: 0.75rem;">
                </div>
                <div class="form-group">
                    <label>Nama Lengkap</label>
                    <input type="text" id="settings-name" class="elegant-input" value="${currentName}">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label>Berat (kg)</label>
                        <input type="number" id="settings-weight" class="elegant-input" value="${currentWeight}">
                    </div>
                    <div class="form-group">
                        <label>Tinggi (cm)</label>
                        <input type="number" id="settings-height" class="elegant-input" value="${currentHeight}">
                    </div>
                    <div class="form-group">
                        <label>Usia</label>
                        <input type="number" id="settings-age" class="elegant-input" value="${currentAge}">
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem; padding: 1.5rem; background: var(--bg-dark); border-radius: var(--radius-lg); border: 1px solid var(--glass-border); margin-bottom: 2rem;">
                    <input type="checkbox" id="settings-notif" checked style="width: 24px; height: 24px; accent-color: var(--primary); cursor: pointer;"> 
                    <label for="settings-notif" style="margin: 0; font-size: 1rem; cursor: pointer;">Terima Notifikasi Harian</label>
                </div>
                <button type="button" class="btn btn-primary btn-glow" onclick="app.saveProfile()" style="width:100%;">Simpan Perubahan</button>
            </div>
        `;
        modal.classList.add('active');
    }

    saveProfile() {
        const name = document.getElementById('settings-name').value;
        const weight = document.getElementById('settings-weight').value;
        const height = document.getElementById('settings-height').value;
        const age = document.getElementById('settings-age').value;
        const photoInput = document.getElementById('settings-photo');

        // Update Text Info
        const welcomeText = document.querySelector('.welcome h2');
        if (welcomeText) welcomeText.innerText = `Halo, ${name} ✨`;
        
        document.getElementById('profile-display-name').innerText = name;
        document.getElementById('profile-display-weight').innerText = `${weight} kg`;
        document.getElementById('profile-display-height').innerText = `${height} cm`;
        document.getElementById('profile-display-age').innerText = `${age} yrs`;

        // Update Photo if selected
        if (photoInput.files && photoInput.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('profile-display-img').src = e.target.result;
                // Also update secondary profile imgs if any
                document.querySelectorAll('.profile-img').forEach(img => img.src = e.target.result);
            };
            reader.readAsDataURL(photoInput.files[0]);
        }

        this.closeModal('crud-modal');
        alert('Profil berhasil diperbarui!');
    }

    switchChart(type) {
        const btnAct = document.getElementById('btn-chart-activity');
        const btnWeight = document.getElementById('btn-chart-weight');
        
        if (type === 'activity') {
            btnAct?.classList.add('active');
            btnWeight?.classList.remove('active');
            this.updateActivity('weekly');
        } else {
            btnWeight?.classList.add('active');
            btnAct?.classList.remove('active');
            this.updateActivity('weight');
        }
    }

    updateActivity(period) {
        const chart = document.getElementById('activity-chart');
        if (!chart) return;

        const data = {
            weekly: {
                points: [40, 75, 45, 90, 65, 80, 55],
                compare: [30, 60, 50, 70, 55, 65, 45],
                labels: ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'],
                insight: 'Aktivitas Anda naik 12% dibanding minggu lalu! 🔥',
                unit: '%'
            },
            weight: {
                points: [78, 77.5, 77, 76.2, 75.8, 75, 74.5],
                compare: [79, 78.5, 78, 77.5, 77, 76.5, 76],
                labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'],
                insight: 'Progres penurunan berat badan sangat stabil. Lanjutkan!',
                unit: 'kg'
            }
        };

        const current = data[period] || data.weekly;
        const pts = current.points;
        const comp = current.compare;
        
        // Calculate Stats
        const avg = (pts.reduce((a, b) => a + b, 0) / pts.length).toFixed(1);
        const peak = Math.max(...pts);
        
        document.getElementById('chart-avg').innerText = `${avg}${current.unit}`;
        document.getElementById('chart-peak').innerText = `${peak}${current.unit}`;
        document.getElementById('chart-status').innerText = pts[pts.length-1] < pts[0] && period === 'weight' ? 'Menurun (Bagus)' : 'Meningkat';

        // Build SVG
        const width = 600;
        const height = 200;
        const padding = 20;
        const chartW = width - (padding * 2);
        const chartH = height - (padding * 2);
        const step = chartW / (pts.length - 1);
        
        // Scaling
        const minVal = Math.min(...pts, ...comp) * 0.9;
        const maxVal = Math.max(...pts, ...comp) * 1.1;
        const range = maxVal - minVal;
        
        const getY = (val) => padding + (chartH - ((val - minVal) * chartH / range));

        // Create paths
        let mainPath = `M ${padding} ${getY(pts[0])}`;
        let compPath = `M ${padding} ${getY(comp[0])}`;
        let areaPath = `M ${padding} ${getY(pts[0])}`;

        pts.forEach((p, i) => {
            if (i === 0) return;
            const x = padding + (i * step);
            const y = getY(p);
            mainPath += ` L ${x} ${y}`;
            areaPath += ` L ${x} ${y}`;
        });
        
        comp.forEach((p, i) => {
            if (i === 0) return;
            compPath += ` L ${padding + (i * step)} ${getY(p)}`;
        });

        areaPath += ` L ${padding + chartW} ${height - padding} L ${padding} ${height - padding} Z`;

        chart.innerHTML = `
            <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: 100%; overflow: visible;">
                <defs>
                    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style="stop-color: var(--primary); stop-opacity: 0.2" />
                        <stop offset="100%" style="stop-color: var(--primary); stop-opacity: 0" />
                    </linearGradient>
                </defs>
                <!-- Grid -->
                <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="var(--glass-border)" stroke-dasharray="4" />
                <line x1="${padding}" y1="${padding + (chartH / 2)}" x2="${width - padding}" y2="${padding + (chartH / 2)}" stroke="var(--glass-border)" stroke-dasharray="4" />
                <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--glass-border)" />
                
                <!-- Comparison Line (Ghost) -->
                <path d="${compPath}" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="6" opacity="0.3" />
                
                <!-- Main Area -->
                <path d="${areaPath}" fill="url(#areaGrad)" />
                
                <!-- Main Line -->
                <path d="${mainPath}" fill="none" stroke="var(--primary)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px var(--primary-glow));" />
                
                <!-- Data Points -->
                ${pts.map((p, i) => `
                    <circle cx="${padding + (i * step)}" cy="${getY(p)}" r="5" fill="var(--bg-surface)" stroke="var(--primary)" stroke-width="3" />
                `).join('')}
            </svg>
            <div style="display: flex; justify-content: space-between; margin-top: 1rem; color: var(--text-muted); font-size: 0.7rem; font-weight: 800; padding: 0 ${padding}px;">
                ${current.labels.map(l => `<span>${l}</span>`).join('')}
            </div>
            <div class="chart-insight" style="margin-top: 1.5rem; padding: 0.8rem; background: rgba(var(--primary-rgb), 0.05); border-radius: var(--radius-md); border: 1px solid var(--glass-border); font-size: 0.8rem; display: flex; align-items: center; gap: 10px;">
                <span>💡</span>
                <p style="margin: 0; color: var(--text-secondary);">${current.insight}</p>
            </div>
        `;
    }

    updateSchedule(period) {
        const list = document.getElementById('schedule-list');
        if (!list) return;

        const data = {
            daily: [
                { title: 'Cardio Session', time: '08:00 AM', duration: '45 min', color: 'var(--primary)' },
                { title: 'Yoga Flow', time: '04:00 PM', duration: '30 min', color: 'var(--secondary)' }
            ],
            weekly: [
                { title: 'Cardio Session', time: 'Senin - 08:00', duration: '45 min', color: 'var(--primary)' },
                { title: 'Yoga Flow', time: 'Rabu - 16:00', duration: '30 min', color: 'var(--secondary)' },
                { title: 'HIIT Workout', time: 'Jumat - 07:00', duration: '20 min', color: 'var(--accent)' },
                { title: 'Zumba Class', time: 'Sabtu - 09:00', duration: '60 min', color: 'var(--primary)' }
            ],
            monthly: [
                { title: 'Fitness Assessment', time: 'Minggu 1', duration: '60 min', color: 'var(--accent)' },
                { title: 'Marathon Preparation', time: 'Minggu 2', duration: '90 min', color: 'var(--primary)' },
                { title: 'Diet Consultation', time: 'Minggu 3', duration: '45 min', color: 'var(--secondary)' },
                { title: 'Monthly Progress', time: 'Minggu 4', duration: '30 min', color: 'var(--primary)' }
            ]
        };

        const currentData = data[period] || data.weekly;
        
        list.style.opacity = '0';
        setTimeout(() => {
            list.innerHTML = currentData.map(item => `
                <div class="s-item animate-fade-up">
                    <div class="s-dot" style="background: ${item.color}; box-shadow: 0 0 10px ${item.color}"></div>
                    <div>
                        <strong>${item.title}</strong>
                        <p style="font-size: 0.8rem; color: var(--text-secondary);">${item.time} - ${item.duration}</p>
                    </div>
                </div>
            `).join('');
            list.style.opacity = '1';
        }, 300);
    }

    init() {
        // Elements
        this.btnLogOut = document.getElementById('btn-logout');
        this.btnLoginTrigger = document.getElementById('btn-login-trigger');

        // Load Theme
        const savedTheme = localStorage.getItem('fitmove-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Load modules from localStorage or use default
        const defaultModules = [
            { id: 1, title: 'Aerobik Ringan', views: '2.1k', videoUrl: 'https://www.youtube.com/embed/vSThNlE1snE' },
            { id: 2, title: 'Senam Tera', views: '1.4k', videoUrl: 'https://www.youtube.com/embed/Alduh1sDz1c' },
            { id: 3, title: 'HIIT Cardio', views: '3.8k', videoUrl: 'https://www.youtube.com/embed/uTo2m16eJqI' }
        ];

        const savedModules = localStorage.getItem('fitmove-modules');
        if (savedModules) {
            const parsed = JSON.parse(savedModules);
            // Hard reset if we detect the broken old data "senam mantap"
            if (parsed.some(m => m.title.toLowerCase().includes('mantap'))) {
                localStorage.removeItem('fitmove-modules');
                this.modules = defaultModules;
            } else {
                this.modules = parsed.length > 0 ? parsed : defaultModules;
            }
        } else {
            this.modules = defaultModules;
        }

        // Save to localStorage when modules change
        this.saveModules = () => {
            localStorage.setItem('fitmove-modules', JSON.stringify(this.modules));
        };

        // Load activities from localStorage
        const savedActivities = localStorage.getItem('fitmove-activities');
        this.activities = savedActivities ? JSON.parse(savedActivities) : [
            { user: 'Budi Susanto', module: 'Senam Tera', time: '10:20 AM', duration: '15 min', status: 'Offline' },
            { user: 'Siti Aminah', module: 'Cardio HIIT', time: '09:15 AM', duration: '20 min', status: 'Offline' }
        ];

        this.saveActivities = () => {
            localStorage.setItem('fitmove-activities', JSON.stringify(this.activities));
        };

        this.instructions = {
            kepala: {
                title: "Teknik Senam Kepala",
                icon: "💆‍♂️",
                imgBase: "assets/senam_kepala.png",
                steps: [
                    { text: "Tundukkan kepala ke depan perlahan, tahan 8 hitungan untuk merenggangkan leher belakang." },
                    { text: "Tengadahkan kepala ke atas secara lembut, rasakan tarikan pada area tenggorokan." },
                    { text: "Tengokkan kepala secara maksimal ke kanan dan kiri untuk fleksibilitas otot samping." },
                    { text: "Patahkan kepala ke samping bahu tanpa mengangkat bahu Anda." }
                ]
            },
            tangan: {
                title: "Teknik Senam Tangan",
                icon: "💪",
                imgBase: "assets/senam_tangan.png",
                steps: [
                    { text: "Luruskan satu lengan ke depan dada, tarik menggunakan tangan lainnya untuk peregangan bahu." },
                    { text: "Lipat satu lengan di belakang leher, tekan siku ke bawah perlahan untuk trisep." },
                    { text: "Rentangkan kedua tangan lebar ke samping sejajar dengan bahu untuk membuka dada." },
                    { text: "Putar bahu ke arah depan dan belakang secara bergantian dalam gerakan melingkar." }
                ]
            },
            badan: {
                title: "Teknik Senam Badan",
                icon: "🧍‍♂️",
                imgBase: "assets/senam_badan.png",
                steps: [
                    { text: "Bungkukkan badan ke depan, usahakan jari tangan mendekati ujung kaki Anda." },
                    { text: "Lentingkan badan ke belakang secara perlahan dengan tangan menyangga pinggang." },
                    { text: "Miringkan badan ke kanan dan kiri dengan merentangkan satu tangan ke atas." },
                    { text: "Putar pinggul membentuk lingkaran besar untuk mobilitas tulang belakang bawah." }
                ]
            },
            kaki: {
                title: "Teknik Senam Kaki",
                icon: "🦵",
                imgBase: "assets/senam_kaki.png",
                steps: [
                    { text: "Angkat satu lutut ke arah dada dan tahan dengan stabil untuk melatih keseimbangan." },
                    { text: "Tekuk kaki ke belakang hingga tumit menyentuh area gluteus, pegang ujung kaki." },
                    { text: "Luruskan satu kaki ke depan sementara lutut kaki tumpuan ditekuk sedikit." },
                    { text: "Lakukan gerakan lunge statis untuk memperkuat otot paha depan dan belakang." }
                ]
            }
        };

        // Event Listeners
        if (this.btnLogOut) {
            this.btnLogOut.addEventListener('click', () => this.logout());
        }

        // Render Data
        this.initUserData();
        this.renderAdminModules();
        this.renderAdminActivities();
        this.renderAdminStats();
        this.renderAdminLeaderboard();
        this.renderUserModules();
        this.renderUserSchedules();
        this.updateSchedule('weekly');
        this.updateActivity('weekly');
    }

    initUserData() {
        const savedData = localStorage.getItem('fitmove-user-data');
        let data = savedData ? JSON.parse(savedData) : null;
        
        // Safety check: if data exists but is old (missing schedules), fix it
        if (data && !data.schedules) {
            data.schedules = [
                { id: 1, title: 'Cardio Pagi', day: 'Senin', time: '07:00', completed: false },
                { id: 2, title: 'Yoga Relaksasi', day: 'Rabu', time: '16:00', completed: true }
            ];
        }

        this.userData = data || {
            level: 1,
            xp: 0,
            streak: 3,
            water: 0,
            weightHistory: [78, 77.5, 77, 76.2, 75.8, 75],
            badges: ['Early Bird', 'Consistency'],
            ratings: {},
            schedules: [
                { id: 1, title: 'Cardio Pagi', day: 'Senin', time: '07:00', completed: false },
                { id: 2, title: 'Yoga Relaksasi', day: 'Rabu', time: '16:00', completed: true }
            ]
        };

        this.saveUserData = () => {
            localStorage.setItem('fitmove-user-data', JSON.stringify(this.userData));
        };

        this.updateUserDataUI();
    }

    updateUserDataUI() {
        // Header
        const elLevel = document.getElementById('user-level');
        const elXP = document.getElementById('user-points');
        const elStreak = document.getElementById('user-streak');
        if (elLevel) elLevel.innerText = this.userData.level;
        if (elXP) elXP.innerText = this.userData.xp;
        if (elStreak) elStreak.innerText = this.userData.streak;

        // Stats
        const elWater = document.getElementById('stat-water');
        if (elWater) elWater.innerHTML = `${this.userData.water} <small>L</small>`;

        const weight = parseFloat(document.getElementById('profile-display-weight')?.innerText) || 75;
        const height = parseFloat(document.getElementById('profile-display-height')?.innerText) || 170;
        this.updateBMIStat(weight, height);

        // Badges
        const badgeCont = document.getElementById('badge-container');
        if (badgeCont) {
            const icons = { 'Early Bird': '🌅', 'Consistency': '🔥', 'Fitness Master': '🏆', 'Water Hero': '💧' };
            badgeCont.innerHTML = this.userData.badges.map(b => `<span class="badge-mini" title="${b}">${icons[b] || '🏅'}</span>`).join('');
        }

        this.renderUserSchedules();
    }

    renderUserSchedules() {
        const grid = document.getElementById('user-schedule-grid');
        if (!grid) return;

        if (!this.userData?.schedules || this.userData.schedules.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">Belum ada jadwal. Klik "+ Buat Jadwal" untuk memulai!</div>`;
            return;
        }

        grid.innerHTML = this.userData.schedules.map(s => `
            <div class="glass-card s-item animate-fade-up ${s.completed ? 'completed' : ''}" style="border-left: 4px solid ${s.completed ? 'var(--primary)' : 'var(--accent)'}; padding: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <strong style="font-size: 1.1rem; display: block; margin-bottom: 5px; ${s.completed ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${s.title}</strong>
                        <span style="font-size: 0.85rem; color: var(--text-secondary);">📅 ${s.day} • 🕒 ${s.time}</span>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-outline btn-sm" onclick="app.toggleSchedule(${s.id})" style="padding: 5px 10px; min-width: auto;">${s.completed ? '↩️' : '✅'}</button>
                        <button class="btn btn-outline btn-sm" onclick="app.deleteSchedule(${s.id})" style="padding: 5px 10px; min-width: auto; border-color: #ef4444; color: #ef4444;">&times;</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    showAddScheduleModal() {
        const modal = document.getElementById('crud-modal');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('crud-form');

        title.innerText = "Buat Jadwal Baru";
        form.innerHTML = `
            <div style="display: grid; gap: 1rem;">
                <div class="form-group">
                    <label>Nama Latihan</label>
                    <input type="text" id="sch-title" class="elegant-input" placeholder="Contoh: Senam Aerobik" required>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label>Hari</label>
                        <select id="sch-day" class="elegant-input">
                            <option>Senin</option><option>Selasa</option><option>Rabu</option>
                            <option>Kamis</option><option>Jumat</option><option>Sabtu</option>
                            <option>Minggu</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Jam</label>
                        <input type="time" id="sch-time" class="elegant-input" required>
                    </div>
                </div>
                <button type="button" class="btn btn-primary btn-glow" onclick="app.addSchedule()" style="width: 100%; margin-top: 1rem;">Simpan Jadwal</button>
            </div>
        `;
        modal.classList.add('active');
    }

    addSchedule() {
        const title = document.getElementById('sch-title').value;
        const day = document.getElementById('sch-day').value;
        const time = document.getElementById('sch-time').value;

        if (!title || !time) { alert('Lengkapi semua data!'); return; }

        const newSch = {
            id: Date.now(),
            title: title,
            day: day,
            time: time,
            completed: false
        };

        this.userData.schedules.push(newSch);
        this.saveUserData();
        this.renderUserSchedules();
        this.closeModal('crud-modal');
        
        // Award XP for planning
        this.userData.xp += 10;
        this.saveUserData();
        this.updateUserDataUI();
    }

    toggleSchedule(id) {
        const sch = this.userData.schedules.find(s => s.id === id);
        if (sch) {
            sch.completed = !sch.completed;
            if (sch.completed) {
                this.userData.xp += 20; // Bonus for completion
                this.awardBadge('Consistency');
            }
            this.saveUserData();
            this.renderUserSchedules();
            this.updateUserDataUI();
        }
    }

    deleteSchedule(id) {
        if (confirm('Hapus jadwal ini?')) {
            this.userData.schedules = this.userData.schedules.filter(s => s.id !== id);
            this.saveUserData();
            this.renderUserSchedules();
        }
    }

    updateBMIStat(weight, height) {
        if (!weight || !height) return;
        const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
        const elVal = document.getElementById('stat-bmi-val');
        const elLabel = document.getElementById('stat-bmi-label');
        
        if (elVal) elVal.innerText = bmi;
        
        let label = 'Normal';
        let color = 'var(--primary)';
        if (bmi < 18.5) { label = 'Underweight'; color = '#38bdf8'; }
        else if (bmi > 25) { label = 'Overweight'; color = '#fbbf24'; }
        else if (bmi > 30) { label = 'Obese'; color = '#ef4444'; }

        if (elLabel) {
            elLabel.innerText = label;
            elLabel.style.color = color;
        }
    }

    calculateBMI() {
        const w = parseFloat(document.getElementById('bmi-weight').value);
        const h = parseFloat(document.getElementById('bmi-height').value);
        
        if (!w || !h) { alert('Masukkan berat dan tinggi badan!'); return; }

        const bmi = (w / ((h / 100) ** 2)).toFixed(1);
        const res = document.getElementById('bmi-result');
        const score = document.getElementById('bmi-score');
        const desc = document.getElementById('bmi-desc');

        res.style.display = 'block';
        score.innerText = `BMI: ${bmi}`;
        
        let text = 'Berat badan Anda ideal. Pertahankan!';
        if (bmi < 18.5) text = 'Berat badan kurang. Tambah asupan nutrisi.';
        else if (bmi > 25) text = 'Berat badan berlebih. Tingkatkan olahraga.';
        
        desc.innerText = text;
        this.updateBMIStat(w, h);
    }

    addWater(amount) {
        this.userData.water = parseFloat((this.userData.water + amount).toFixed(2));
        if (this.userData.water >= 2 && !this.userData.badges.includes('Water Hero')) {
            this.awardBadge('Water Hero');
        }
        this.saveUserData();
        this.updateUserDataUI();
    }

    resetWater() {
        this.userData.water = 0;
        this.saveUserData();
        this.updateUserDataUI();
    }

    awardBadge(name) {
        if (!this.userData.badges.includes(name)) {
            this.userData.badges.push(name);
            alert(`🎉 Pencapaian Baru: Badge "${name}" didapatkan!`);
            this.saveUserData();
            this.updateUserDataUI();
        }
    }

    switchChart(type) {
        const cont = document.getElementById('activity-chart');
        if (!cont) return;

        if (type === 'activity') {
            this.updateActivity('weekly');
        } else {
            cont.innerHTML = `
                <div class="weight-chart" style="height: 200px; display: flex; align-items: flex-end; gap: 1rem; padding: 1rem 0;">
                    ${this.userData.weightHistory.map(w => `
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px;">
                            <span style="font-size: 0.7rem; color: var(--text-muted);">${w}</span>
                            <div style="width: 100%; background: var(--primary); height: ${(w - 70) * 10}px; border-radius: 4px; box-shadow: 0 0 10px var(--primary-glow);"></div>
                        </div>
                    `).join('')}
                </div>
                <p style="text-align: center; font-size: 0.8rem; color: var(--text-secondary); margin-top: 10px;">Weight Progress (Last 6 updates)</p>
            `;
        }
    }

    openInstruction(type) {
        const data = this.instructions[type];
        if(!data) return;

        document.getElementById('instruction-title').innerText = data.title;
        
        const stepCardsHtml = data.steps.map((step, index) => {
            const stepNum = index + 1;
            return `
                <div class="instruction-step animate-fade-up" style="animation-delay: ${index * 0.1}s">
                    <div class="step-visual">
                        <img src="${data.imgBase}" alt="Step ${stepNum}" class="step-image">
                        <div class="step-overlay">
                            <span class="step-number">${stepNum}</span>
                        </div>
                    </div>
                    <div class="step-content">
                        <h4>Langkah ${stepNum}</h4>
                        <p>${step.text}</p>
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('instruction-body').innerHTML = stepCardsHtml;
        
        // Switch View
        document.getElementById('view-user').classList.remove('active');
        document.getElementById('view-instruction').classList.add('active');
        this.currentView = 'instruction';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    closeInstruction() {
        document.getElementById('view-instruction').classList.remove('active');
        document.getElementById('view-user').classList.add('active');
        this.currentView = 'user';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    login(role) {
        console.log(`Logging in as ${role}`);
        this.showView(role);
        
        // UI Transitions
        if (this.btnLogOut) this.btnLogOut.style.display = 'block';
        if (this.btnLoginTrigger) this.btnLoginTrigger.style.display = 'none';
        
        const navPublic = document.getElementById('nav-public');
        if (navPublic) navPublic.style.display = 'none';

        if (role === 'user') {
            const userName = document.getElementById('profile-display-name')?.innerText || 'User';
            this.logActivity(userName, 'Login ke Sistem');
            this.initUserData();
        }

        if (role === 'admin') {
            this.renderAdminActivities();
            this.renderAdminStats();
            this.renderAdminLeaderboard();
        }
    }

    logout() {
        this.showLogin();
        
        // UI Transitions
        if (this.btnLogOut) this.btnLogOut.style.display = 'none';
        if (this.btnLoginTrigger) this.btnLoginTrigger.style.display = 'block';
        
        const navPublic = document.getElementById('nav-public');
        if (navPublic) navPublic.style.display = 'flex';
    }

    getEmbedUrl(url) {
        if (!url) return '';
        
        // If already embed format, just return it
        if (url.includes('youtube.com/embed/')) return url;
        
        let videoId = '';
        
        // Handle standard watch?v= format
        if (url.includes('watch?v=')) {
            videoId = url.split('v=')[1]?.split('&')[0];
        } 
        // Handle youtu.be format
        else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1]?.split('?')[0];
        }
        // Handle shorts format
        else if (url.includes('youtube.com/shorts/')) {
            videoId = url.split('shorts/')[1]?.split('?')[0];
        }
        // Handle direct embed paths or other variations
        else {
            const regExp = /^.*(v\/|u\/\w\/|embed\/)([^#\&\?]*).*/;
            const match = url.match(regExp);
            if (match && match[2].length === 11) {
                videoId = match[2];
            }
        }

        if (videoId && videoId.length === 11) {
            return `https://www.youtube.com/embed/${videoId}`;
        }
        
        // If no ID found but it looks like a YouTube results page, it won't work
        if (url.includes('youtube.com/results')) {
            console.warn('Cannot embed a search results page.');
            return '';
        }

        return url;
    }

    renderUserModules() {
        const grid = document.getElementById('user-module-grid');
        if (!grid) return;
        
        const age = parseInt(document.getElementById('profile-display-age')?.innerText) || 30;
        
        // Sorting logic: prioritize modules based on age
        const sortedModules = [...this.modules].sort((a, b) => {
            const aTitle = a.title.toLowerCase();
            const bTitle = b.title.toLowerCase();
            if (age > 45) {
                // Older users get Tera/Senior modules first
                if (aTitle.includes('tera') || aTitle.includes('keluarga')) return -1;
                if (bTitle.includes('tera') || bTitle.includes('keluarga')) return 1;
            } else if (age < 30) {
                // Younger users get HIIT/Intens modules first
                if (aTitle.includes('hiit') || aTitle.includes('intens')) return -1;
                if (bTitle.includes('hiit') || bTitle.includes('intens')) return 1;
            }
            return 0;
        });

        grid.innerHTML = sortedModules.map((mod, index) => {
            let tag = 'Pemula';
            let tagClass = 'tag-beginner';
            if (mod.title.toLowerCase().includes('tera') || mod.title.toLowerCase().includes('keluarga')) {
                tag = 'Keluarga';
                tagClass = 'tag-senior';
            } else if (mod.title.toLowerCase().includes('hiit') || mod.title.toLowerCase().includes('intens')) {
                tag = 'Intens';
                tagClass = 'tag-pro';
            }

            const embedUrl = this.getEmbedUrl(mod.videoUrl);
            const userRating = this.userData?.ratings[mod.id] || 0;

            return `
                <div class="course-card animate-fade-up" style="animation-delay: ${index * 0.1}s">
                    <div class="course-img">
                        <iframe src="${embedUrl}?rel=0" allowfullscreen></iframe>
                    </div>
                    <div class="course-content">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <span class="tag ${tagClass}">${tag}</span>
                            <div class="rating-stars" onclick="app.submitRating(${mod.id}, event)">
                                ${[1,2,3,4,5].map(s => `<span class="star ${s <= userRating ? 'active' : ''}" data-value="${s}">★</span>`).join('')}
                            </div>
                        </div>
                        <h4>${mod.title}</h4>
                        <button class="btn btn-primary btn-sm" style="width: 100%; margin-top: 1rem;" onclick="app.startWorkout('${mod.title}', ${mod.id})">Mulai Latihan</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderAdminModules() {
        const list = document.getElementById('admin-module-list');
        if (!list) return;
        
        list.innerHTML = '';
        this.modules.forEach(mod => {
            const isCore = mod.id <= 3;
            const li = document.createElement('li');
            li.className = 'glass-card';
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';
            li.style.marginBottom = '1rem';
            li.dataset.moduleId = mod.id;
            li.innerHTML = `
                <div class="module-info">
                    <h4 style="margin: 0;">${mod.title} ${isCore ? '<span style="font-size: 0.7rem; background: var(--primary); padding: 2px 6px; border-radius: 4px; margin-left: 5px;">CORE</span>' : ''}</h4>
                    <p style="margin: 5px 0 0; font-size: 0.85rem; color: var(--text-secondary);">${mod.views} Views</p>
                </div>
                <div class="module-actions" style="display: flex; gap: 10px;">
                    <button class="btn btn-secondary btn-sm edit-module" data-id="${mod.id}">Edit</button>
                    ${isCore ? 
                        '<button class="btn btn-outline btn-sm" style="opacity: 0.5; cursor: not-allowed;" disabled title="Modul utama tidak bisa dihapus">🔒</button>' : 
                        `<button class="btn btn-outline btn-sm delete-module" data-id="${mod.id}" style="border-color: #ef4444; color: #ef4444;">Hapus</button>`
                    }
                </div>
            `;
            list.appendChild(li);
        });
    }

    createModule(formData) {
        const newId = Math.max(...this.modules.map(m => m.id), 0) + 1;
        const newModule = {
            id: newId,
            title: formData.title,
            views: formData.views || '0',
            videoUrl: formData.videoUrl
        };
        // Add new modules after the core modules (index 3)
        this.modules.splice(3, 0, newModule);
        this.saveModules();
        this.renderAdminModules();
        this.renderAdminStats();
        this.renderUserModules();
        this.logActivity('Admin', `Tambah Modul: ${formData.title}`);
        this.closeModal('crud-modal');
    }

    editModule(id) {
        const module = this.modules.find(m => m.id == id);
        if (!module) return;

        const modal = document.getElementById('crud-modal');
        const form = document.getElementById('crud-form');
        form.dataset.mode = 'edit';
        form.dataset.id = id;
        document.getElementById('modal-title').textContent = 'Edit Modul';
        
        form.innerHTML = `
            <div class="form-group">
                <label>Judul Modul</label>
                <input type="text" id="form-title" class="elegant-input" value="${module.title}" required>
            </div>
            <div class="form-group">
                <label>Views</label>
                <input type="number" id="form-views" class="elegant-input" value="${module.views.replace('k', '')}">
            </div>
            <div class="form-group">
                <label>YouTube Embed URL</label>
                <input type="url" id="form-video" class="elegant-input" value="${module.videoUrl}">
            </div>
            <button type="submit" class="btn btn-primary btn-glow" style="width: 100%;">Simpan Perubahan</button>
        `;
        
        modal.classList.add('active');
    }

    updateModule(id, formData) {
        const module = this.modules.find(m => m.id == id);
        if (!module) return;

        module.title = formData.title;
        module.views = formData.views || '0';
        module.videoUrl = formData.videoUrl;
        
        this.saveModules();
        this.renderAdminModules();
        this.renderUserModules();
        this.closeModal('crud-modal');
    }

    deleteModule(id) {
        if (id <= 3) {
            alert('Perhatian: Modul utama FitMove bersifat permanen dan tidak dapat dihapus!');
            return;
        }

        if (confirm('Hapus modul tambahan ini secara permanen?')) {
            const mod = this.modules.find(m => m.id == id);
            this.modules = this.modules.filter(m => m.id != id);
            this.saveModules();
            this.renderAdminModules();
            this.renderAdminStats();
            this.renderUserModules();
            if (mod) this.logActivity('Admin', `Hapus Modul: ${mod.title}`);
        }
    }

    showCrudModal() {
        const modal = document.getElementById('crud-modal');
        const form = document.getElementById('crud-form');
        form.dataset.mode = 'create';
        document.getElementById('modal-title').textContent = 'Tambah Modul Baru';
        
        form.innerHTML = `
            <div class="form-group">
                <label>Judul Modul</label>
                <input type="text" id="form-title" class="elegant-input" required placeholder="Contoh: Senam Aerobik">
            </div>
            <div class="form-group">
                <label>Views</label>
                <input type="number" id="form-views" class="elegant-input" placeholder="0">
            </div>
            <div class="form-group">
                <label>YouTube Embed URL</label>
                <input type="url" id="form-video" class="elegant-input" placeholder="https://www.youtube.com/embed/...">
            </div>
            <button type="submit" class="btn btn-primary btn-glow" style="width: 100%;">Tambah Modul</button>
        `;
        
        modal.classList.add('active');
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal?.classList.remove('active');
    }

    handleCrudForm(e) {
        e.preventDefault();
        const form = e.target;
        const mode = form.dataset.mode;
        const formData = {
            title: document.getElementById('form-title').value,
            views: document.getElementById('form-views').value + 'k',
            videoUrl: document.getElementById('form-video').value
        };

        if (mode === 'create') {
            this.createModule(formData);
        } else {
            this.updateModule(form.dataset.id, formData);
        }
    }

    startWorkout(moduleTitle, moduleId = null) {
        const userName = document.getElementById('profile-display-name')?.innerText || 'User';
        this.logActivity(userName, moduleTitle);
        
        // Gamification
        const xpGained = 50;
        this.userData.xp += xpGained;
        
        // Level up logic
        const nextLevelXP = this.userData.level * 200;
        if (this.userData.xp >= nextLevelXP) {
            this.userData.level++;
            alert(`🎊 Level Up! Kamu sekarang Level ${this.userData.level}!`);
        }

        // Streak logic (simulated for demo)
        if (Math.random() > 0.5) this.userData.streak++;

        this.saveUserData();
        this.updateUserDataUI();

        alert(`Latihan "${moduleTitle}" dimulai! +${xpGained} XP didapatkan. Selamat berlatih, ${userName}!`);
    }

    submitRating(moduleId, event) {
        if (!event.target.classList.contains('star')) return;
        const rating = parseInt(event.target.dataset.value);
        this.userData.ratings[moduleId] = rating;
        this.saveUserData();
        this.renderUserModules();
        alert(`Terima kasih! Kamu memberikan rating ${rating} bintang.`);
    }

    renderAdminLeaderboard() {
        const list = document.getElementById('admin-leaderboard');
        if (!list) return;

        const mockUsers = [
            { name: 'Lionel Messi', level: this.userData.level, xp: this.userData.xp, status: 'Online' },
            { name: 'Budi Susanto', level: 12, xp: 2450, status: 'Online' },
            { name: 'Siti Aminah', level: 9, xp: 1800, status: 'Offline' },
            { name: 'Andi Pratama', level: 7, xp: 1400, status: 'Offline' },
            { name: 'Rina Wijaya', level: 5, xp: 950, status: 'Online' }
        ].sort((a, b) => b.xp - a.xp);

        list.innerHTML = mockUsers.map((u, i) => `
            <tr>
                <td><strong>#${i + 1}</strong></td>
                <td>${u.name} ${u.name === 'Lionel Messi' ? '<span class="tag tag-pro">YOU</span>' : ''}</td>
                <td>Level ${u.level}</td>
                <td>${u.xp} XP</td>
                <td><span style="color: ${u.status === 'Online' ? 'var(--primary)' : 'var(--text-muted)'};">● ${u.status}</span></td>
            </tr>
        `).join('');
    }

    logActivity(user, module) {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Logic for duration: if it's a workout, show a duration, otherwise '-'
        let duration = '-';
        let status = 'Offline';
        
        if (module !== 'Login ke Sistem' && !module.includes('Modul:')) {
            // Random duration between 10-30 mins for finished workouts
            duration = `${Math.floor(Math.random() * 21) + 10} min`;
            status = 'Active';
        }

        const newActivity = {
            user: user,
            module: module,
            time: timeStr,
            duration: duration,
            status: status
        };

        // Add to the beginning of the list
        this.activities.unshift(newActivity);
        
        // Keep only last 20 activities for better history
        if (this.activities.length > 20) {
            this.activities.pop();
        }

        this.saveActivities();
        this.renderAdminActivities();
    }

    filterActivities(query) {
        this.renderAdminActivities(query);
    }

    renderAdminActivities(filterQuery = '') {
        const list = document.getElementById('admin-activity-list');
        if (!list) return;

        const filtered = this.activities.filter(act => 
            act.user.toLowerCase().includes(filterQuery.toLowerCase()) ||
            act.module.toLowerCase().includes(filterQuery.toLowerCase())
        );

        list.innerHTML = filtered.map(act => `
            <tr>
                <td><strong>${act.user}</strong></td>
                <td>${act.module}</td>
                <td>${act.time}</td>
                <td>${act.duration}</td>
                <td><span style="color: ${act.status === 'Active' ? 'var(--primary)' : 'var(--text-muted)'};">● ${act.status}</span></td>
            </tr>
        `).join('');

        if (filtered.length === 0) {
            list.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--text-muted);">Tidak ada aktivitas yang ditemukan</td></tr>';
        }
    }

    renderAdminStats() {
        const modStat = document.getElementById('admin-stat-modules');
        if (modStat) modStat.innerText = this.modules.length;
        
        // Simulate views based on module count
        const viewStat = document.getElementById('admin-stat-views');
        if (viewStat) {
            const totalViews = (this.modules.length * 0.4).toFixed(1);
            viewStat.innerText = `${totalViews}k`;
        }
    }
}

// Global delegated handlers
document.addEventListener('submit', (e) => {
    if (e.target.id === 'crud-form') {
        window.app.handleCrudForm(e);
    }
});

document.addEventListener('click', (e) => {
    if (e.target.id === 'crud-modal') {
        window.app.closeModal('crud-modal');
    }
    if (e.target.classList.contains('add-module')) {
        window.app.showCrudModal();
    }
    // Admin module actions
    if (e.target.classList.contains('edit-module')) {
        window.app.editModule(e.target.dataset.id);
    }
    if (e.target.classList.contains('delete-module')) {
        window.app.deleteModule(e.target.dataset.id);
    }
});

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
