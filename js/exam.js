// ========================================
// DENEME ANALİZİ (EXAM ANALYSIS)
// ========================================
window.YKS = window.YKS || {};

YKS.Exam = {
  activeTab: 'entry',
  examCategory: 'tyt',
  examType: 'general',
  selectedBranch: '',
  chartInstances: [],

  render() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">📝 Deneme Analizi</div>
          <div class="page-subtitle">Deneme sonuçlarını gir, branş bazlı net değişimini takip et</div>
        </div>

        <div class="tabs">
          <button class="tab-btn ${this.activeTab === 'entry' ? 'active' : ''}" onclick="YKS.Exam.switchTab('entry')">Deneme Gir</button>
          <button class="tab-btn ${this.activeTab === 'graphs' ? 'active' : ''}" onclick="YKS.Exam.switchTab('graphs')">Grafikler</button>
          <button class="tab-btn ${this.activeTab === 'history' ? 'active' : ''}" onclick="YKS.Exam.switchTab('history')">Geçmiş</button>
        </div>

        <div id="examContent">
          ${this.activeTab === 'entry' ? this.renderEntry() : ''}
          ${this.activeTab === 'graphs' ? this.renderGraphs() : ''}
          ${this.activeTab === 'history' ? this.renderHistory() : ''}
        </div>
      </div>
    `;

    if (this.activeTab === 'graphs') {
      setTimeout(() => this.initGraphs(), 100);
    }
  },

  switchTab(tab) {
    this.destroyCharts();
    this.activeTab = tab;
    this.render();
  },

  destroyCharts() {
    this.chartInstances.forEach(c => c.destroy());
    this.chartInstances = [];
  },

  // ==================== ENTRY TAB ====================
  renderEntry() {
    return `
      <!-- Category: TYT / AYT -->
      <div class="tabs mb-16">
        <button class="tab-btn ${this.examCategory === 'tyt' ? 'active' : ''}" onclick="YKS.Exam.setCategory('tyt')">TYT</button>
        <button class="tab-btn ${this.examCategory === 'ayt' ? 'active' : ''}" onclick="YKS.Exam.setCategory('ayt')">AYT</button>
      </div>

      <!-- Type: General / Branch -->
      <div class="exam-type-selector">
        <div class="exam-type-card ${this.examType === 'general' ? 'selected' : ''}" onclick="YKS.Exam.setType('general')">
          <div class="exam-type-icon">📋</div>
          <div class="exam-type-label">Genel Deneme</div>
          <div class="exam-type-desc">Tüm branşları gir</div>
        </div>
        <div class="exam-type-card ${this.examType === 'branch' ? 'selected' : ''}" onclick="YKS.Exam.setType('branch')">
          <div class="exam-type-icon">🎯</div>
          <div class="exam-type-label">Branş Denemesi</div>
          <div class="exam-type-desc">Tek branş gir</div>
        </div>
      </div>

      ${this.examType === 'branch' ? this.renderBranchSelector() : ''}

      <div class="card">
        <div class="card-title">${this.examCategory.toUpperCase()} ${this.examType === 'general' ? 'Genel' : 'Branş'} Deneme Girişi</div>
        <form id="examForm" onsubmit="YKS.Exam.saveExam(event)">
          ${this.examType === 'general' ? this.renderGeneralInputs() : this.renderBranchInputs()}
          
          <div class="flex-between mt-24">
            <div>
              <span style="font-size:16px;font-weight:700;">Toplam Net: </span>
              <span class="net-display" id="totalNetDisplay">0.00</span>
            </div>
            <button type="submit" class="btn btn-success btn-lg">💾 Kaydet</button>
          </div>
        </form>
      </div>
    `;
  },

  setCategory(cat) {
    this.examCategory = cat;
    this.selectedBranch = '';
    this.render();
  },

  setType(type) {
    this.examType = type;
    this.selectedBranch = '';
    this.render();
  },

  renderBranchSelector() {
    const branches = this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches;
    return `
      <div class="form-group mb-24">
        <label class="form-label">Branş Seç</label>
        <select class="form-select" onchange="YKS.Exam.selectBranch(this.value)" id="branchSelect">
          <option value="">-- Branş seçin --</option>
          ${branches.map(b => `<option value="${b.key}" ${this.selectedBranch === b.key ? 'selected' : ''}>${b.name} (${b.total} soru)</option>`).join('')}
        </select>
      </div>
    `;
  },

  selectBranch(branch) {
    this.selectedBranch = branch;
    this.render();
  },

  renderGeneralInputs() {
    const branches = this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches;
    return `
      <table class="exam-input-table">
        <thead>
          <tr>
            <th style="text-align:left">Branş</th>
            <th>Doğru</th>
            <th>Yanlış</th>
            <th>Boş</th>
            <th>Net</th>
          </tr>
        </thead>
        <tbody>
          ${branches.map(b => `
            <tr>
              <td>${b.name} <span style="color:var(--text-muted);font-size:11px">(${b.total})</span></td>
              <td><input type="number" min="0" max="${b.total}" value="0" id="d_${b.key}" oninput="YKS.Exam.recalcNets('${b.key}', ${b.total})"></td>
              <td><input type="number" min="0" max="${b.total}" value="0" id="y_${b.key}" oninput="YKS.Exam.recalcNets('${b.key}', ${b.total})"></td>
              <td><input type="number" min="0" max="${b.total}" value="0" id="b_${b.key}" readonly style="opacity:0.5"></td>
              <td><span class="net-display" id="net_${b.key}">0.00</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  },

  renderBranchInputs() {
    if (!this.selectedBranch) {
      return '<div class="empty-state"><div class="empty-state-icon">🎯</div><div class="empty-state-text">Branş seçin</div></div>';
    }

    const branches = this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches;
    const b = branches.find(br => br.key === this.selectedBranch);
    if (!b) return '';

    return `
      <table class="exam-input-table">
        <thead>
          <tr>
            <th style="text-align:left">Branş</th>
            <th>Doğru</th>
            <th>Yanlış</th>
            <th>Boş</th>
            <th>Net</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>${b.name} <span style="color:var(--text-muted);font-size:11px">(${b.total})</span></td>
            <td><input type="number" min="0" max="${b.total}" value="0" id="d_${b.key}" oninput="YKS.Exam.recalcNets('${b.key}', ${b.total})"></td>
            <td><input type="number" min="0" max="${b.total}" value="0" id="y_${b.key}" oninput="YKS.Exam.recalcNets('${b.key}', ${b.total})"></td>
            <td><input type="number" min="0" max="${b.total}" value="0" id="b_${b.key}" readonly style="opacity:0.5"></td>
            <td><span class="net-display" id="net_${b.key}">0.00</span></td>
          </tr>
        </tbody>
      </table>
    `;
  },

  recalcNets(branchKey, total) {
    const d = parseInt(document.getElementById(`d_${branchKey}`)?.value || 0);
    const y = parseInt(document.getElementById(`y_${branchKey}`)?.value || 0);
    const bos = total - d - y;

    const bosEl = document.getElementById(`b_${branchKey}`);
    if (bosEl) bosEl.value = Math.max(0, bos);

    const net = YKS.Storage.calcNet(d, y);
    const netEl = document.getElementById(`net_${branchKey}`);
    if (netEl) {
      netEl.textContent = net.toFixed(2);
      netEl.className = net < 0 ? 'net-display negative' : 'net-display';
    }

    // Update total
    this.updateTotalNet();
  },

  updateTotalNet() {
    const branches = this.examType === 'general'
      ? (this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches)
      : (this.selectedBranch ? [{ key: this.selectedBranch }] : []);

    let total = 0;
    branches.forEach(b => {
      const d = parseInt(document.getElementById(`d_${b.key}`)?.value || 0);
      const y = parseInt(document.getElementById(`y_${b.key}`)?.value || 0);
      total += YKS.Storage.calcNet(d, y);
    });

    const totalEl = document.getElementById('totalNetDisplay');
    if (totalEl) {
      totalEl.textContent = total.toFixed(2);
      totalEl.className = total < 0 ? 'net-display negative' : 'net-display';
    }
  },

  saveExam(event) {
    event.preventDefault();

    const branches = this.examType === 'general'
      ? (this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches)
      : (this.selectedBranch ? [YKS.Data[this.examCategory === 'tyt' ? 'tytBranches' : 'aytBranches'].find(b => b.key === this.selectedBranch)] : []);

    if (branches.length === 0) return;

    const results = {};
    branches.forEach(b => {
      const d = parseInt(document.getElementById(`d_${b.key}`)?.value || 0);
      const y = parseInt(document.getElementById(`y_${b.key}`)?.value || 0);
      const bos = b.total - d - y;
      results[b.key] = { dogru: d, yanlis: y, bos: Math.max(0, bos), total: b.total };
    });

    const exam = {
      category: this.examCategory,
      type: this.examType,
      branch: this.examType === 'branch' ? this.selectedBranch : null,
      results: results
    };

    YKS.Storage.addExam(exam);
    YKS.Storage.updateStreak();
    YKS.App.updateStreak();

    // Show success
    alert('✅ Deneme kaydedildi!');
    this.render();
  },

  // ==================== GRAPHS TAB ====================
  renderGraphs() {
    return `
      <div class="tabs mb-16">
        <button class="tab-btn ${this.examCategory === 'tyt' ? 'active' : ''}" onclick="YKS.Exam.setGraphCategory('tyt')">TYT</button>
        <button class="tab-btn ${this.examCategory === 'ayt' ? 'active' : ''}" onclick="YKS.Exam.setGraphCategory('ayt')">AYT</button>
      </div>

      <!-- Total Net Trend -->
      <div class="card mb-24">
        <div class="card-title">📈 ${this.examCategory.toUpperCase()} Toplam Net Trendi</div>
        <div class="chart-container">
          <canvas id="totalNetChart"></canvas>
        </div>
      </div>

      <!-- Branch-by-Branch Charts -->
      <div class="card mb-24">
        <div class="card-title">📊 Branş Bazlı Net Değişimi</div>
        <div class="chart-container" style="max-height:450px">
          <canvas id="branchNetChart"></canvas>
        </div>
      </div>

      <!-- Individual Branch Cards -->
      <div class="grid-2">
        ${this.renderBranchCards()}
      </div>
    `;
  },

  setGraphCategory(cat) {
    this.destroyCharts();
    this.examCategory = cat;
    this.render();
  },

  renderBranchCards() {
    const branches = this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches;
    return branches.map(b => `
      <div class="card">
        <div class="card-title">${b.name} Net Trendi</div>
        <div class="chart-container" style="max-height:200px">
          <canvas id="branchChart_${b.key}"></canvas>
        </div>
      </div>
    `).join('');
  },

  initGraphs() {
    this.destroyCharts();
    const branches = this.examCategory === 'tyt' ? YKS.Data.tytBranches : YKS.Data.aytBranches;
    const exams = YKS.Storage.getExamsByCategory(this.examCategory);
    const settings = YKS.Storage.getSettings();

    // Colors for branches
    const colors = [
      '#00d4ff', '#00ff88', '#b44dff', '#ff3366', '#ffcc00',
      '#ff8c00', '#00ffd5', '#ff69b4', '#7b68ee', '#32cd32'
    ];

    // Total net chart
    const generalExams = exams.filter(e => e.type === 'general');
    if (generalExams.length > 0) {
      const labels = generalExams.map((e, i) => {
        const d = new Date(e.createdAt);
        return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' });
      });
      const totalNets = generalExams.map(e => YKS.Storage.calcTotalNet(e.results));
      const target = this.examCategory === 'tyt' ? settings.targetTytNet : settings.targetAytNet;

      const totalCanvas = document.getElementById('totalNetChart');
      if (totalCanvas) {
        this.chartInstances.push(new Chart(totalCanvas, {
          type: 'line',
          data: {
            labels,
            datasets: [
              {
                label: 'Toplam Net',
                data: totalNets,
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0,212,255,0.1)',
                borderWidth: 3,
                tension: 0.3,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#00d4ff'
              },
              {
                label: 'Hedef',
                data: new Array(labels.length).fill(target),
                borderColor: '#ff3366',
                borderWidth: 2,
                borderDash: [8, 4],
                pointRadius: 0,
                fill: false
              }
            ]
          },
          options: this.getChartOptions()
        }));
      }

      // Branch net chart (all branches on one chart)
      const branchCanvas = document.getElementById('branchNetChart');
      if (branchCanvas) {
        const datasets = branches.map((b, i) => {
          const branchNets = generalExams.map(e => {
            if (e.results[b.key]) return YKS.Storage.calcNet(e.results[b.key].dogru, e.results[b.key].yanlis);
            return null;
          });
          return {
            label: b.name,
            data: branchNets,
            borderColor: colors[i % colors.length],
            backgroundColor: 'transparent',
            borderWidth: 2,
            tension: 0.3,
            pointRadius: 4,
            pointBackgroundColor: colors[i % colors.length]
          };
        });

        this.chartInstances.push(new Chart(branchCanvas, {
          type: 'line',
          data: { labels, datasets },
          options: this.getChartOptions()
        }));
      }
    }

    // Individual branch charts
    branches.forEach((b, i) => {
      const branchExams = exams.filter(e => {
        if (e.type === 'general') return e.results[b.key] !== undefined;
        if (e.type === 'branch') return e.branch === b.key;
        return false;
      });

      if (branchExams.length === 0) return;

      const labels = branchExams.map(e => new Date(e.createdAt).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' }));
      const nets = branchExams.map(e => {
        const r = e.results[b.key];
        return r ? YKS.Storage.calcNet(r.dogru, r.yanlis) : 0;
      });

      const canvas = document.getElementById(`branchChart_${b.key}`);
      if (canvas) {
        this.chartInstances.push(new Chart(canvas, {
          type: 'line',
          data: {
            labels,
            datasets: [{
              label: b.name + ' Net',
              data: nets,
              borderColor: colors[i % colors.length],
              backgroundColor: colors[i % colors.length] + '15',
              borderWidth: 2,
              tension: 0.3,
              fill: true,
              pointRadius: 4,
              pointBackgroundColor: colors[i % colors.length]
            }]
          },
          options: this.getChartOptions(true)
        }));
      }
    });
  },

  getChartOptions(compact = false) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: !compact,
          labels: { color: '#8888a8', font: { family: 'Inter', size: 11 }, boxWidth: 12 }
        }
      },
      scales: {
        x: {
          ticks: { color: '#555570', font: { size: 10 } },
          grid: { color: 'rgba(100,100,160,0.08)' }
        },
        y: {
          ticks: { color: '#555570', font: { size: 10 } },
          grid: { color: 'rgba(100,100,160,0.08)' },
          beginAtZero: true
        }
      }
    };
  },

  // ==================== HISTORY TAB ====================
  renderHistory() {
    const exams = YKS.Storage.getExams().slice().reverse();

    if (exams.length === 0) {
      return '<div class="empty-state"><div class="empty-state-icon">📝</div><div class="empty-state-text">Henüz deneme girilmedi</div><div class="empty-state-desc">Deneme Gir sekmesinden ilk denemenizi girin</div></div>';
    }

    return `
      <div class="card">
        <div class="flex-between mb-16">
          <div class="card-title" style="margin-bottom:0">Tüm Denemeler (${exams.length})</div>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Tarih</th>
              <th>Tür</th>
              <th>Kategori</th>
              <th>Branş</th>
              <th>Toplam Net</th>
              <th>Detay</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${exams.map(e => {
              const date = new Date(e.createdAt).toLocaleDateString('tr-TR');
              const totalNet = YKS.Storage.calcTotalNet(e.results);
              const typeLabel = e.type === 'general' ? 'Genel' : 'Branş';
              const branchLabel = e.branch || '-';
              const details = Object.entries(e.results).map(([k, v]) =>
                `${k}: ${YKS.Storage.calcNet(v.dogru, v.yanlis).toFixed(1)}`
              ).join(' | ');

              return `
                <tr>
                  <td>${date}</td>
                  <td><span class="exam-history-type ${e.category}">${e.category.toUpperCase()}</span></td>
                  <td>${typeLabel}</td>
                  <td>${branchLabel}</td>
                  <td><span class="net-display" style="font-size:14px">${totalNet.toFixed(2)}</span></td>
                  <td style="font-size:11px;color:var(--text-secondary);max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${details}">${details}</td>
                  <td><button class="delete-btn" onclick="YKS.Exam.deleteExam('${e.id}')" title="Sil">🗑️</button></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  deleteExam(id) {
    if (confirm('Bu denemeyi silmek istediğinize emin misiniz?')) {
      YKS.Storage.deleteExam(id);
      this.render();
    }
  }
};
