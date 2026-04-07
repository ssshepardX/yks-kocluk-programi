// ========================================
// AYARLAR (SETTINGS)
// ========================================
window.YKS = window.YKS || {};

YKS.Settings = {
  render() {
    const settings = YKS.Storage.getSettings();
    const content = document.getElementById('content');

    content.innerHTML = `
      <div class="fade-in">
        <div class="page-header">
          <div class="page-title">⚙️ Ayarlar</div>
          <div class="page-subtitle">Hedeflerini ve uygulama tercihlerini ayarla</div>
        </div>

        <!-- Target Settings -->
        <div class="card mb-24">
          <div class="settings-section">
            <div class="settings-section-title">🎯 Hedefler</div>
            
            <div class="settings-row">
              <div>
                <div class="settings-row-label">TYT Hedef Net</div>
                <div class="settings-row-desc">Minimum ulaşmak istediğin TYT net sayısı</div>
              </div>
              <input type="number" class="form-input settings-row-input" value="${settings.targetTytNet}" id="settingTytNet" min="0" max="120">
            </div>

            <div class="settings-row">
              <div>
                <div class="settings-row-label">AYT Hedef Net</div>
                <div class="settings-row-desc">Minimum ulaşmak istediğin AYT net sayısı</div>
              </div>
              <input type="number" class="form-input settings-row-input" value="${settings.targetAytNet}" id="settingAytNet" min="0" max="80">
            </div>

            <div class="settings-row">
              <div>
                <div class="settings-row-label">Sınav Tarihi</div>
                <div class="settings-row-desc">YKS 2026 sınav tarihi</div>
              </div>
              <input type="date" class="form-input settings-row-input" value="${settings.examDate}" id="settingExamDate">
            </div>
          </div>
        </div>

        <!-- Timer Settings -->
        <div class="card mb-24">
          <div class="settings-section">
            <div class="settings-section-title">⏱️ Pomodoro Ayarları</div>
            
            <div class="settings-row">
              <div>
                <div class="settings-row-label">Çalışma Süresi</div>
                <div class="settings-row-desc">Her pomodoro çalışma süresi (dakika)</div>
              </div>
              <input type="number" class="form-input settings-row-input" value="${settings.pomodoroWork}" id="settingPomWork" min="5" max="60">
            </div>

            <div class="settings-row">
              <div>
                <div class="settings-row-label">Kısa Mola</div>
                <div class="settings-row-desc">Pomodoro arası mola süresi (dakika)</div>
              </div>
              <input type="number" class="form-input settings-row-input" value="${settings.pomodoroBreak}" id="settingPomBreak" min="1" max="30">
            </div>

            <div class="settings-row">
              <div>
                <div class="settings-row-label">Uzun Mola</div>
                <div class="settings-row-desc">4 pomodoro sonrası uzun mola (dakika)</div>
              </div>
              <input type="number" class="form-input settings-row-input" value="${settings.pomodoroLongBreak}" id="settingPomLong" min="5" max="60">
            </div>
          </div>
        </div>

        <!-- Save Button -->
        <div style="text-align:center;margin-bottom:32px;">
          <button class="btn btn-success btn-lg" onclick="YKS.Settings.save()">💾 Ayarları Kaydet</button>
        </div>

        <!-- Data Management -->
        <div class="card mb-24">
          <div class="settings-section">
            <div class="settings-section-title">💾 Veri Yönetimi</div>
            
            <div class="settings-row">
              <div>
                <div class="settings-row-label">Verileri Dışa Aktar</div>
                <div class="settings-row-desc">Tüm verilerini JSON dosyası olarak indir</div>
              </div>
              <button class="btn btn-ghost" onclick="YKS.Settings.exportData()">📤 Dışa Aktar</button>
            </div>

            <div class="settings-row">
              <div>
                <div class="settings-row-label">Verileri İçe Aktar</div>
                <div class="settings-row-desc">JSON dosyasından verilerini geri yükle</div>
              </div>
              <div>
                <input type="file" id="importFile" accept=".json" style="display:none" onchange="YKS.Settings.importData(event)">
                <button class="btn btn-ghost" onclick="document.getElementById('importFile').click()">📥 İçe Aktar</button>
              </div>
            </div>

            <div class="settings-row" style="border-bottom:none">
              <div>
                <div class="settings-row-label" style="color:var(--neon-pink)">Tüm Verileri Sil</div>
                <div class="settings-row-desc">Dikkat! Bu işlem geri alınamaz</div>
              </div>
              <button class="btn btn-danger" onclick="YKS.Settings.resetAll()">🗑️ Sıfırla</button>
            </div>
          </div>
        </div>

        <!-- About -->
        <div class="card" style="text-align:center;padding:32px;">
          <div style="font-size:24px;margin-bottom:8px;">🎯</div>
          <div style="font-size:18px;font-weight:800;margin-bottom:4px;">YKS Koçluk <span style="color:var(--neon-blue)">2026</span></div>
          <div style="font-size:13px;color:var(--text-secondary);margin-bottom:4px;">Sayısal — Net Yükseltme Programı</div>
          <div style="font-size:11px;color:var(--text-muted);">v1.0.0 — Başarılar! 🚀</div>
        </div>
      </div>
    `;
  },

  save() {
    const settings = {
      targetTytNet: parseInt(document.getElementById('settingTytNet').value) || 65,
      targetAytNet: parseInt(document.getElementById('settingAytNet').value) || 40,
      examDate: document.getElementById('settingExamDate').value || YKS.Data.examDate,
      pomodoroWork: parseInt(document.getElementById('settingPomWork').value) || 25,
      pomodoroBreak: parseInt(document.getElementById('settingPomBreak').value) || 5,
      pomodoroLongBreak: parseInt(document.getElementById('settingPomLong').value) || 15,
    };

    YKS.Storage.saveSettings(settings);
    alert('✅ Ayarlar kaydedildi!');
  },

  exportData() {
    const data = YKS.Storage.exportAll();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yks-kocluk-yedek-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const success = YKS.Storage.importAll(e.target.result);
      if (success) {
        alert('✅ Veriler başarıyla yüklendi!');
        YKS.App.navigate('dashboard');
      } else {
        alert('❌ Dosya okunamadı. Geçerli bir yedek dosyası seçin.');
      }
    };
    reader.readAsText(file);
  },

  resetAll() {
    if (confirm('⚠️ Tüm veriler silinecek! Emin misiniz?')) {
      if (confirm('Son kez soruyorum: GERÇEkten tüm verileri silmek istiyor musun?')) {
        YKS.Storage.resetAll();
        alert('🗑️ Tüm veriler silindi.');
        YKS.App.navigate('dashboard');
      }
    }
  }
};
