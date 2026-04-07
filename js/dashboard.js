// ========================================
// DASHBOARD
// ========================================
window.YKS = window.YKS || {};

YKS.Dashboard = {
  countdownInterval: null,

  render() {
    const settings = YKS.Storage.getSettings();
    const streak = YKS.Storage.getStreak();
    const nets = YKS.Storage.getLatestNets();
    const todayMinutes = YKS.Storage.getTodayStudyMinutes();
    const motivation = YKS.Data.motivations[Math.floor(Math.random() * YKS.Data.motivations.length)];

    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="fade-in">
        <!-- Countdown -->
        <div class="countdown-container" id="countdownContainer">
          <div class="countdown-label">Sınava Kalan Süre</div>
          <div class="countdown-digits" id="countdownDigits"></div>
        </div>

        <!-- Motivation -->
        <div class="motivation-banner">${motivation}</div>

        <!-- Stat Cards -->
        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">TYT Net</div>
            <div class="stat-value">${nets.tyt.toFixed(1)}</div>
            <div class="stat-sub">Hedef: ${settings.targetTytNet}</div>
          </div>
          <div class="stat-card green">
            <div class="stat-label">AYT Net</div>
            <div class="stat-value">${nets.ayt.toFixed(1)}</div>
            <div class="stat-sub">Hedef: ${settings.targetAytNet}</div>
          </div>
          <div class="stat-card purple">
            <div class="stat-label">Bugün Çalışma</div>
            <div class="stat-value">${todayMinutes}</div>
            <div class="stat-sub">dakika</div>
          </div>
          <div class="stat-card orange">
            <div class="stat-label">Çalışma Serisi</div>
            <div class="stat-value">${streak.current}</div>
            <div class="stat-sub">En iyi: ${streak.best} gün</div>
          </div>
        </div>

        <!-- Two Column -->
        <div class="grid-2">
          <!-- Progress towards target -->
          <div class="card">
            <div class="card-title">🎯 Hedef İlerleme</div>
            ${this.renderTargetProgress(nets, settings)}
          </div>

          <!-- Recent Exams -->
          <div class="card">
            <div class="card-title">📝 Son Denemeler</div>
            ${this.renderRecentExams()}
          </div>
        </div>

        <!-- Topic Summary + Today's Tasks -->
        <div class="grid-2">
          <div class="card">
            <div class="card-title">📚 Konu Durumu</div>
            ${this.renderTopicSummary()}
          </div>
          <div class="card">
            <div class="card-title">📅 Bugünün Görevleri</div>
            ${this.renderTodayTasks()}
          </div>
        </div>

        <!-- Net Trend Chart -->
        <div class="card">
          <div class="card-title">📈 Net Trend Grafiği</div>
          <div class="chart-container">
            <canvas id="dashboardChart"></canvas>
          </div>
        </div>
      </div>
    `;

    this.startCountdown(settings.examDate);
    this.renderDashboardChart();
  },

  startCountdown(examDate) {
    if (this.countdownInterval) clearInterval(this.countdownInterval);

    const update = () => {
      const target = new Date(examDate + 'T09:00:00');
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        document.getElementById('countdownDigits').innerHTML = '<span style="color:var(--neon-pink);font-size:24px;font-weight:700;">Sınav zamanı geldi! 🎯</span>';
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      const el = document.getElementById('countdownDigits');
      if (el) {
        el.innerHTML = `
          <div class="countdown-unit">
            <span class="countdown-number">${days}</span>
            <span class="countdown-text">Gün</span>
          </div>
          <span class="countdown-separator">:</span>
          <div class="countdown-unit">
            <span class="countdown-number">${String(hours).padStart(2, '0')}</span>
            <span class="countdown-text">Saat</span>
          </div>
          <span class="countdown-separator">:</span>
          <div class="countdown-unit">
            <span class="countdown-number">${String(mins).padStart(2, '0')}</span>
            <span class="countdown-text">Dakika</span>
          </div>
          <span class="countdown-separator">:</span>
          <div class="countdown-unit">
            <span class="countdown-number">${String(secs).padStart(2, '0')}</span>
            <span class="countdown-text">Saniye</span>
          </div>
        `;
      }
    };

    update();
    this.countdownInterval = setInterval(update, 1000);
  },

  renderTargetProgress(nets, settings) {
    const tytPct = Math.min(100, Math.round((nets.tyt / settings.targetTytNet) * 100));
    const aytPct = Math.min(100, Math.round((nets.ayt / settings.targetAytNet) * 100));

    return `
      <div class="mb-16">
        <div class="flex-between mb-8">
          <span style="font-size:14px;font-weight:600;">TYT</span>
          <span style="font-size:13px;color:var(--text-secondary);">${nets.tyt.toFixed(1)} / ${settings.targetTytNet}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${tytPct}%;background:linear-gradient(90deg,var(--neon-blue),var(--neon-cyan));"></div>
        </div>
        <div class="progress-text">${tytPct}% tamamlandı</div>
      </div>
      <div>
        <div class="flex-between mb-8">
          <span style="font-size:14px;font-weight:600;">AYT</span>
          <span style="font-size:13px;color:var(--text-secondary);">${nets.ayt.toFixed(1)} / ${settings.targetAytNet}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${aytPct}%;background:linear-gradient(90deg,var(--neon-purple),var(--neon-pink));"></div>
        </div>
        <div class="progress-text">${aytPct}% tamamlandı</div>
      </div>
    `;
  },

  renderRecentExams() {
    const exams = YKS.Storage.getExams().slice(-5).reverse();
    if (exams.length === 0) {
      return '<div class="empty-state"><div class="empty-state-icon">📝</div><div class="empty-state-text">Henüz deneme girilmedi</div><div class="empty-state-desc">Deneme Analizi sayfasından ilk denemenizi girin</div></div>';
    }

    return exams.map(e => {
      const totalNet = YKS.Storage.calcTotalNet(e.results);
      const date = new Date(e.createdAt).toLocaleDateString('tr-TR');
      const typeLabel = e.type === 'general' ? 'Genel' : 'Branş';
      return `
        <div class="exam-history-item">
          <div>
            <div class="exam-history-date">${date}</div>
            <span class="exam-history-type ${e.category}">${e.category.toUpperCase()} ${typeLabel}</span>
          </div>
          <div class="exam-history-net">${totalNet.toFixed(1)} net</div>
        </div>
      `;
    }).join('');
  },

  renderTopicSummary() {
    const statuses = YKS.Storage.getTopicStatuses();
    let total = 0, completed = 0, inProgress = 0, needsReview = 0;

    const allSections = { ...YKS.Data.tyt, ...YKS.Data.ayt };
    Object.values(allSections).forEach(section => {
      section.topics.forEach(topic => {
        total++;
        const status = statuses[topic.id]?.status || 'notStarted';
        if (status === 'completed') completed++;
        else if (status === 'inProgress') inProgress++;
        else if (status === 'needsReview') needsReview++;
      });
    });

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const notStarted = total - completed - inProgress - needsReview;

    return `
      <div class="mb-16">
        <div class="progress-bar" style="height:12px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="progress-text">${completed}/${total} konu tamamlandı (${pct}%)</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="padding:8px 12px;background:rgba(0,255,136,0.06);border-radius:8px;font-size:13px;">
          ✅ Tamamlanan: <strong style="color:var(--neon-green)">${completed}</strong>
        </div>
        <div style="padding:8px 12px;background:rgba(0,212,255,0.06);border-radius:8px;font-size:13px;">
          🔄 Devam Eden: <strong style="color:var(--neon-blue)">${inProgress}</strong>
        </div>
        <div style="padding:8px 12px;background:rgba(255,204,0,0.06);border-radius:8px;font-size:13px;">
          🔁 Tekrar: <strong style="color:var(--neon-yellow)">${needsReview}</strong>
        </div>
        <div style="padding:8px 12px;background:rgba(255,255,255,0.03);border-radius:8px;font-size:13px;">
          ❌ Başlanmadı: <strong style="color:var(--text-muted)">${notStarted}</strong>
        </div>
      </div>
    `;
  },

  renderTodayTasks() {
    const today = new Date().toISOString().split('T')[0];
    let tasks = YKS.Storage.getDailyTasks(today);

    if (tasks.length === 0) {
      tasks = YKS.Planner.generateDailyTasks();
      YKS.Storage.setDailyTasks(today, tasks);
    }

    const done = tasks.filter(t => t.done).length;

    return `
      <div class="mb-8" style="font-size:13px;color:var(--text-secondary);">${done}/${tasks.length} tamamlandı</div>
      ${tasks.slice(0, 6).map((t, i) => `
        <div class="task-item ${t.done ? 'done' : ''}" onclick="YKS.Dashboard.toggleTask(${i})">
          <div class="task-checkbox">${t.done ? '✓' : ''}</div>
          <span class="task-text">${t.text}</span>
          <span class="task-tag ${t.tag}">${t.tag}</span>
        </div>
      `).join('')}
      ${tasks.length > 6 ? `<div style="font-size:12px;color:var(--text-muted);text-align:center;margin-top:8px;">+${tasks.length - 6} daha...</div>` : ''}
    `;
  },

  toggleTask(index) {
    const today = new Date().toISOString().split('T')[0];
    YKS.Storage.toggleDailyTask(today, index);
    YKS.Storage.updateStreak();
    this.render();
    YKS.App.updateStreak();
  },

  renderDashboardChart() {
    const canvas = document.getElementById('dashboardChart');
    if (!canvas) return;

    const tytExams = YKS.Storage.getExamsByCategory('tyt').filter(e => e.type === 'general');
    const aytExams = YKS.Storage.getExamsByCategory('ayt').filter(e => e.type === 'general');

    if (tytExams.length === 0 && aytExams.length === 0) return;

    const settings = YKS.Storage.getSettings();

    const tytData = tytExams.map(e => ({
      x: new Date(e.createdAt).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' }),
      y: YKS.Storage.calcTotalNet(e.results)
    }));

    const aytData = aytExams.map(e => ({
      x: new Date(e.createdAt).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' }),
      y: YKS.Storage.calcTotalNet(e.results)
    }));

    const allLabels = [...new Set([...tytData.map(d => d.x), ...aytData.map(d => d.x)])];

    new Chart(canvas, {
      type: 'line',
      data: {
        labels: allLabels,
        datasets: [
          {
            label: 'TYT Net',
            data: tytData.map(d => d.y),
            borderColor: '#00d4ff',
            backgroundColor: 'rgba(0, 212, 255, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: '#00d4ff',
            pointRadius: 4
          },
          {
            label: 'AYT Net',
            data: aytData.map(d => d.y),
            borderColor: '#b44dff',
            backgroundColor: 'rgba(180, 77, 255, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: '#b44dff',
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#8888a8', font: { family: 'Inter' } } },
          annotation: {}
        },
        scales: {
          x: { ticks: { color: '#555570' }, grid: { color: 'rgba(100,100,160,0.08)' } },
          y: { ticks: { color: '#555570' }, grid: { color: 'rgba(100,100,160,0.08)' }, beginAtZero: true }
        }
      }
    });
  }
};
