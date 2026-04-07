// ========================================
// KONU TAKİP (TOPIC TRACKER)
// ========================================
window.YKS = window.YKS || {};

YKS.Topics = {
  expandedSections: new Set(),
  activeTab: 'tyt',
  filter: 'all',

  render() {
    const content = document.getElementById('content');
    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">📚 Konu Takip</div>
          <div class="page-subtitle">Tüm konuların durumunu takip et, önceliklere göre çalış</div>
        </div>

        <!-- TYT / AYT Tabs -->
        <div class="tabs">
          <button class="tab-btn ${this.activeTab === 'tyt' ? 'active' : ''}" onclick="YKS.Topics.switchTab('tyt')">TYT</button>
          <button class="tab-btn ${this.activeTab === 'ayt' ? 'active' : ''}" onclick="YKS.Topics.switchTab('ayt')">AYT Sayısal</button>
        </div>

        <!-- Priority Filter -->
        <div class="priority-filter">
          <button class="priority-filter-btn ${this.filter === 'all' ? 'active' : ''}" onclick="YKS.Topics.setFilter('all')">Tümü</button>
          <button class="priority-filter-btn ${this.filter === 'critical' ? 'active' : ''}" onclick="YKS.Topics.setFilter('critical')">🔴 Kritik</button>
          <button class="priority-filter-btn ${this.filter === 'important' ? 'active' : ''}" onclick="YKS.Topics.setFilter('important')">🟡 Önemli</button>
          <button class="priority-filter-btn ${this.filter === 'bonus' ? 'active' : ''}" onclick="YKS.Topics.setFilter('bonus')">🟢 Bonus</button>
          <button class="priority-filter-btn ${this.filter === 'notStarted' ? 'active' : ''}" onclick="YKS.Topics.setFilter('notStarted')">❌ Başlanmadı</button>
          <button class="priority-filter-btn ${this.filter === 'inProgress' ? 'active' : ''}" onclick="YKS.Topics.setFilter('inProgress')">🔄 Devam Eden</button>
        </div>

        <!-- Overall Progress -->
        ${this.renderOverallProgress()}

        <!-- Topic Sections -->
        <div id="topicSections">
          ${this.renderSections()}
        </div>
      </div>
    `;
  },

  switchTab(tab) {
    this.activeTab = tab;
    this.render();
  },

  setFilter(filter) {
    this.filter = filter;
    this.render();
  },

  renderOverallProgress() {
    const data = this.activeTab === 'tyt' ? YKS.Data.tyt : YKS.Data.ayt;
    const statuses = YKS.Storage.getTopicStatuses();
    let total = 0, completed = 0, critical = 0, criticalDone = 0;

    Object.values(data).forEach(section => {
      section.topics.forEach(topic => {
        total++;
        const status = statuses[topic.id]?.status || 'notStarted';
        if (status === 'completed') completed++;
        if (topic.priority === 'critical') {
          critical++;
          if (status === 'completed') criticalDone++;
        }
      });
    });

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const critPct = critical > 0 ? Math.round((criticalDone / critical) * 100) : 0;

    return `
      <div class="card mb-24">
        <div class="flex-between mb-8">
          <span style="font-weight:600;">${this.activeTab.toUpperCase()} Genel İlerleme</span>
          <span style="font-size:13px;color:var(--text-secondary);">${completed}/${total} konu</span>
        </div>
        <div class="progress-bar mb-16" style="height:10px">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="flex-between">
          <span style="font-size:12px;color:var(--text-secondary);">🔴 Kritik Konular: ${criticalDone}/${critical} (${critPct}%)</span>
          <span style="font-size:12px;color:var(--text-secondary);">Genel: ${pct}%</span>
        </div>
      </div>
    `;
  },

  renderSections() {
    const data = this.activeTab === 'tyt' ? YKS.Data.tyt : YKS.Data.ayt;
    const statuses = YKS.Storage.getTopicStatuses();

    return Object.entries(data).map(([key, section]) => {
      const sectionKey = `${this.activeTab}_${key}`;
      const isExpanded = this.expandedSections.has(sectionKey);

      // Filter topics
      let topics = section.topics;
      if (this.filter !== 'all') {
        if (['critical', 'important', 'bonus'].includes(this.filter)) {
          topics = topics.filter(t => t.priority === this.filter);
        } else {
          topics = topics.filter(t => {
            const status = statuses[t.id]?.status || 'notStarted';
            return status === this.filter;
          });
        }
      }

      if (topics.length === 0 && this.filter !== 'all') return '';

      const total = section.topics.length;
      const completed = section.topics.filter(t => (statuses[t.id]?.status || 'notStarted') === 'completed').length;
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

      return `
        <div class="topic-section">
          <div class="topic-section-header ${isExpanded ? 'expanded' : ''}" onclick="YKS.Topics.toggleSection('${sectionKey}')">
            <div class="topic-section-left">
              <span class="topic-section-icon">${section.icon}</span>
              <span class="topic-section-name">${section.name}</span>
              <span class="badge badge-info">${section.totalQuestions} soru</span>
            </div>
            <div class="topic-section-right">
              <div class="topic-section-progress" style="width:100px">
                <div class="progress-bar" style="height:6px">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>
              <span class="topic-section-count">${completed}/${total}</span>
              <span class="topic-section-arrow">▼</span>
            </div>
          </div>
          ${isExpanded ? `
            <div class="topic-list">
              ${topics.map(topic => this.renderTopicItem(topic, statuses)).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  },

  renderTopicItem(topic, statuses) {
    const status = statuses[topic.id]?.status || 'notStarted';

    return `
      <div class="topic-item">
        <div class="topic-priority ${topic.priority}"></div>
        <span class="topic-name">${topic.name}</span>
        <span class="topic-est" title="Tahmini soru sayısı">${topic.estQ} soru</span>
        <span class="topic-tip" title="${topic.tip}">${topic.tip}</span>
        <select class="topic-status-select" onchange="YKS.Topics.changeStatus('${topic.id}', this.value)">
          <option value="notStarted" ${status === 'notStarted' ? 'selected' : ''}>❌ Başlanmadı</option>
          <option value="inProgress" ${status === 'inProgress' ? 'selected' : ''}>🔄 Devam Ediyor</option>
          <option value="completed" ${status === 'completed' ? 'selected' : ''}>✅ Tamamlandı</option>
          <option value="needsReview" ${status === 'needsReview' ? 'selected' : ''}>🔁 Tekrar Gerekli</option>
        </select>
      </div>
    `;
  },

  toggleSection(key) {
    if (this.expandedSections.has(key)) {
      this.expandedSections.delete(key);
    } else {
      this.expandedSections.add(key);
    }
    this.render();
  },

  changeStatus(topicId, status) {
    YKS.Storage.setTopicStatus(topicId, status);
    YKS.Storage.updateStreak();
    YKS.App.updateStreak();
    // Don't re-render the entire page, just update counters
    const sectionsEl = document.getElementById('topicSections');
    if (sectionsEl) {
      sectionsEl.innerHTML = this.renderSections();
    }
  }
};
