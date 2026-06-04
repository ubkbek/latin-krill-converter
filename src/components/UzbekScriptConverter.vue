<template>
  <div class="converter-container py-2">
    <!-- Direction Selector -->
    <div class="row justify-content-center mb-4">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5">
        <div class="direction-tabs d-flex p-1 rounded-pill bg-white shadow-sm border">
          <button
            type="button"
            class="btn tab-btn flex-grow-1 rounded-pill py-2.5 border-0 d-flex align-items-center justify-content-center gap-2"
            :class="{ active: direction === 'latin-to-cyrillic' }"
            @click="setDirection('latin-to-cyrillic')"
          >
            <span class="tab-text">Lotin</span>
            <span class="material-icons tab-arrow" style="font-size: 1.2rem;">east</span>
            <span class="tab-text">Kirill</span>
          </button>
          <button
            type="button"
            class="btn tab-btn flex-grow-1 rounded-pill py-2.5 border-0 d-flex align-items-center justify-content-center gap-2"
            :class="{ active: direction === 'cyrillic-to-latin' }"
            @click="setDirection('cyrillic-to-latin')"
          >
            <span class="tab-text">Kirill</span>
            <span class="material-icons tab-arrow" style="font-size: 1.2rem;">east</span>
            <span class="tab-text">Lotin</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Textarea Fields Wrapper -->
    <div class="position-relative px-1">
      <div class="row g-4 justify-content-center align-items-stretch">
        
        <!-- Input Card -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 border-0 custom-card">
            <div class="card-header bg-transparent border-0 d-flex justify-content-between align-items-center pt-4 px-4 pb-2">
              <span class="fw-bold text-slate-800 d-inline-flex align-items-center card-title-text">
                <span class="material-icons me-2 text-indigo">edit_note</span>
                {{ inputLanguageLabel }}
              </span>
              <div class="d-flex align-items-center gap-2">
                <!-- Hidden file input -->
                <input
                  type="file"
                  ref="fileInput"
                  @change="handleFileUpload"
                  accept=".txt,.docx"
                  style="display: none;"
                />
                <button
                  type="button"
                  class="btn btn-header-action rounded-pill d-inline-flex align-items-center px-2.5 py-1 border-0"
                  @click="$refs.fileInput.click()"
                  title="Fayl yuklash (.txt, .docx)"
                >
                  <span class="material-icons me-1" style="font-size: 1.15rem;">upload_file</span>
                  <span>Fayl yuklash</span>
                </button>
                <button
                  v-if="inputText"
                  type="button"
                  class="btn btn-header-action rounded-pill d-inline-flex align-items-center px-2.5 py-1 border-0"
                  @click="formatInputText"
                  title="Matnni formatlash (ortiqcha bo‘shliq va qatorlarni tozalash)"
                >
                  <span class="material-icons me-1" style="font-size: 1.15rem;">auto_fix_high</span>
                  <span>Formatlash</span>
                </button>
                <button
                  v-if="previousInputText !== null"
                  type="button"
                  class="btn btn-header-action btn-undo-action rounded-circle p-0 d-inline-flex align-items-center justify-content-center border-0"
                  @click="undoFormat"
                  title="Formatlashni bekor qilish (orqaga qaytarish)"
                  style="width: 32px; height: 32px; min-width: 32px;"
                >
                  <span class="material-icons" style="font-size: 1.2rem;">undo</span>
                </button>
                <button
                  v-if="inputText"
                  type="button"
                  class="btn btn-clear-inline rounded-pill d-inline-flex align-items-center px-2.5 py-1 text-danger border-0"
                  @click="clear"
                  title="Matnni tozalash"
                >
                  <span class="material-icons me-1" style="font-size: 1.1rem;">delete_outline</span>
                  <span>Tozalash</span>
                </button>
              </div>
            </div>
            <div 
              class="card-body p-4 pt-1 position-relative"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="handleFileDrop"
            >
              <!-- Drag Overlay -->
              <div 
                v-if="isDragging" 
                class="drag-overlay d-flex flex-column justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 rounded-bottom-4"
              >
                <span class="material-icons display-4 text-indigo mb-2 drag-icon-pulse">cloud_upload</span>
                <span class="fw-bold text-slate-800 mb-1">Faylni tashlang</span>
                <span class="small text-muted">.txt yoki .docx fayli</span>
              </div>

              <textarea
                ref="inputArea"
                class="form-control border-0 custom-textarea shadow-none bg-transparent"
                v-model="inputText"
                :placeholder="inputPlaceholder"
                rows="12"
              ></textarea>
            </div>
            <div class="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center pb-4 px-4 pt-2">
              <span class="char-counter small d-inline-flex align-items-center">
                <span class="material-icons me-1 text-muted" style="font-size: 1.1rem;">equalizer</span>
                <span class="count-number">{{ inputCharCount }}</span>&nbsp;belgi&nbsp;·&nbsp;<span class="count-number">{{ inputWordCount }}</span>&nbsp;so‘z&nbsp;·&nbsp;<span class="count-number">{{ inputLineCount }}</span>&nbsp;qator&nbsp;·&nbsp;<span class="text-indigo fw-medium">{{ inputReadingTime }}</span>
              </span>
              <button
                type="button"
                class="btn btn-action-pill rounded-pill d-inline-flex align-items-center"
                :class="{ 'copied-success': inputCopied }"
                @click="copyText(inputText, 'Kiritilgan matn', 'input')"
                :disabled="!inputText"
              >
                <transition name="icon-flip" mode="out-in">
                  <span
                    :key="inputCopied ? 'done' : 'copy'"
                    class="material-icons me-1.5"
                    style="font-size: 1.1rem;"
                  >
                    {{ inputCopied ? 'done' : 'content_copy' }}
                  </span>
                </transition>
                <span>{{ inputCopied ? 'Nusxalandi!' : 'Nusxalash' }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Floating/Middle Swap Button (Desktop and Mobile styles differ) -->
        <div class="swap-floating-container d-none d-lg-block">
          <button
            type="button"
            class="btn btn-swap-floating shadow-md border"
            @click="swap"
            :class="{ rotated: isSwapRotated }"
            title="Yozuvlarni almashtirish"
          >
            <span class="material-icons">swap_horiz</span>
          </button>
        </div>

        <div class="col-12 d-lg-none text-center my-2">
          <button
            type="button"
            class="btn btn-action-pill btn-swap-mobile rounded-pill shadow-sm px-4 py-2 d-inline-flex align-items-center"
            @click="swap"
            title="Yozuvlarni almashtirish"
          >
            <span class="material-icons me-2 text-indigo">swap_vert</span>
            <span>Yozuvlarni almashtirish</span>
          </button>
        </div>

        <!-- Result Card -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 border-0 custom-card result-card">
            <div class="card-header bg-transparent border-0 d-flex justify-content-between align-items-center pt-4 px-4 pb-2">
              <span class="fw-bold text-indigo d-inline-flex align-items-center card-title-text">
                <span class="material-icons me-2">verified_user</span>
                {{ resultLanguageLabel }}
              </span>
              <div class="d-flex align-items-center gap-2">
                <div v-if="resultText" class="case-switcher btn-group bg-light rounded-pill p-0.5 border" role="group">
                  <button
                    type="button"
                    class="btn btn-case rounded-pill"
                    :class="{ active: caseMode === 'normal' }"
                    @click="caseMode = 'normal'"
                    title="Asl holati"
                  >Aa</button>
                  <button
                    type="button"
                    class="btn btn-case rounded-pill"
                    :class="{ active: caseMode === 'upper' }"
                    @click="caseMode = 'upper'"
                    title="KATTA HARFLAR"
                  >AA</button>
                  <button
                    type="button"
                    class="btn btn-case rounded-pill"
                    :class="{ active: caseMode === 'lower' }"
                    @click="caseMode = 'lower'"
                    title="kichik harflar"
                  >aa</button>
                  <button
                    type="button"
                    class="btn btn-case rounded-pill"
                    :class="{ active: caseMode === 'title' }"
                    @click="caseMode = 'title'"
                    title="Sarlavha ko‘rinishida"
                  >Ab</button>
                </div>
                <span class="badge badge-result rounded-pill px-2.5 py-1">Natija</span>
              </div>
            </div>
            <div class="card-body p-4 pt-1">
              <textarea
                class="form-control border-0 custom-textarea shadow-none bg-transparent"
                :value="resultText"
                :placeholder="resultPlaceholder"
                readonly
                rows="12"
              ></textarea>
            </div>
            <div class="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center pb-4 px-4 pt-2">
              <span class="char-counter small d-inline-flex align-items-center">
                <span class="material-icons me-1 text-muted" style="font-size: 1.1rem;">equalizer</span>
                <span class="count-number">{{ resultCharCount }}</span>&nbsp;belgi&nbsp;·&nbsp;<span class="count-number">{{ resultWordCount }}</span>&nbsp;so‘z&nbsp;·&nbsp;<span class="count-number">{{ resultLineCount }}</span>&nbsp;qator&nbsp;·&nbsp;<span class="text-indigo fw-medium">{{ resultReadingTime }}</span>
              </span>
              <div class="d-flex gap-2">
                <button
                  type="button"
                  class="btn btn-action-pill rounded-pill d-inline-flex align-items-center"
                  :class="{ 'copied-success': resultCopied }"
                  @click="copyText(resultText, 'Natija', 'result')"
                  :disabled="!resultText"
                  :title="'Natijani nusxalash (' + ctrlKeyLabel + ' + Enter)'"
                >
                  <transition name="icon-flip" mode="out-in">
                    <span
                      :key="resultCopied ? 'done' : 'copy'"
                      class="material-icons me-1.5"
                      style="font-size: 1.1rem;"
                    >
                      {{ resultCopied ? 'done' : 'content_copy' }}
                    </span>
                  </transition>
                  <span>{{ resultCopied ? 'Nusxalandi!' : 'Nusxalash' }}</span>
                </button>
                <button
                  type="button"
                  class="btn btn-action-pill btn-download rounded-pill d-inline-flex align-items-center"
                  @click="downloadResult"
                  :disabled="!resultText"
                >
                  <span class="material-icons me-1.5" style="font-size: 1.1rem;">download</span>
                  <span>Yuklab olish</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Keyboard Shortcuts Guide Bar -->
    <div class="d-flex flex-wrap justify-content-center gap-3 gap-md-4 mt-4 pt-3 text-secondary small border-top-dashed">
      <div class="d-flex align-items-center gap-1.5 shortcut-item">
        <span class="keyboard-key">{{ ctrlKeyLabel }}</span>
        <span class="keyboard-plus">+</span>
        <span class="keyboard-key">Enter</span>
        <span class="text-muted ms-1">Natijani nusxalash</span>
      </div>
    </div>

    <!-- Custom Success Message (Toast notification) -->
    <transition name="toast-fade">
      <div v-if="toast.show" class="custom-toast shadow-lg rounded-pill py-3 px-4 d-flex align-items-center">
        <div class="toast-pulse me-2">
          <span class="material-icons align-middle text-success" style="font-size: 1.3rem;">check_circle</span>
        </div>
        <span class="toast-message">{{ toast.message }}</span>
      </div>
    </transition>

    <!-- Floating Help Button -->
    <button
      type="button"
      class="btn-help-floating shadow-lg"
      @click="showSidebar = true"
      title="Foydalanish yo‘riqnomasi"
    >
      <span class="material-icons">help_outline</span>
    </button>

    <!-- Instructions Sidebar -->
    <transition name="sidebar-fade">
      <div v-if="showSidebar" class="sidebar-backdrop" @click="showSidebar = false"></div>
    </transition>
    
    <transition name="sidebar-slide">
      <div v-if="showSidebar" class="sidebar-drawer shadow-2xl">
        <div class="sidebar-header d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-2">
            <span class="material-icons text-indigo">menu_book</span>
            <h5 class="m-0 fw-bold text-slate-800">Foydalanish yo‘riqnomasi</h5>
          </div>
          <button type="button" class="btn-close-sidebar d-flex align-items-center justify-content-center" @click="showSidebar = false">
            <span class="material-icons">close</span>
          </button>
        </div>
        
        <div class="sidebar-body">
          <div class="sidebar-section">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-indigo small-icon">swap_horiz</span>
              <h6 class="m-0 fw-bold text-slate-800">1. Yozuvni almashtirish</h6>
            </div>
            <p class="text-secondary small">
              Lotin va Kirill yozuvlari orasidagi yo'nalishni tanlang. <strong>"Yozuvlarni almashtirish"</strong> tugmasi orqali kiritilgan matn va natijani o'rinlarini tezda almashtirishingiz mumkin.
            </p>
          </div>

          <div class="sidebar-section">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-indigo small-icon">upload_file</span>
              <h6 class="m-0 fw-bold text-slate-800">2. Fayl yuklash (Drag & Drop)</h6>
            </div>
            <p class="text-secondary small">
              <strong>.txt</strong> yoki <strong>.docx (Word)</strong> faylingizni shunchaki kiritish maydoniga sudrab kelib tashlang (Drag & Drop) yoki <strong>"Fayl yuklash"</strong> tugmasidan foydalaning. Matn bir zumda yuklanadi.
            </p>
          </div>

          <div class="sidebar-section">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-amber small-icon">auto_fix_high</span>
              <h6 class="m-0 fw-bold text-slate-800">3. Matnni formatlash va Bekor qilish</h6>
            </div>
            <p class="text-secondary small">
              <strong>"Formatlash"</strong> tugmasi orqali matndagi ortiqcha bo'shliqlar va bo'sh qatorlarni tozalang, tinish belgilaridan oldingi keraksiz bo'shliqlarni olib tashlang hamda gap boshidagi harflarni katta qiling. Agar o'zgarishlar ma'qul kelmasa, <strong>"Undo (Orqaga)"</strong> tugmasi bilan oldingi holatga qaytaring.
            </p>
          </div>

          <div class="sidebar-section">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-indigo small-icon">text_fields</span>
              <h6 class="m-0 fw-bold text-slate-800">4. Harflar registrini boshqarish</h6>
            </div>
            <p class="text-secondary small">
              Natija maydonidagi registr almashtirgichlari yordamida matnni o'zgartiring:
            </p>
            <ul class="text-secondary small ps-3">
              <li><strong>Aa</strong> - Asl holati (o'zgarishsiz)</li>
              <li><strong>AA</strong> - Hamma harflarni KATTA qilish</li>
              <li><strong>aa</strong> - Hamma harflarni kichik qilish</li>
              <li><strong>Ab</strong> - Har bir so'zning birinchi harfini katta qilish (Sarlavha ko'rinishi)</li>
            </ul>
          </div>

          <div class="sidebar-section">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-indigo small-icon">content_copy</span>
              <h6 class="m-0 fw-bold text-slate-800">5. Nusxalash va Yuklab olish</h6>
            </div>
            <p class="text-secondary small">
              <strong>"Nusxalash"</strong> tugmasi orqali natijani tezda oling. Klaviaturadagi <span class="keyboard-key">{{ ctrlKeyLabel }}</span> + <span class="keyboard-key">Enter</span> tezkor kombinatsiyasi ham natijani nusxalaydi. Matnni kompyuterga saqlash uchun <strong>"Yuklab olish"</strong> tugmasini bosing.
            </p>
          </div>

          <div class="sidebar-section mb-0 border-0 pb-0">
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="material-icons text-indigo small-icon">equalizer</span>
              <h6 class="m-0 fw-bold text-slate-800">6. Statistika va O'qish vaqti</h6>
            </div>
            <p class="text-secondary small mb-0">
              Har bir maydon ostida real vaqt rejimida belgilar soni, so'zlar, qatorlar soni hamda o'rtacha o'qish tezligiga asoslangan taxminiy vaqt ko'rsatiladi.
            </p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { latin2krill, krill2latin } from '../utils/converter'

export default {
  name: 'UzbekScriptConverter',
  data() {
    return {
      inputText: '',
      direction: 'latin-to-cyrillic',
      isSwapRotated: false,
      isDragging: false,
      caseMode: 'normal',
      previousInputText: null,
      isFormatting: false,
      inputCopied: false,
      resultCopied: false,
      toast: {
        show: false,
        message: '',
        timeout: null
      },
      showSidebar: false
    };
  },
  computed: {
    resultText() {
      let text = '';
      if (this.direction === 'latin-to-cyrillic') {
        text = latin2krill(this.inputText);
      } else {
        text = krill2latin(this.inputText);
      }
      
      if (this.caseMode === 'upper') {
        return text.toUpperCase();
      } else if (this.caseMode === 'lower') {
        return text.toLowerCase();
      } else if (this.caseMode === 'title') {
        return this.toTitleCase(text);
      }
      return text;
    },
    inputCharCount() {
      return this.inputText ? this.inputText.length : 0;
    },
    resultCharCount() {
      return this.resultText ? this.resultText.length : 0;
    },
    inputLanguageLabel() {
      return this.direction === 'latin-to-cyrillic' ? 'Lotin yozuvi' : 'Kirill yozuvi';
    },
    resultLanguageLabel() {
      return this.direction === 'latin-to-cyrillic' ? 'Kirill yozuvi' : 'Lotin yozuvi';
    },
    inputPlaceholder() {
      return this.direction === 'latin-to-cyrillic'
        ? 'Lotincha matnni kiriting...'
        : 'Кириллча матнни киритинг...';
    },
    resultPlaceholder() {
      return this.direction === 'latin-to-cyrillic'
        ? 'Natija bu yerda ko‘rinadi...'
        : 'Natija bu yerda ko‘rinadi...';
    },
    isMac() {
      if (typeof window === 'undefined') return false;
      return window.navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    },
    ctrlKeyLabel() {
      return this.isMac ? '⌘' : 'Ctrl';
    },
    inputWordCount() {
      if (!this.inputText) return 0;
      return this.inputText.trim().split(/\s+/).filter(Boolean).length;
    },
    resultWordCount() {
      if (!this.resultText) return 0;
      return this.resultText.trim().split(/\s+/).filter(Boolean).length;
    },
    inputLineCount() {
      if (!this.inputText) return 0;
      return this.inputText.split('\n').length;
    },
    resultLineCount() {
      if (!this.resultText) return 0;
      return this.resultText.split('\n').length;
    },
    inputReadingTime() {
      return this.formatReadingTime(this.inputWordCount);
    },
    resultReadingTime() {
      return this.formatReadingTime(this.resultWordCount);
    }
  },
  watch: {
    inputText(newVal) {
      if (!newVal) {
        this.caseMode = 'normal';
      }
      if (!this.isFormatting) {
        this.previousInputText = null;
      }
      this.saveToLocalStorage();
    },
    direction() {
      this.caseMode = 'normal';
      this.previousInputText = null;
      this.saveToLocalStorage();
    }
  },
  mounted() {
    const savedDirection = localStorage.getItem('uzbek-converter-direction');
    const savedInput = localStorage.getItem('uzbek-converter-input');
    
    if (savedDirection) {
      this.direction = savedDirection;
    }
    if (savedInput) {
      this.inputText = savedInput;
    }
    window.addEventListener('keydown', this.handleGlobalKeyDown);

    // Autofocus the textarea
    this.$nextTick(() => {
      if (this.$refs.inputArea) {
        this.$refs.inputArea.focus();
      }
    });
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this.handleGlobalKeyDown);
  },
  methods: {
    setDirection(dir) {
      this.direction = dir;
    },
    swap() {
      const currentResult = this.resultText;
      this.direction = this.direction === 'latin-to-cyrillic' ? 'cyrillic-to-latin' : 'latin-to-cyrillic';
      this.inputText = currentResult;
      this.isSwapRotated = !this.isSwapRotated;
    },
    clear() {
      this.inputText = '';
      this.previousInputText = null;
    },
    handleGlobalKeyDown(e) {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const hasMetaOrControl = isMac ? e.metaKey : e.ctrlKey;

      // Ctrl/Cmd + Enter -> Copy result
      if (hasMetaOrControl && e.key === 'Enter') {
        if (this.resultText) {
          e.preventDefault();
          this.copyText(this.resultText, 'Natija', 'result');
        }
      }

      // Escape -> Close sidebar
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (this.showSidebar) {
          this.showSidebar = false;
        }
      }
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.processFile(file);
      }
      event.target.value = '';
    },
    handleFileDrop(event) {
      this.isDragging = false;
      const file = event.dataTransfer.files[0];
      if (file) {
        this.processFile(file);
      }
    },
    processFile(file) {
      const extension = file.name.split('.').pop().toLowerCase();
      if (extension === 'txt') {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.inputText = e.target.result;
          this.showToast('TXT fayl matni yuklandi!');
        };
        reader.readAsText(file);
      } else if (extension === 'docx') {
        this.showToast('Word fayli qayta ishlanmoqda...');
        this.loadMammothAndParse(file);
      } else {
        this.showToast('Faqat .txt va .docx fayllar qabul qilinadi');
      }
    },
    loadMammothAndParse(file) {
      if (window.mammoth) {
        this.parseDocx(file);
      } else {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';
        script.onload = () => {
          this.parseDocx(file);
        };
        script.onerror = () => {
          this.showToast('Word modulini yuklashda xatolik yuz berdi');
        };
        document.head.appendChild(script);
      }
    },
    parseDocx(file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const arrayBuffer = e.target.result;
        window.mammoth.extractRawText({ arrayBuffer: arrayBuffer })
          .then((result) => {
            this.inputText = result.value;
            this.showToast('Word fayl matni yuklandi!');
          })
          .catch((err) => {
            console.error(err);
            this.showToast('Word faylini o‘qishda xatolik yuz berdi');
          });
      };
      reader.readAsArrayBuffer(file);
    },
    saveToLocalStorage() {
      try {
        localStorage.setItem('uzbek-converter-direction', this.direction);
        localStorage.setItem('uzbek-converter-input', this.inputText);
      } catch (e) {
        console.warn('LocalStorage-ga saqlashda xatolik:', e);
      }
    },
    showToast(message) {
      if (this.toast.timeout) {
        clearTimeout(this.toast.timeout);
      }
      this.toast.message = message;
      this.toast.show = true;
      this.toast.timeout = setTimeout(() => {
        this.toast.show = false;
      }, 2500);
    },
    copyText(text, label, type) {
      if (!text) {
        this.showToast('Nusxalash uchun matn yo‘q');
        return;
      }
      
      const proceedCopy = () => {
        this.showToast(`${label} nusxalandi!`);
        this.triggerCopyAnimation(type);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
          proceedCopy();
        }).catch(() => {
          this.copyTextFallback(text, label, type);
        });
      } else {
        this.copyTextFallback(text, label, type);
      }
    },
    copyTextFallback(text, label, type) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        const successful = document.execCommand('copy');
        if (successful) {
          this.showToast(`${label} nusxalandi!`);
          this.triggerCopyAnimation(type);
        } else {
          this.showToast('Nusxalashda xatolik yuz berdi');
        }
      } catch (err) {
        this.showToast('Nusxalashda xatolik yuz berdi');
      }
      document.body.removeChild(textarea);
    },
    triggerCopyAnimation(type) {
      if (type === 'input') {
        this.inputCopied = true;
        setTimeout(() => {
          this.inputCopied = false;
        }, 2000);
      } else if (type === 'result') {
        this.resultCopied = true;
        setTimeout(() => {
          this.resultCopied = false;
        }, 2000);
      }
    },
    downloadResult() {
      if (!this.resultText) {
        this.showToast('Yuklab olish uchun matn yo‘q');
        return;
      }
      try {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        
        const timestamp = `${yyyy}${mm}${dd}_${hh}${min}${ss}`;
        const suffix = this.direction === 'latin-to-cyrillic' ? 'cyrillic' : 'latin';
        const filename = `uz_convert_${suffix}_${timestamp}.txt`;

        const element = document.createElement('a');
        const file = new Blob([this.resultText], { type: 'text/plain;charset=utf-8' });
        element.href = URL.createObjectURL(file);
        element.download = filename;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        this.showToast('Fayl yuklab olindi!');
      } catch (err) {
        this.showToast('Yuklab olishda xatolik yuz berdi');
      }
    },
    formatReadingTime(words) {
      if (words === 0) return '0 soniya';
      
      // O'rtacha o'qish tezligi: daqiqasiga 180 ta so'z (soniyasiga 3 ta so'z)
      const totalSeconds = Math.max(1, Math.round(words / 3));
      
      if (totalSeconds < 60) {
        return `~${totalSeconds} soniya o‘qish`;
      }
      
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      
      return seconds === 0
        ? `~${minutes} daq. o‘qish`
        : `~${minutes} daq. ${seconds} son. o‘qish`;
    },
    toTitleCase(str) {
      if (!str) return '';
      return str.split(/(\s+)/).map(part => {
        if (/^\s+$/.test(part)) return part;
        if (part.length === 0) return part;
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      }).join('');
    },
    formatInputText() {
      if (!this.inputText) return;
      
      this.previousInputText = this.inputText;
      this.isFormatting = true;
      
      let formatted = this.inputText;
      
      // 1. Satrlar ichidagi 2 tadan ortiq bo'shliq yoki tablarni bitta bo'shliqqa keltirish
      formatted = formatted.replace(/[ \t]{2,}/g, ' ');
      
      // 2. Satrlar boshidagi va oxiridagi bo'shliqlarni tozalash (har bir qator uchun)
      formatted = formatted.split('\n').map(line => line.trim()).join('\n');
      
      // 3. Ketma-ket kelgan 3 tadan ortiq bo'sh qatorlarni bittaga keltirish (2 ta yangi qator belgisi)
      formatted = formatted.replace(/\n{3,}/g, '\n\n');
      
      // 4. Nuqta, so'roq va undov belgilaridan oldingi keraksiz bo'shliqlarni olib tashlash
      formatted = formatted.replace(/[ \t]+([.!?])/g, '$1');
      
      // 5. Nuqta, so'roq va undov belgilaridan hamda yangi qatorlardan keyingi birinchi harflarni katta qilish
      formatted = formatted.replace(/(^\s*|[.!?]\s+)([a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚ])/gm, (match, prefix, char) => {
        return prefix + char.toUpperCase();
      });
      
      // 6. Umumiy matn boshidagi va oxiridagi bo'shliqlarni tozalash
      this.inputText = formatted.trim();
      
      this.$nextTick(() => {
        this.isFormatting = false;
      });
      
      this.showToast('Matn formatlandi! Bekor qilish imkoniyati mavjud.');
    },
    undoFormat() {
      if (this.previousInputText !== null) {
        this.isFormatting = true;
        this.inputText = this.previousInputText;
        this.previousInputText = null;
        this.$nextTick(() => {
          this.isFormatting = false;
        });
        this.showToast('Formatlash bekor qilindi.');
      }
    }
  }
};
</script>

