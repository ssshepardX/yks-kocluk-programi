// ========================================
// STORAGE - localStorage Yönetimi
// ========================================
window.YKS = window.YKS || {};

YKS.Storage = {
  KEYS: {
    EXAMS: 'yks_exams',
    TOPICS: 'yks_topics',
    POMODORO: 'yks_pomodoro',
    DAILY_TASKS: 'yks_daily_tasks',
    SETTINGS: 'yks_settings',
    STREAK: 'yks_streak',
    FIRST_RUN: 'yks_first_run'
  },

  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Storage get error:', e);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  // ---- EXAMS ----
  getExams() {
    return this.get(this.KEYS.EXAMS) || [];
  },

  addExam(exam) {
    const exams = this.getExams();
    exam.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    exam.createdAt = new Date().toISOString();
    exams.push(exam);
    this.set(this.KEYS.EXAMS, exams);
    return exam;
  },

  deleteExam(id) {
    const exams = this.getExams().filter(e => e.id !== id);
    this.set(this.KEYS.EXAMS, exams);
  },

  getExamsByCategory(category) {
    return this.getExams().filter(e => e.category === category);
  },

  getExamsByBranch(category, branch) {
    return this.getExams().filter(e => {
      if (e.category !== category) return false;
      if (e.type === 'branch') return e.branch === branch;
      return e.results && e.results[branch] !== undefined;
    });
  },

  // ---- TOPICS ----
  getTopicStatuses() {
    return this.get(this.KEYS.TOPICS) || {};
  },

  setTopicStatus(topicId, status) {
    const topics = this.getTopicStatuses();
    topics[topicId] = {
      status: status,
      updatedAt: new Date().toISOString()
    };
    this.set(this.KEYS.TOPICS, topics);
  },

  getTopicStatus(topicId) {
    const topics = this.getTopicStatuses();
    return topics[topicId] ? topics[topicId].status : 'notStarted';
  },

  // ---- POMODORO ----
  getPomodoroSessions() {
    return this.get(this.KEYS.POMODORO) || [];
  },

  addPomodoroSession(session) {
    const sessions = this.getPomodoroSessions();
    session.date = new Date().toISOString();
    sessions.push(session);
    this.set(this.KEYS.POMODORO, sessions);
  },

  getTodayStudyMinutes() {
    const today = new Date().toISOString().split('T')[0];
    return this.getPomodoroSessions()
      .filter(s => s.date.startsWith(today))
      .reduce((sum, s) => sum + (s.duration || 25), 0);
  },

  // ---- DAILY TASKS ----
  getDailyTasks(date) {
    const all = this.get(this.KEYS.DAILY_TASKS) || {};
    return all[date] || [];
  },

  setDailyTasks(date, tasks) {
    const all = this.get(this.KEYS.DAILY_TASKS) || {};
    all[date] = tasks;
    this.set(this.KEYS.DAILY_TASKS, all);
  },

  toggleDailyTask(date, index) {
    const tasks = this.getDailyTasks(date);
    if (tasks[index]) {
      tasks[index].done = !tasks[index].done;
      this.setDailyTasks(date, tasks);
    }
    return tasks;
  },

  // ---- SETTINGS ----
  getSettings() {
    return this.get(this.KEYS.SETTINGS) || {
      targetTytNet: 65,
      targetAytNet: 40,
      examDate: YKS.Data.examDate,
      pomodoroWork: 25,
      pomodoroBreak: 5,
      pomodoroLongBreak: 15
    };
  },

  saveSettings(settings) {
    this.set(this.KEYS.SETTINGS, settings);
  },

  // ---- STREAK ----
  getStreak() {
    return this.get(this.KEYS.STREAK) || { current: 0, best: 0, lastDate: null };
  },

  updateStreak() {
    const streak = this.getStreak();
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    if (streak.lastDate === today) return streak;

    if (streak.lastDate === yesterday) {
      streak.current += 1;
    } else if (streak.lastDate !== today) {
      streak.current = 1;
    }

    streak.lastDate = today;
    if (streak.current > streak.best) streak.best = streak.current;
    this.set(this.KEYS.STREAK, streak);
    return streak;
  },

  // ---- FIRST RUN ----
  isFirstRun() {
    return !this.get(this.KEYS.FIRST_RUN);
  },

  markFirstRunDone() {
    this.set(this.KEYS.FIRST_RUN, true);
  },

  // ---- EXPORT / IMPORT ----
  exportAll() {
    const data = {};
    Object.values(this.KEYS).forEach(key => {
      data[key] = this.get(key);
    });
    return JSON.stringify(data, null, 2);
  },

  importAll(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      Object.entries(data).forEach(([key, value]) => {
        if (value !== null) this.set(key, value);
      });
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  },

  resetAll() {
    Object.values(this.KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },

  // ---- NET HESAPLAMA ----
  calcNet(dogru, yanlis) {
    return Math.round((dogru - yanlis / 4) * 100) / 100;
  },

  calcTotalNet(results) {
    let total = 0;
    Object.values(results).forEach(r => {
      total += this.calcNet(r.dogru, r.yanlis);
    });
    return Math.round(total * 100) / 100;
  },

  getLatestNets() {
    const tytExams = this.getExamsByCategory('tyt').filter(e => e.type === 'general');
    const aytExams = this.getExamsByCategory('ayt').filter(e => e.type === 'general');
    
    const latestTyt = tytExams.length > 0 ? tytExams[tytExams.length - 1] : null;
    const latestAyt = aytExams.length > 0 ? aytExams[aytExams.length - 1] : null;

    return {
      tyt: latestTyt ? this.calcTotalNet(latestTyt.results) : 0,
      ayt: latestAyt ? this.calcTotalNet(latestAyt.results) : 0,
      tytExam: latestTyt,
      aytExam: latestAyt
    };
  }
};
