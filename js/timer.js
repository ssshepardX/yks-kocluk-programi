// ========================================
// POMODORO ZAMANLAYICI + MARS KOLONİ
// ========================================
window.YKS = window.YKS || {};

YKS.Timer = {
  state: 'idle', // idle, running, paused
  mode: 'work', // work, break, longBreak
  timeLeft: 25 * 60,
  interval: null,
  pomodoroCount: 0,
  totalToday: 0,
  selectedSubject: 'genel',

  render() {
    // Stop any existing interval to prevent duplicates
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    const settings = YKS.Storage.getSettings();
    this.totalToday = YKS.Storage.getTodayStudyMinutes();
    const isBreak = this.mode === 'break' || this.mode === 'longBreak';
    const totalPomodoros = YKS.Storage.getPomodoroSessions().filter(s => s.mode === 'work' || !s.mode).length;

    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">⏱️ Pomodoro Zamanlayıcı</div>
          <div class="page-subtitle">Odaklanarak çalış, düzenli molalarla verimini artır</div>
        </div>

        <div class="grid-2">
          <!-- Timer Card -->
          <div class="card">
            <div class="timer-display">
              <!-- Subject Selection -->
              <div class="timer-subject-select">
                <select class="form-select" onchange="YKS.Timer.selectSubject(this.value)" id="timerSubjectSelect" ${this.state !== 'idle' ? 'disabled' : ''}>
                  <option value="genel" ${this.selectedSubject === 'genel' ? 'selected' : ''}>Genel Çalışma</option>
                  <option value="turkce" ${this.selectedSubject === 'turkce' ? 'selected' : ''}>📝 Türkçe</option>
                  <option value="matematik" ${this.selectedSubject === 'matematik' ? 'selected' : ''}>🔢 Matematik</option>
                  <option value="geometri" ${this.selectedSubject === 'geometri' ? 'selected' : ''}>📐 Geometri</option>
                  <option value="fizik" ${this.selectedSubject === 'fizik' ? 'selected' : ''}>⚡ Fizik</option>
                  <option value="kimya" ${this.selectedSubject === 'kimya' ? 'selected' : ''}>🧪 Kimya</option>
                  <option value="biyoloji" ${this.selectedSubject === 'biyoloji' ? 'selected' : ''}>🧬 Biyoloji</option>
                  <option value="sosyal" ${this.selectedSubject === 'sosyal' ? 'selected' : ''}>🌍 Sosyal</option>
                </select>
              </div>

              <!-- Timer Circle -->
              <div class="timer-circle ${this.state === 'running' ? 'running' : ''} ${isBreak ? 'break-mode' : ''}" id="timerCircle">
                <div class="timer-time" id="timerDisplay">${this.formatTime(this.timeLeft)}</div>
                <div class="timer-label" id="timerLabel">${this.getModeLabel()}</div>
              </div>

              <!-- Controls -->
              <div class="timer-controls" id="timerControls">
                ${this.renderControls()}
              </div>

              <!-- Mode Selector -->
              <div style="display:flex;justify-content:center;gap:8px;margin-bottom:24px;">
                <button class="btn btn-sm ${this.mode === 'work' && this.state === 'idle' ? 'btn-primary' : 'btn-ghost'}" onclick="YKS.Timer.setMode('work')" ${this.state !== 'idle' ? 'disabled' : ''}>🎯 Çalışma (${settings.pomodoroWork}dk)</button>
                <button class="btn btn-sm ${this.mode === 'break' && this.state === 'idle' ? 'btn-success' : 'btn-ghost'}" onclick="YKS.Timer.setMode('break')" ${this.state !== 'idle' ? 'disabled' : ''}>☕ Mola (${settings.pomodoroBreak}dk)</button>
                <button class="btn btn-sm ${this.mode === 'longBreak' && this.state === 'idle' ? 'btn-success' : 'btn-ghost'}" onclick="YKS.Timer.setMode('longBreak')" ${this.state !== 'idle' ? 'disabled' : ''}>🌴 Uzun (${settings.pomodoroLongBreak}dk)</button>
              </div>

              <!-- Stats -->
              <div class="timer-stats-row">
                <div class="timer-stat">
                  <div class="timer-stat-value" id="pomodoroCountDisplay">${this.pomodoroCount}</div>
                  <div class="timer-stat-label">Bugün Pomodoro</div>
                </div>
                <div class="timer-stat">
                  <div class="timer-stat-value" style="color:var(--neon-green)">${this.totalToday}</div>
                  <div class="timer-stat-label">Bugün (dk)</div>
                </div>
                <div class="timer-stat">
                  <div class="timer-stat-value" style="color:var(--neon-purple)">${totalPomodoros}</div>
                  <div class="timer-stat-label">Toplam Pomodoro</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mars Colony Card -->
          <div class="card">
            <div class="card-title">🔴 Mars Kolonisi</div>
            <div class="mars-colony-container" id="marsColony">
              ${YKS.MarsColony.render(totalPomodoros)}
            </div>
          </div>
        </div>

        <!-- Today's Sessions -->
        <div class="card mt-24">
          <div class="card-title">📋 Bugünün Pomodoro Geçmişi</div>
          ${this.renderTodaySessions()}
        </div>
      </div>
    `;

    // Restart interval if was running
    if (this.state === 'running') {
      this.interval = setInterval(() => this.tick(), 1000);
    }
  },

  renderControls() {
    if (this.state === 'idle') {
      return `<button class="btn btn-primary btn-lg" onclick="YKS.Timer.start()">▶ Başlat</button>`;
    }
    if (this.state === 'running') {
      return `
        <button class="btn btn-ghost btn-lg" onclick="YKS.Timer.pause()">⏸ Duraklat</button>
        <button class="btn btn-danger btn-lg" onclick="YKS.Timer.stop()">⏹ Durdur</button>
      `;
    }
    if (this.state === 'paused') {
      return `
        <button class="btn btn-primary btn-lg" onclick="YKS.Timer.resume()">▶ Devam</button>
        <button class="btn btn-danger btn-lg" onclick="YKS.Timer.stop()">⏹ Durdur</button>
      `;
    }
    return '';
  },

  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  },

  getModeLabel() {
    if (this.mode === 'work') return 'Çalışma';
    if (this.mode === 'break') return 'Kısa Mola';
    return 'Uzun Mola';
  },

  selectSubject(subject) {
    this.selectedSubject = subject;
  },

  setMode(mode) {
    if (this.state !== 'idle') return;
    this.mode = mode;
    const settings = YKS.Storage.getSettings();
    if (mode === 'work') this.timeLeft = settings.pomodoroWork * 60;
    else if (mode === 'break') this.timeLeft = settings.pomodoroBreak * 60;
    else this.timeLeft = settings.pomodoroLongBreak * 60;
    this.render();
  },

  start() {
    if (this.state === 'running') return; // Prevent double-start
    this.state = 'running';
    // Clear any existing interval
    if (this.interval) clearInterval(this.interval);
    this.interval = setInterval(() => this.tick(), 1000);
    // Update controls and circle without full re-render
    this.updateControlsUI();
    this.updateDisplay();
  },

  pause() {
    this.state = 'paused';
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.updateControlsUI();
    this.updateDisplay();
  },

  resume() {
    if (this.state === 'running') return; // Prevent double-start
    this.state = 'running';
    if (this.interval) clearInterval(this.interval);
    this.interval = setInterval(() => this.tick(), 1000);
    this.updateControlsUI();
    this.updateDisplay();
  },

  stop() {
    this.state = 'idle';
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    const settings = YKS.Storage.getSettings();
    this.timeLeft = settings.pomodoroWork * 60;
    this.mode = 'work';
    document.title = 'YKS Koçluk 2026 — Sayısal';
    this.render();
  },

  tick() {
    if (this.timeLeft <= 0) {
      this.onComplete();
      return;
    }
    this.timeLeft--;
    this.updateDisplay();
  },

  updateControlsUI() {
    const controlsEl = document.getElementById('timerControls');
    if (controlsEl) {
      controlsEl.innerHTML = this.renderControls();
    }
  },

  updateDisplay() {
    const timerEl = document.getElementById('timerDisplay');
    if (timerEl) timerEl.textContent = this.formatTime(this.timeLeft);

    const labelEl = document.getElementById('timerLabel');
    if (labelEl) labelEl.textContent = this.getModeLabel();

    const circle = document.getElementById('timerCircle');
    if (circle) {
      const isBreak = this.mode === 'break' || this.mode === 'longBreak';
      circle.className = `timer-circle ${this.state === 'running' ? 'running' : ''} ${isBreak ? 'break-mode' : ''}`;
    }

    // Update page title
    if (this.state === 'running' || this.state === 'paused') {
      document.title = `${this.formatTime(this.timeLeft)} — ${this.getModeLabel()} — YKS Koçluk`;
    }
  },

  onComplete() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.state = 'idle';

    if (this.mode === 'work') {
      // Save pomodoro session
      const settings = YKS.Storage.getSettings();
      YKS.Storage.addPomodoroSession({
        subject: this.selectedSubject,
        duration: settings.pomodoroWork,
        mode: 'work'
      });

      this.pomodoroCount++;
      YKS.Storage.updateStreak();
      YKS.App.updateStreak();

      // Play notification sound
      this.playNotification();

      // Auto switch to break
      if (this.pomodoroCount % 4 === 0) {
        this.mode = 'longBreak';
        this.timeLeft = settings.pomodoroLongBreak * 60;
      } else {
        this.mode = 'break';
        this.timeLeft = settings.pomodoroBreak * 60;
      }

      document.title = 'YKS Koçluk 2026 — Sayısal';
      this.render();

      // Show celebration after render so Mars colony updates
      const totalPomodoros = YKS.Storage.getPomodoroSessions().filter(s => s.mode === 'work' || !s.mode).length;
      const milestone = YKS.MarsColony.getMilestone(totalPomodoros);
      if (milestone && milestone.pomodoroReq === totalPomodoros) {
        setTimeout(() => alert(`🎉 Pomodoro tamamlandı!\n\n🔴 Mars Kolonisi: ${milestone.label}\n${milestone.description}`), 200);
      } else {
        setTimeout(() => alert(`✅ Pomodoro tamamlandı! ${this.pomodoroCount % 4 === 0 ? 'Uzun mola zamanı! 🌴' : 'Kısa mola zamanı. ☕'}`), 200);
      }
    } else {
      // Break finished
      const settings = YKS.Storage.getSettings();
      this.mode = 'work';
      this.timeLeft = settings.pomodoroWork * 60;
      this.playNotification();
      document.title = 'YKS Koçluk 2026 — Sayısal';
      this.render();
      setTimeout(() => alert('⏰ Mola bitti! Çalışmaya devam.'), 200);
    }
  },

  playNotification() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 800;
      gain.gain.value = 0.3;
      osc.start();
      setTimeout(() => { osc.frequency.value = 1000; }, 200);
      setTimeout(() => { osc.frequency.value = 1200; }, 400);
      setTimeout(() => { osc.stop(); ctx.close(); }, 600);
    } catch (e) {
      // Silent fallback
    }
  },

  renderTodaySessions() {
    const today = new Date().toISOString().split('T')[0];
    const sessions = YKS.Storage.getPomodoroSessions().filter(s => s.date.startsWith(today));

    if (sessions.length === 0) {
      return '<div style="text-align:center;padding:20px;color:var(--text-muted);font-size:13px;">Henüz pomodoro tamamlanmadı</div>';
    }

    return sessions.map(s => {
      const time = new Date(s.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      const subjectLabels = { genel: 'Genel', turkce: 'Türkçe', matematik: 'Matematik', geometri: 'Geometri', fizik: 'Fizik', kimya: 'Kimya', biyoloji: 'Biyoloji', sosyal: 'Sosyal' };
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid rgba(100,100,160,0.08);">
          <span style="font-size:13px;color:var(--text-secondary)">${time}</span>
          <span style="font-size:13px;font-weight:600;">${subjectLabels[s.subject] || s.subject}</span>
          <span style="font-size:12px;color:var(--neon-green)">${s.duration} dk ✅</span>
        </div>
      `;
    }).join('');
  }
};