<style scoped>
/* Scoped Premium Design Tokens */
.text-slate-900 {
  color: #0f172a;
}
.text-slate-800 {
  color: #1e293b;
}
.text-indigo {
  color: #6366f1;
}
.fw-extrabold {
  font-weight: 800;
}

.converter-container {
  max-width: 1240px;
  margin: 0 auto;
}

/* Elegant Logo Wrapper */
.logo-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  box-shadow: 0 8px 20px -6px rgba(99, 102, 241, 0.5);
}
.logo-icon {
  font-size: 1.8rem;
  color: #ffffff;
}

/* Glassmorphic/Clean Direction Tab Bar */
.direction-tabs {
  background-color: #f8fafc;
  border: 1px solid rgba(226, 232, 240, 0.8) !important;
}

.tab-btn {
  font-size: 0.95rem;
  font-weight: 600;
  color: #64748b;
  background: transparent;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.tab-btn .tab-arrow {
  transition: transform 0.3s ease;
  color: #cbd5e1;
}

.tab-btn:hover {
  color: #334155;
}

.tab-btn:hover .tab-arrow {
  transform: translateX(4px);
  color: #94a3b8;
}

.tab-btn.active {
  background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25) !important;
}

.tab-btn.active .tab-arrow {
  color: rgba(255, 255, 255, 0.7);
}

