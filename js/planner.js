// ========================================
// GÜNLÜK PLAN (DAILY PLANNER)
// ========================================
window.YKS = window.YKS || {};

YKS.Planner = {
  selectedDate: new Date().toISOString().split('T')[0],

  render() {
    const content = document.getElementById('content');
    const tasks = YKS.Storage.getDailyTasks(this.selectedDate);
    const today = new Date().toISOString().split('T')[0];
    const isToday = this.selectedDate === today;

    // If no tasks for this date and it's today, generate them
    if (tasks.length === 0 && isToday) {
      const generated = this.generateDailyTasks();
      YKS.Storage.setDailyTasks(this.selectedDate, generated);
    }

    const currentTasks = YKS.Storage.getDailyTasks(this.selectedDate);
    const done = currentTasks.filter(t => t.done).length;

    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">📅 Günlük Çalışma Planı</div>
          <div class="page-subtitle">Her günün planına sadık kal, başarıya emin adımlarla ilerle</div>
        </div>

        <div class="card mb-24">
          <div class="planner-day-header">
            <div>
              <button class="btn btn-ghost btn-sm" onclick="YKS.Planner.changeDate(-1)">◀ Önceki</button>
            </div>
            <div class="planner-date">
              ${isToday ? '📌 Bugün — ' : ''}${new Date(this.selectedDate).toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
            <div>
              <button class="btn btn-ghost btn-sm" onclick="YKS.Planner.changeDate(1)">Sonraki ▶</button>
            </div>
          </div>

          <div class="flex-between mb-16">
            <div style="font-size:14px;color:var(--text-secondary);">${done}/${currentTasks.length} görev tamamlandı</div>
            <div style="display:flex;gap:8px;">
              ${isToday ? `<button class="btn btn-ghost btn-sm" onclick="YKS.Planner.regenerate()">🔄 Yeniden Oluştur</button>` : ''}
              <button class="btn btn-ghost btn-sm" onclick="YKS.Planner.addCustomTask()">+ Görev Ekle</button>
            </div>
          </div>

          <div class="progress-bar mb-24" style="height:8px">
            <div class="progress-fill" style="width:${currentTasks.length ? Math.round((done / currentTasks.length) * 100) : 0}%;background:linear-gradient(90deg,var(--neon-green),var(--neon-cyan))"></div>
          </div>

          ${this.renderTaskBlocks(currentTasks)}
        </div>

        <!-- Study Strategy Card -->
        <div class="card">
          <div class="card-title">💡 Çalışma Stratejisi</div>
          ${this.renderStrategyTips()}
        </div>
      </div>
    `;
  },

  renderTaskBlocks(tasks) {
    const morning = tasks.filter(t => t.block === 'morning');
    const afternoon = tasks.filter(t => t.block === 'afternoon');
    const evening = tasks.filter(t => t.block === 'evening');

    let html = '';

    if (morning.length > 0) {
      html += `<div class="planner-block">
        <div class="planner-block-title">🌅 Sabah (09:00 - 12:00)</div>
        ${morning.map((t, i) => this.renderTaskItem(t, tasks.indexOf(t))).join('')}
      </div>`;
    }

    if (afternoon.length > 0) {
      html += `<div class="planner-block">
        <div class="planner-block-title">☀️ Öğle (13:00 - 17:00)</div>
        ${afternoon.map((t, i) => this.renderTaskItem(t, tasks.indexOf(t))).join('')}
      </div>`;
    }

    if (evening.length > 0) {
      html += `<div class="planner-block">
        <div class="planner-block-title">🌙 Akşam (19:00 - 22:00)</div>
        ${evening.map((t, i) => this.renderTaskItem(t, tasks.indexOf(t))).join('')}
      </div>`;
    }

    if (tasks.length === 0) {
      html = `<div class="empty-state">
        <div class="empty-state-icon">📅</div>
        <div class="empty-state-text">Bu gün için plan yok</div>
        <div class="empty-state-desc">Görev ekle butonuyla kendi planını oluştur</div>
      </div>`;
    }

    return html;
  },

  renderTaskItem(task, index) {
    return `
      <div class="task-item ${task.done ? 'done' : ''}" onclick="YKS.Planner.toggleTask(${index})">
        <div class="task-checkbox">${task.done ? '✓' : ''}</div>
        <span class="task-text">${task.text}</span>
        ${task.duration ? `<span style="font-size:11px;color:var(--text-muted)">${task.duration} dk</span>` : ''}
        <span class="task-tag ${task.tag}">${task.tag}</span>
        <button class="delete-btn" onclick="event.stopPropagation();YKS.Planner.deleteTask(${index})" title="Sil">✕</button>
      </div>
    `;
  },

  toggleTask(index) {
    YKS.Storage.toggleDailyTask(this.selectedDate, index);
    YKS.Storage.updateStreak();
    YKS.App.updateStreak();
    this.render();
  },

  deleteTask(index) {
    const tasks = YKS.Storage.getDailyTasks(this.selectedDate);
    tasks.splice(index, 1);
    YKS.Storage.setDailyTasks(this.selectedDate, tasks);
    this.render();
  },

  changeDate(delta) {
    const d = new Date(this.selectedDate);
    d.setDate(d.getDate() + delta);
    this.selectedDate = d.toISOString().split('T')[0];
    this.render();
  },

  regenerate() {
    const tasks = this.generateDailyTasks();
    YKS.Storage.setDailyTasks(this.selectedDate, tasks);
    this.render();
  },

  addCustomTask() {
    const text = prompt('Görev açıklaması:');
    if (!text) return;
    const tasks = YKS.Storage.getDailyTasks(this.selectedDate);
    tasks.push({ text, tag: 'konu', block: 'evening', done: false });
    YKS.Storage.setDailyTasks(this.selectedDate, tasks);
    this.render();
  },

  generateDailyTasks() {
    const settings = YKS.Storage.getSettings();
    const examDate = new Date(settings.examDate);
    const today = new Date();
    const daysLeft = Math.max(1, Math.ceil((examDate - today) / 86400000));

    const statuses = YKS.Storage.getTopicStatuses();
    const tasks = [];

    // Determine study phase
    let phase;
    if (daysLeft > 60) phase = 'foundation';
    else if (daysLeft > 40) phase = 'practice';
    else if (daysLeft > 15) phase = 'intensive';
    else phase = 'final';

    // MORNING: Core subjects
    tasks.push({ text: '📝 25 Paragraf sorusu çöz', tag: 'soru', block: 'morning', done: false, duration: 40 });
    tasks.push({ text: '🔢 15 Matematik problemi çöz', tag: 'soru', block: 'morning', done: false, duration: 45 });

    // Find weak/not-started critical topics
    const allData = { ...YKS.Data.tyt, ...YKS.Data.ayt };
    const criticalNotDone = [];
    Object.values(allData).forEach(section => {
      section.topics.forEach(t => {
        const status = statuses[t.id]?.status || 'notStarted';
        if (t.priority === 'critical' && status !== 'completed') {
          criticalNotDone.push({ ...t, sectionName: section.name });
        }
      });
    });

    // AFTERNOON: Topic study based on weak areas
    if (criticalNotDone.length > 0) {
      const randomTopics = criticalNotDone.sort(() => Math.random() - 0.5).slice(0, 2);
      randomTopics.forEach(t => {
        tasks.push({
          text: `📚 ${t.sectionName} — ${t.name} konusunu çalış`,
          tag: 'konu',
          block: 'afternoon',
          done: false,
          duration: 60
        });
      });
    }

    if (phase === 'foundation') {
      tasks.push({ text: '📐 Geometri: Üçgenler pratiği (10 soru)', tag: 'soru', block: 'afternoon', done: false, duration: 30 });
    } else {
      tasks.push({ text: '🧪 Fen bilgisi soru çözümü (Fizik+Kimya+Bio 15 soru)', tag: 'soru', block: 'afternoon', done: false, duration: 40 });
    }

    // EVENING: Practice & Review
    if (phase === 'intensive' || phase === 'final') {
      tasks.push({ text: '📋 Mini deneme çöz (40 soru TYT Matematik)', tag: 'deneme', block: 'evening', done: false, duration: 50 });
    }

    tasks.push({ text: '🔁 Bugün çalışılan konuları tekrar et', tag: 'tekrar', block: 'evening', done: false, duration: 30 });
    tasks.push({ text: '📊 Varsa deneme analizini yap', tag: 'deneme', block: 'evening', done: false, duration: 20 });

    // Day-specific additions
    const dayOfWeek = today.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      // Weekend: Add full practice exam
      tasks.push({ text: '📝 Hafta sonu: Tam deneme çöz (TYT veya AYT)', tag: 'deneme', block: 'morning', done: false, duration: 165 });
    }

    if (dayOfWeek === 3) {
      tasks.push({ text: '🌍 Sosyal bilgiler kısa tekrar (Tarih+Coğrafya)', tag: 'tekrar', block: 'evening', done: false, duration: 30 });
    }

    return tasks;
  },

  renderStrategyTips() {
    const settings = YKS.Storage.getSettings();
    const examDate = new Date(settings.examDate);
    const daysLeft = Math.max(0, Math.ceil((examDate - new Date()) / 86400000));

    let phase, tips;

    if (daysLeft > 60) {
      phase = '📗 Temel Aşama';
      tips = [
        'Konu eksiklerini kapatmaya öncelik ver',
        'Her gün paragraf + problem çöz (asla atla)',
        'Kritik konuları (🔴) önce bitir',
        'Video anlatımlarla konuları hızlıca öğren'
      ];
    } else if (daysLeft > 40) {
      phase = '📙 Pratik Aşama';
      tips = [
        'Haftada en az 2 genel deneme çöz',
        'Deneme analizine odaklan: yanlışları konuya göre sınıfla',
        'Orta seviye konuları (🟡) tamamla',
        'Süre tutarak soru çöz, hız kazan'
      ];
    } else if (daysLeft > 15) {
      phase = '📕 Yoğun Aşama';
      tips = [
        'Haftada 3-4 deneme çöz',
        'Zayıf konulara haftalık tekrar yap',
        'AYT net artırma: Türev-İntegral, Organik Kimya odaklan',
        'Sosyal bilgilerde garanti netleri topla'
      ];
    } else {
      phase = '🔴 Final Aşama';
      tips = [
        'Sadece deneme + analiz + tekrar',
        'Yeni konu öğrenmeye ÇALIŞMA',
        'Bildiklerini pekiştir',
        'Bol su iç, düzenli uyu, stres yönetimi'
      ];
    }

    return `
      <div class="mb-16" style="font-size:16px;font-weight:700;color:var(--neon-blue)">${phase} — ${daysLeft} gün kaldı</div>
      ${tips.map(t => `
        <div style="padding:8px 12px;margin-bottom:6px;background:rgba(0,212,255,0.04);border-radius:8px;font-size:13px;border-left:3px solid var(--neon-blue);">
          ${t}
        </div>
      `).join('')}
    `;
  }
};