// ========================================
// MARS KOLONİ SİSTEMİ (Forest App benzeri)
// ========================================
YKS.MarsColony = {
  // Milestone tanımları - her pomodoro seviyesi için
  milestones: [
    { pomodoroReq: 0, label: 'Boş Gezegen', icon: '🔴', description: 'Mars henüz bomboş. İlk pomodoronu tamamla!' },
    { pomodoroReq: 1, label: 'İlk Adım', icon: '👣', description: 'Mars\'a ilk ayak izin! Yolculuk başladı.' },
    { pomodoroReq: 3, label: 'Bayrak Dikildi', icon: '🚩', description: 'Mars\'a bayrağını diktin!' },
    { pomodoroReq: 5, label: 'İlk Çadır', icon: '⛺', description: 'İlk barınağını kurdun.' },
    { pomodoroReq: 8, label: 'Sera Kuruldu', icon: '🌱', description: 'İlk sera inşa edildi. Bitkiler yetişmeye başladı!' },
    { pomodoroReq: 12, label: 'Su Bulundu', icon: '💧', description: 'Yeraltı suyu keşfettin!' },
    { pomodoroReq: 15, label: 'İlk Hasat', icon: '🌿', description: 'İlk ekinleri hasat ettin. Yaşam başlıyor!' },
    { pomodoroReq: 20, label: 'Enerji Santrali', icon: '⚡', description: 'Güneş panelleri kuruldu. Enerji akıyor!' },
    { pomodoroReq: 25, label: 'Laboratuvar', icon: '🔬', description: 'Araştırma laboratuvarı kuruldu.' },
    { pomodoroReq: 30, label: 'İlk Bina', icon: '🏗️', description: 'Kalıcı bina inşa ettin!' },
    { pomodoroReq: 40, label: 'Küçük Köy', icon: '🏘️', description: 'Birkaç bina ve yollar oluştu.' },
    { pomodoroReq: 50, label: 'İlk Koloni', icon: '🏙️', description: 'İnsanlar gelmeye başladı! Koloni kuruluyor.' },
    { pomodoroReq: 60, label: 'Orman Alanı', icon: '🌳', description: 'Ağaçlar yetişmeye başladı. Atmosfer değişiyor!' },
    { pomodoroReq: 75, label: 'Göl Oluştu', icon: '🏞️', description: 'İlk yapay göl oluşturuldu.' },
    { pomodoroReq: 90, label: 'Okul ve Hastane', icon: '🏥', description: 'Toplum büyüyor. Eğitim ve sağlık hizmetleri!' },
    { pomodoroReq: 100, label: 'Şehir Merkezi', icon: '🌆', description: 'Mars\'ta bir şehir inşa ettin!' },
    { pomodoroReq: 120, label: 'Üniversite', icon: '🎓', description: 'Mars Üniversitesi açıldı! Bilim gelişiyor.' },
    { pomodoroReq: 150, label: 'Uzay Limanı', icon: '🚀', description: 'Uzay limanı kuruldu. Dünya ile ticaret!' },
    { pomodoroReq: 180, label: 'Deniz ve Okyanus', icon: '🌊', description: 'Terraforming başarılı! Denizler oluşuyor.' },
    { pomodoroReq: 200, label: 'Yeşil Mars', icon: '🌍', description: 'Mars tamamen yeşillendi. Medeniyet kuruldu!' },
    { pomodoroReq: 250, label: 'Mars Cumhuriyeti', icon: '🏛️', description: 'Mars bağımsız bir gezegen devleti oldu!' },
    { pomodoroReq: 300, label: 'Galaktik Medeniyet', icon: '✨', description: 'Yıldızlara uzanıyorsun! Efsane oldun!' }
  ],

  getMilestone(pomodoroCount) {
    let current = this.milestones[0];
    for (const m of this.milestones) {
      if (pomodoroCount >= m.pomodoroReq) current = m;
      else break;
    }
    return current;
  },

  getNextMilestone(pomodoroCount) {
    for (const m of this.milestones) {
      if (pomodoroCount < m.pomodoroReq) return m;
    }
    return null;
  },

  render(pomodoroCount) {
    const current = this.getMilestone(pomodoroCount);
    const next = this.getNextMilestone(pomodoroCount);
    const progress = next ? Math.round(((pomodoroCount - current.pomodoroReq) / (next.pomodoroReq - current.pomodoroReq)) * 100) : 100;

    return `
      <div class="mars-scene" style="position:relative;min-height:380px;overflow:hidden;border-radius:12px;background:linear-gradient(180deg, #0a0015 0%, #1a0525 30%, #2d1010 60%, #4a1a0a 80%, #8B4513 95%, #A0522D 100%);">
        
        <!-- Stars -->
        <div style="position:absolute;top:0;left:0;right:0;bottom:40%;pointer-events:none;">
          ${this.renderStars()}
        </div>
        
        <!-- Earth in sky -->
        <div style="position:absolute;top:15%;right:15%;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#4488ff,#2244aa);box-shadow:0 0 12px rgba(68,136,255,0.5);"></div>
        
        <!-- Sun -->
        <div style="position:absolute;top:8%;left:20%;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#ffee88,#ffaa00);box-shadow:0 0 20px rgba(255,200,0,0.4);"></div>

        <!-- Mars Surface -->
        <div style="position:absolute;bottom:0;left:0;right:0;height:45%;background:linear-gradient(180deg, #8B3A1A 0%, #A0522D 30%, #CD853F 100%);border-radius:0 0 12px 12px;">
          <!-- Terrain bumps -->
          <div style="position:absolute;top:-10px;left:10%;width:60px;height:20px;background:#8B3A1A;border-radius:50%;opacity:0.6;"></div>
          <div style="position:absolute;top:-6px;right:20%;width:40px;height:16px;background:#7B3015;border-radius:50%;opacity:0.5;"></div>
          <div style="position:absolute;top:-8px;left:50%;width:80px;height:18px;background:#8B3A1A;border-radius:50%;opacity:0.4;"></div>
        </div>
        
        <!-- Colony Elements based on progress -->
        <div style="position:absolute;bottom:42%;left:0;right:0;height:50%;">
          ${this.renderColonyElements(pomodoroCount)}
        </div>

        <!-- Current Level Badge -->
        <div style="position:absolute;top:12px;left:12px;background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">
          <div style="font-size:20px;display:inline;">${current.icon}</div>
          <span style="font-size:13px;font-weight:700;color:#fff;margin-left:6px;">${current.label}</span>
        </div>

        <!-- Pomodoro Count Badge -->
        <div style="position:absolute;top:12px;right:12px;background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);padding:8px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">
          <span style="font-size:13px;font-weight:700;color:var(--neon-green);font-family:var(--font-mono);">${pomodoroCount}</span>
          <span style="font-size:11px;color:rgba(255,255,255,0.6);margin-left:4px;">pomodoro</span>
        </div>
      </div>

      <!-- Level Info -->
      <div style="margin-top:16px;">
        <div style="font-size:14px;font-weight:600;margin-bottom:4px;">${current.icon} ${current.label}</div>
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">${current.description}</div>
        
        ${next ? `
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:6px;display:flex;justify-content:space-between;">
            <span>Sonraki: ${next.icon} ${next.label}</span>
            <span>${pomodoroCount}/${next.pomodoroReq} pomodoro</span>
          </div>
          <div class="progress-bar" style="height:6px;">
            <div class="progress-fill" style="width:${progress}%;background:linear-gradient(90deg,var(--neon-orange),var(--neon-pink));"></div>
          </div>
        ` : `
          <div style="text-align:center;padding:8px;background:rgba(0,255,136,0.06);border-radius:8px;color:var(--neon-green);font-size:13px;font-weight:600;">
            ✨ Maksimum seviyeye ulaştın! Efsane oldun!
          </div>
        `}
      </div>
    `;
  },

  renderStars() {
    let stars = '';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const size = Math.random() * 2 + 1;
      const opacity = Math.random() * 0.6 + 0.3;
      const delay = Math.random() * 3;
      stars += `<div style="position:absolute;left:${x}%;top:${y}%;width:${size}px;height:${size}px;background:#fff;border-radius:50%;opacity:${opacity};animation:twinkle ${2 + delay}s ease-in-out infinite;"></div>`;
    }
    return stars;
  },

  renderColonyElements(count) {
    let elements = '';
    const bottom = '0%';

    // Stage 1: Flag (1+)
    if (count >= 1) {
      elements += `<div style="position:absolute;bottom:${bottom};left:10%;text-align:center;">
        <div style="font-size:24px;filter:drop-shadow(0 0 4px rgba(255,100,50,0.5));">🚩</div>
      </div>`;
    }

    // Stage 2: Tent (5+)
    if (count >= 5) {
      elements += `<div style="position:absolute;bottom:${bottom};left:18%;text-align:center;">
        <div style="font-size:28px;filter:drop-shadow(0 0 6px rgba(255,200,100,0.3));">⛺</div>
      </div>`;
    }

    // Stage 3: Plants (8+)
    if (count >= 8) {
      elements += `<div style="position:absolute;bottom:${bottom};left:30%;text-align:center;">
        <div style="font-size:18px;">🌱</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};left:34%;text-align:center;">
        <div style="font-size:16px;">🌿</div>
      </div>`;
    }

    // Stage 4: Water (12+)
    if (count >= 12) {
      elements += `<div style="position:absolute;bottom:${bottom};right:25%;text-align:center;">
        <div style="font-size:16px;">💧</div>
      </div>`;
    }

    // Stage 5: More plants (15+)
    if (count >= 15) {
      elements += `<div style="position:absolute;bottom:${bottom};left:42%;text-align:center;">
        <div style="font-size:20px;">🌿</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};right:35%;text-align:center;">
        <div style="font-size:16px;">🌱</div>
      </div>`;
    }

    // Stage 6: Solar panels (20+)
    if (count >= 20) {
      elements += `<div style="position:absolute;bottom:${bottom};right:12%;text-align:center;">
        <div style="font-size:22px;filter:drop-shadow(0 0 8px rgba(100,200,255,0.4));">⚡</div>
      </div>`;
    }

    // Stage 7: Lab (25+)
    if (count >= 25) {
      elements += `<div style="position:absolute;bottom:${bottom};left:52%;text-align:center;">
        <div style="font-size:22px;">🔬</div>
      </div>`;
    }

    // Stage 8: Building (30+)
    if (count >= 30) {
      elements += `<div style="position:absolute;bottom:${bottom};left:60%;text-align:center;">
        <div style="font-size:28px;filter:drop-shadow(0 0 8px rgba(255,200,100,0.3));">🏗️</div>
      </div>`;
    }

    // Stage 9: Village (40+)
    if (count >= 40) {
      elements += `<div style="position:absolute;bottom:${bottom};left:25%;text-align:center;">
        <div style="font-size:24px;">🏠</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};left:70%;text-align:center;">
        <div style="font-size:22px;">🏘️</div>
      </div>`;
    }

    // Stage 10: People (50+)
    if (count >= 50) {
      elements += `<div style="position:absolute;bottom:${bottom};left:38%;text-align:center;">
        <div style="font-size:16px;">👨‍🚀</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};left:55%;text-align:center;">
        <div style="font-size:16px;">👩‍🚀</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};left:48%;text-align:center;">
        <div style="font-size:26px;">🏙️</div>
      </div>`;
    }

    // Stage 11: Trees (60+)
    if (count >= 60) {
      elements += `<div style="position:absolute;bottom:${bottom};left:6%;text-align:center;">
        <div style="font-size:24px;">🌳</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};right:8%;text-align:center;">
        <div style="font-size:22px;">🌲</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};left:76%;text-align:center;">
        <div style="font-size:20px;">🌳</div>
      </div>`;
    }

    // Stage 12: Lake (75+)
    if (count >= 75) {
      elements += `<div style="position:absolute;bottom:${bottom};right:18%;text-align:center;">
        <div style="font-size:24px;">🏞️</div>
      </div>`;
    }

    // Stage 13: Hospital/School (90+)
    if (count >= 90) {
      elements += `<div style="position:absolute;bottom:${bottom};left:15%;text-align:center;">
        <div style="font-size:22px;">🏥</div>
      </div>`;
      elements += `<div style="position:absolute;bottom:${bottom};right:30%;text-align:center;">
        <div style="font-size:16px;">👨‍👩‍👧‍👦</div>
      </div>`;
    }

    // Stage 14: University (120+)
    if (count >= 120) {
      elements += `<div style="position:absolute;bottom:${bottom};left:44%;text-align:center;">
        <div style="font-size:24px;">🎓</div>
      </div>`;
    }

    // Stage 15: Spaceship (150+)
    if (count >= 150) {
      elements += `<div style="position:absolute;bottom:10%;right:6%;text-align:center;">
        <div style="font-size:28px;filter:drop-shadow(0 0 10px rgba(255,150,50,0.5));animation:rocketFloat 3s ease-in-out infinite;">🚀</div>
      </div>`;
    }

    // Stage 16: Ocean (180+)
    if (count >= 180) {
      elements += `<div style="position:absolute;bottom:${bottom};left:0;right:0;text-align:center;">
        <div style="font-size:18px;">🌊🌊🌊</div>
      </div>`;
    }

    // Stage 17: Green planet (200+)
    if (count >= 200) {
      elements += `<div style="position:absolute;bottom:${bottom};left:82%;text-align:center;">
        <div style="font-size:20px;">🌍</div>
      </div>`;
    }

    // Stage 18: Civilization (250+)
    if (count >= 250) {
      elements += `<div style="position:absolute;bottom:${bottom};left:36%;text-align:center;">
        <div style="font-size:24px;">🏛️</div>
      </div>`;
    }

    // Final: Galaxy (300+)
    if (count >= 300) {
      elements += `<div style="position:absolute;top:15%;left:40%;text-align:center;">
        <div style="font-size:30px;animation:twinkle 2s ease-in-out infinite;">✨</div>
      </div>`;
    }

    // Footprints at the very beginning
    if (count >= 1 && count < 5) {
      elements += `<div style="position:absolute;bottom:${bottom};left:14%;text-align:center;">
        <div style="font-size:14px;">👣</div>
      </div>`;
    }

    return elements;
  }
};