/* Custom Cards & Glow Effects */
.custom-card {
  background-color: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.8) !important;
  border-radius: 18px;
  box-shadow: 0 4px 18px -2px rgba(15, 23, 42, 0.02), 0 2px 6px -1px rgba(15, 23, 42, 0.02);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.custom-card:focus-within {
  border-color: #6366f1 !important;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.12) !important;
}

.result-card {
  background-color: rgba(248, 250, 252, 0.65);
  border-left: 3px solid #6366f1 !important;
}

.card-title-text {
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.badge-result {
  background-color: rgba(99, 102, 241, 0.08);
  border: 1px solid rgba(99, 102, 241, 0.15);
  color: #6366f1;
  font-weight: 600;
  font-size: 0.75rem;
}

/* Case Switcher */
.case-switcher {
  background-color: #f1f5f9;
  border-color: #cbd5e1 !important;
  display: inline-flex;
}

.btn-case {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
  color: #64748b;
  border: none;
  background: transparent;
  transition: all 0.2s ease;
}

.btn-case:hover {
  color: #1e293b;
}

.btn-case.active {
  background-color: #ffffff !important;
  color: #4f46e5 !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

/* Custom Textareas */
.custom-textarea {
  resize: none;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #1e293b;
  height: 320px !important;
  padding: 8px 4px;
  transition: border-color 0.25s ease;
}

.custom-textarea::placeholder {
  color: #94a3b8;
  font-weight: 400;
}

/* Floating Middle Swap Button */
.swap-floating-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0;
  z-index: 100;
}

.btn-swap-floating {
  background: #ffffff;
  border-color: #e2e8f0 !important;
  color: #4f46e5;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: -23px;
  top: -23px;
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.08);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
}

