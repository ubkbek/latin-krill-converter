<template>
  <div id="app" class="min-vh-100 bg-slate-50 d-flex flex-column">
    <!-- Main Content -->
    <main class="flex-grow-1 py-4">
      <div class="container px-3">
        <UzbekScriptConverter />
      </div>
    </main>

    <!-- Footer -->
    <footer class="py-4 mt-5 bg-white border-top text-center text-secondary small">
      <div class="container">
        <p class="mb-0 text-muted">Matn konverteri moduli. Versiya: 2.0</p>
      </div>
    </footer>
  </div>
</template>

<script>
import UzbekScriptConverter from './components/UzbekScriptConverter.vue'

export default {
  name: 'App',
  components: {
    UzbekScriptConverter
  }
}
</script>

<style>
/* Import Premium Modern Typography */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

/* Global variables and styles */
:root {
  --bg-slate-50: #f8fafc;
  --bg-dark-slate: #0b0f19;
  --border-light: rgba(226, 232, 240, 0.8);
  --text-primary-light: #6366f1;
}

body {
  background-color: var(--bg-slate-50) !important;
  /* Beautiful corporate grid pattern */
  background-image: radial-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px);
  background-size: 24px 24px;
  color: #1e293b;
  margin: 0;
  padding: 0;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
}

.bg-slate-50 {
  background-color: var(--bg-slate-50);
}

.bg-dark-slate {
  background-color: var(--bg-dark-slate) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.text-primary-light {
  color: #818cf8 !important;
}

.brand-title {
  letter-spacing: -0.025em;
  font-size: 1.2rem;
  background: linear-gradient(135deg, #ffffff 40%, #c7d2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge-version {
  background-color: rgba(99, 102, 241, 0.15) !important;
  border: 1px solid rgba(129, 140, 248, 0.3) !important;
  font-weight: 600;
  font-size: 0.75rem;
}

.badge-status {
  background-color: rgba(16, 185, 129, 0.1) !important;
  border: 1px solid rgba(16, 185, 129, 0.2) !important;
  color: #34d399 !important;
  font-weight: 600;
  font-size: 0.75rem;
}

/* Custom button classes and global form control styles */
.btn:focus, .form-control:focus {
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15) !important;
  border-color: #6366f1 !important;
}

/* Custom modern scrollbars */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.3);
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.5);
}
</style>
