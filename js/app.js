// ========================================
// ANA UYGULAMA (APP CONTROLLER)
// ========================================
window.YKS = window.YKS || {};

YKS.App = {
  currentPage: 'dashboard',

  init() {
    // Set up navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const page = item.dataset.page;
        if (page) this.navigate(page);
      });
    });

    // Update streak display
    this.updateStreak();

    // Navigate to dashboard
    this.navigate('dashboard');
  },

  navigate(page) {
    // Clean up previous page
    if (this.currentPage === 'timer' && YKS.Timer.interval) {
      // Don't stop timer when navigating away
    }
    if (this.currentPage === 'dashboard' && YKS.Dashboard.countdownInterval) {
      clearInterval(YKS.Dashboard.countdownInterval);
    }
    if (this.currentPage === 'stats') {
      YKS.Stats.destroyCharts();
    }
    if (this.currentPage === 'exam') {
      YKS.Exam.destroyCharts();
    }

    this.currentPage = page;

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === page);
    });

    // Render page
    switch (page) {
      case 'dashboard':
        YKS.Dashboard.render();
        break;
      case 'topics':
        YKS.Topics.render();
        break;
      case 'exam':
        YKS.Exam.render();
        break;
      case 'planner':
        YKS.Planner.render();
        break;
      case 'timer':
        YKS.Timer.render();
        break;
      case 'stats':
        YKS.Stats.render();
        break;
      case 'settings':
        YKS.Settings.render();
        break;
      default:
        YKS.Dashboard.render();
    }

    // Scroll to top
    document.getElementById('content').scrollTop = 0;
  },

  updateStreak() {
    const streak = YKS.Storage.getStreak();
    const countEl = document.getElementById('streakCount');
    if (countEl) countEl.textContent = streak.current;
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  YKS.App.init();
});