.btn-swap-floating:hover {
  background: #4f46e5;
  border-color: #4f46e5 !important;
  color: #ffffff;
  transform: scale(1.1);
  box-shadow: 0 10px 20px -3px rgba(79, 70, 229, 0.35);
}

.btn-swap-floating span {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-swap-floating.rotated span {
  transform: rotate(180deg);
}

/* Inline action buttons */
.btn-clear-inline {
  background: transparent;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.2s ease;
}
.btn-clear-inline:hover {
  background-color: rgba(239, 68, 68, 0.08);
}

.char-counter {
  color: #64748b;
  font-size: 0.85rem;
}
.char-counter .count-number {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  color: #334155;
}

.btn-action-pill {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-weight: 600;
  font-size: 0.85rem;
  padding: 6px 16px;
  transition: all 0.2s ease;
}

.btn-action-pill:hover:not(:disabled) {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
  color: #0f172a;
}

.btn-action-pill:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-download {
  background-color: rgba(99, 102, 241, 0.06);
  border-color: rgba(99, 102, 241, 0.15);
  color: #4f46e5;
}

.btn-download:hover:not(:disabled) {
  background-color: #4f46e5;
  border-color: #4f46e5;
  color: #ffffff;
}

.btn-swap-mobile {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  color: #334155;
}


/* Premium custom notification toast */
.custom-toast {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(30, 41, 59, 0.99) 100%);
  backdrop-filter: blur(12px);
  color: #ffffff;
  z-index: 9999;
  box-shadow: 0 10px 40px -10px rgba(99, 102, 241, 0.3), 0 20px 25px -5px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(99, 102, 241, 0.25);
  font-size: 0.95rem;
  letter-spacing: -0.01em;
}

