// ========================================
// İSTATİSTİKLER (STATISTICS)
// ========================================
window.YKS = window.YKS || {};

YKS.Stats = {
  chartInstances: [],

  render() {
    this.destroyCharts();
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">📈 İstatistikler</div>
          <div class="page-subtitle">Gelişimini verilerle takip et</div>
        </div>

        <!-- Summary Stats -->
        <div class="stat-grid">
          ${this.renderSummaryStats()}
        </div>

        <div class="grid-2">
          <!-- Study Time Distribution -->
          <div class="card">
            <div class="card-title">⏱️ Çalışma Süresi Dağılımı</div>
            <div class="chart-container" style="max-height:300px">
              <canvas id="studyDistChart"></canvas>
            </div>
          </div>

          <!-- Topic Completion -->
          <div class="card">
            <div class="card-title">📚 Konu Tamamlama Oranı</div>
            <div class="chart-container" style="max-height:300px">
              <canvas id="topicCompletionChart"></canvas>
            </div>
          </div>
        </div>

        <!-- Weak Topics -->
        <div class="card mb-24">
          <div class="card-title">⚠️ En Zayıf Konular (Öncelikli Çalışılması Gerekenler)</div>
          ${this.renderWeakTopics()}
        </div>

        <!-- Net Comparison -->
        <div class="card mb-24">
          <div class="card-title">📊 Branş Bazlı Net Karşılaştırma (Son Denemeler)</div>
          <div class="chart-container" style="max-height:350px">
            <canvas id="netComparisonChart"></canvas>
          </div>
        </div>

        <!-- Weekly Summary -->
        <div class="card">
          <div class="card-title">📅 Haftalık Çalışma Özeti</div>
          ${this.renderWeeklySummary()}
        </div>
      </div>
    `;

    setTimeout(() => this.initCharts(), 100);
  },

  destroyCharts() {
    this.chartInstances.forEach(c => c.destroy());
    this.chartInstances = [];
  },

  renderSummaryStats() {
    const sessions = YKS.Storage.getPomodoroSessions();
    const totalMinutes = sessions.reduce((sum, s) => sum + (s.duration || 25), 0);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalExams = YKS.Storage.getExams().length;
    const streak = YKS.Storage.getStreak();

    const statuses = YKS.Storage.getTopicStatuses();
    let totalTopics = 0, completedTopics = 0;
    const allData = { ...YKS.Data.tyt, ...YKS.Data.ayt };
    Object.values(allData).forEach(s => {
      s.topics.forEach(t => {
        totalTopics++;
        if ((statuses[t.id]?.status) === 'completed') completedTopics++;
      });
    });

    return `
      <div class="stat-card">
        <div class="stat-label">Toplam Çalışma</div>
        <div class="stat-value">${totalHours}s ${totalMinutes % 60}dk</div>
        <div class="stat-sub">${sessions.length} pomodoro</div>
      </div>
      <div class="stat-card green">
        <div class="stat-label">Tamamlanan Konu</div>
        <div class="stat-value">${completedTopics}</div>
        <div class="stat-sub">/ ${totalTopics} toplam</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-label">Çözülen Deneme</div>
        <div class="stat-value">${totalExams}</div>
        <div class="stat-sub">genel + branş</div>
      </div>
      <div class="stat-card orange">
        <div class="stat-label">En İyi Seri</div>
        <div class="stat-value">${streak.best}</div>
        <div class="stat-sub">gün üst üste</div>
      </div>
    `;
  },

  renderWeakTopics() {
    const statuses = YKS.Storage.getTopicStatuses();
    const allData = { ...YKS.Data.tyt, ...YKS.Data.ayt };
    const weakTopics = [];

    Object.entries(allData).forEach(([key, section]) => {
      section.topics.forEach(t => {
        const status = statuses[t.id]?.status || 'notStarted';
        if (t.priority === 'critical' && status !== 'completed') {
          weakTopics.push({
            ...t,
            sectionName: section.name,
            status
          });
        }
      });
    });

    // Sort: notStarted first, then inProgress, then needsReview
    const order = { notStarted: 0, inProgress: 1, needsReview: 2 };
    weakTopics.sort((a, b) => (order[a.status] || 0) - (order[b.status] || 0));

    if (weakTopics.length === 0) {
      return '<div style="text-align:center;padding:20px;color:var(--neon-green);font-size:14px;">🎉 Tüm kritik konular tamamlandı! Harika gidiyorsun!</div>';
    }

    return `
      <table class="data-table">
        <thead>
          <tr>
            <th>Ders</th>
            <th>Konu</th>
            <th>Öncelik</th>
            <th>Durum</th>
            <th>İpucu</th>
          </tr>
        </thead>
        <tbody>
          ${weakTopics.slice(0, 10).map(t => `
            <tr>
              <td style="font-weight:600">${t.sectionName}</td>
              <td>${t.name}</td>
              <td><span class="badge badge-critical">Kritik</span></td>
              <td style="font-size:12px">${YKS.Data.statusLabels[t.status]}</td>
              <td style="font-size:12px;color:var(--text-secondary)">${t.tip}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      ${weakTopics.length > 10 ? `<div style="text-align:center;margin-top:12px;font-size:13px;color:var(--text-muted);">+${weakTopics.length - 10} kritik konu daha var</div>` : ''}
    `;
  },

  renderWeeklySummary() {
    const sessions = YKS.Storage.getPomodoroSessions();
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const today = new Date();

    let html = '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;">';
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayMinutes = sessions
        .filter(s => s.date.startsWith(dateStr))
        .reduce((sum, s) => sum + (s.duration || 25), 0);

      const dayName = days[d.getDay()];
      const dateLabel = d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' });
      const intensity = Math.min(1, dayMinutes / 180);
      const bgColor = dayMinutes > 0
        ? `rgba(0,255,136,${0.1 + intensity * 0.3})`
        : 'rgba(255,255,255,0.02)';

      html += `
        <div style="text-align:center;padding:12px 8px;background:${bgColor};border-radius:8px;border:1px solid ${dayMinutes > 0 ? 'rgba(0,255,136,0.15)' : 'var(--border-color)'}">
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px">${dayName}</div>
          <div style="font-size:10px;color:var(--text-muted);margin-bottom:4px">${dateLabel}</div>
          <div style="font-size:16px;font-weight:700;color:${dayMinutes > 0 ? 'var(--neon-green)' : 'var(--text-muted)'}">${dayMinutes}</div>
          <div style="font-size:10px;color:var(--text-muted)">dk</div>
        </div>
      `;
    }
    html += '</div>';
    return html;
  },

  initCharts() {
    // Study Distribution Pie
    const sessions = YKS.Storage.getPomodoroSessions();
    const subjectMinutes = {};
    sessions.forEach(s => {
      const key = s.subject || 'genel';
      subjectMinutes[key] = (subjectMinutes[key] || 0) + (s.duration || 25);
    });

    const subjectLabels = {
      genel: 'Genel', turkce: 'Türkçe', matematik: 'Matematik',
      geometri: 'Geometri', fizik: 'Fizik', kimya: 'Kimya',
      biyoloji: 'Biyoloji', sosyal: 'Sosyal'
    };

    const colors = ['#00d4ff', '#00ff88', '#b44dff', '#ff3366', '#ffcc00', '#ff8c00', '#00ffd5', '#7b68ee'];

    if (Object.keys(subjectMinutes).length > 0) {
      const canvas = document.getElementById('studyDistChart');
      if (canvas) {
        this.chartInstances.push(new Chart(canvas, {
          type: 'doughnut',
          data: {
            labels: Object.keys(subjectMinutes).map(k => subjectLabels[k] || k),
            datasets: [{
              data: Object.values(subjectMinutes),
              backgroundColor: colors.slice(0, Object.keys(subjectMinutes).length),
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'right', labels: { color: '#8888a8', font: { family: 'Inter', size: 11 }, padding: 12 } }
            },
            cutout: '65%'
          }
        }));
      }
    }

    // Topic Completion Bar Chart
    const statuses = YKS.Storage.getTopicStatuses();
    const allData = { ...YKS.Data.tyt, ...YKS.Data.ayt };
    const sectionStats = [];

    Object.entries(allData).forEach(([key, section]) => {
      const total = section.topics.length;
      const completed = section.topics.filter(t => (statuses[t.id]?.status) === 'completed').length;
      sectionStats.push({ name: section.name, total, completed, pct: Math.round((completed / total) * 100) });
    });

    const topicCanvas = document.getElementById('topicCompletionChart');
    if (topicCanvas) {
      this.chartInstances.push(new Chart(topicCanvas, {
        type: 'bar',
        data: {
          labels: sectionStats.map(s => s.name),
          datasets: [{
            label: 'Tamamlama %',
            data: sectionStats.map(s => s.pct),
            backgroundColor: sectionStats.map((s, i) => colors[i % colors.length] + '80'),
            borderColor: sectionStats.map((s, i) => colors[i % colors.length]),
            borderWidth: 1,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: 'y',
          plugins: { legend: { display: false } },
          scales: {
            x: { max: 100, ticks: { color: '#555570', callback: v => v + '%' }, grid: { color: 'rgba(100,100,160,0.08)' } },
            y: { ticks: { color: '#8888a8', font: { size: 10 } }, grid: { display: false } }
          }
        }
      }));
    }

    // Net Comparison Chart
    const tytExams = YKS.Storage.getExamsByCategory('tyt').filter(e => e.type === 'general');
    const aytExams = YKS.Storage.getExamsByCategory('ayt').filter(e => e.type === 'general');
    const lastTyt = tytExams.length > 0 ? tytExams[tytExams.length - 1] : null;
    const lastAyt = aytExams.length > 0 ? aytExams[aytExams.length - 1] : null;

    const compCanvas = document.getElementById('netComparisonChart');
    if (compCanvas && (lastTyt || lastAyt)) {
      const branchLabels = [];
      const branchNets = [];
      const branchColors = [];

      if (lastTyt) {
        Object.entries(lastTyt.results).forEach(([k, v], i) => {
          branchLabels.push('TYT ' + k);
          branchNets.push(YKS.Storage.calcNet(v.dogru, v.yanlis));
          branchColors.push(colors[i % colors.length]);
        });
      }
      if (lastAyt) {
        Object.entries(lastAyt.results).forEach(([k, v], i) => {
          branchLabels.push('AYT ' + k);
          branchNets.push(YKS.Storage.calcNet(v.dogru, v.yanlis));
          branchColors.push(colors[(i + 5) % colors.length]);
        });
      }

      this.chartInstances.push(new Chart(compCanvas, {
        type: 'bar',
        data: {
          labels: branchLabels,
          datasets: [{
            label: 'Net',
            data: branchNets,
            backgroundColor: branchColors.map(c => c + '60'),
            borderColor: branchColors,
            borderWidth: 1,
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: '#8888a8', font: { size: 10 } }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { color: '#555570' }, grid: { color: 'rgba(100,100,160,0.08)' } }
          }
        }
      }));
    }
  }
};