.toast-message {
  font-weight: 600;
}

.toast-pulse {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.toast-pulse::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: rgba(16, 185, 129, 0.2);
  animation: pulse-ring 1.8s infinite;
}

@keyframes pulse-ring {
  0% { transform: scale(0.65); opacity: 1; }
  100% { transform: scale(1.6); opacity: 0; }
}

/* Toast Transitions with custom spring physics */
.toast-fade-enter-active {
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease;
}
.toast-fade-leave-active {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
}

.toast-fade-enter {
  opacity: 0;
  transform: translate(-50%, 40px) scale(0.92);
}

.toast-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -16px) scale(0.96);
}

.btn-header-action {
  background-color: rgba(99, 102, 241, 0.05);
  border: 1px dashed rgba(99, 102, 241, 0.3) !important;
  color: #4f46e5;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-header-action:hover {
  background-color: rgba(99, 102, 241, 0.1);
  border-color: #6366f1 !important;
}

.btn-undo-action {
  background-color: rgba(245, 158, 11, 0.05);
  border: 1px dashed rgba(245, 158, 11, 0.3) !important;
  color: #d97706;
}

.btn-undo-action:hover {
  background-color: rgba(245, 158, 11, 0.1);
  border-color: #f59e0b !important;
}

/* Drag overlay and drag upload styles */
.drag-overlay {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  z-index: 10;
  border: 2px dashed #6366f1;
  margin: 1px;
}

.drag-icon-pulse {
  animation: bounce-slow 2s infinite ease-in-out;
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.keyboard-key {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  box-shadow: 0 1.5px 0 #cbd5e1;
  padding: 2.5px 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  color: #334155;
  line-height: 1;
}
.keyboard-plus {
  color: #94a3b8;
  font-weight: 600;
  font-size: 0.8rem;
}
.border-top-dashed {
  border-top: 1px dashed #e2e8f0 !important;
}
.shortcut-item {
  transition: opacity 0.2s ease;
}
.shortcut-item:hover {
  opacity: 0.85;
}

/* Responsive tweaks */
@media (max-width: 991.98px) {
  .custom-textarea {
    height: 250px !important;
  }
}
/* Icon Flip Animation */
.icon-flip-enter-active, .icon-flip-leave-active {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
}
.icon-flip-enter {
  opacity: 0;
  transform: rotate(90deg) scale(0.7);
}
.icon-flip-leave-to {
  opacity: 0;
  transform: rotate(-90deg) scale(0.7);
}

/* Copied Success Button Styling */
.btn-action-pill.copied-success {
  background-color: rgba(16, 185, 129, 0.08) !important;
  border-color: rgba(16, 185, 129, 0.3) !important;
  color: #10b981 !important;
}

/* Floating Help Button */
.btn-help-floating {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
  color: #ffffff;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
  box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.4), 0 8px 10px -6px rgba(79, 70, 229, 0.4);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
}

.btn-help-floating:hover {
  transform: translateY(-3px) scale(1.06);
  box-shadow: 0 14px 28px -5px rgba(79, 70, 229, 0.5), 0 10px 12px -6px rgba(79, 70, 229, 0.5);
}

.btn-help-floating span {
  font-size: 1.6rem;
}

/* Sidebar Backdrop */
.sidebar-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(15, 23, 42, 0.4);
  backdrop-filter: blur(6px);
  z-index: 1100;
}

/* Sidebar Drawer */
.sidebar-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 520px;
  max-width: 100vw;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  z-index: 1110;
  box-shadow: -10px 0 40px -10px rgba(15, 23, 42, 0.15);
}

.sidebar-header {
  padding: 24px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
}

.sidebar-body {
  padding: 24px;
  overflow-y: auto;
  flex-grow: 1;
}

.sidebar-section {
  padding-bottom: 20px;
  margin-bottom: 20px;
  border-bottom: 1px dashed rgba(226, 232, 240, 0.8);
}

.btn-close-sidebar {
  background: transparent;
  border: none;
  color: #64748b;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.btn-close-sidebar:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

.small-icon {
  font-size: 1.25rem;
}

.text-amber {
  color: #d97706;
}

/* Sidebar Transition Animations */
.sidebar-fade-enter-active, .sidebar-fade-leave-active {
  transition: opacity 0.3s ease;
}
.sidebar-fade-enter, .sidebar-fade-leave-to {
  opacity: 0;
}

.sidebar-slide-enter-active, .sidebar-slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.sidebar-slide-enter, .sidebar-slide-leave-to {
  transform: translateX(100%);
}
</style>
