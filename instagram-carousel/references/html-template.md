# Template HTML Complet — Instagram Carousel

Acesta este template-ul de bază pentru artifact-ul HTML generat de skill.
Adaptează conținutul, culorile și fonturile la cererea utilizatorului.

---

## Structura de bază

```html
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Instagram Carousel — [SUBIECT]</title>
  <link href="https://fonts.googleapis.com/css2?family=[FONT_ALES]:wght@300;400;600;700;900&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
  <style>
    /* ==================== CSS VARIABLES (PALETA EDITABILĂ) ==================== */
    :root {
      --bg-primary: #0A0A0A;
      --bg-secondary: #1A1A1A;
      --text-primary: #FFFFFF;
      --text-secondary: #A0A0A0;
      --accent: #FF4D4D;
      --card-bg: #141414;
      --font-main: '[FONT_ALES]', sans-serif;
      --slide-w: 1080px;
      --slide-h: 1350px;
      --scale: 0.37; /* preview scale */
      --title-fs: 76px;
      --subtitle-fs: 40px;
      --body-fs: 26px;
      --tag-fs: 20px;
      --card-title-fs: 18px;
      --card-text-fs: 14px;
    }

    /* ==================== RESET & BASE ==================== */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: var(--font-main);
      background: #111;
      color: #fff;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* ==================== LAYOUT PRINCIPAL ==================== */
    .app {
      display: grid;
      grid-template-columns: 280px 1fr 260px;
      grid-template-rows: 60px 1fr 60px;
      grid-template-areas:
        "header header header"
        "sidebar-left main sidebar-right"
        "footer footer footer";
      height: 100vh;
      gap: 0;
    }

    /* ==================== HEADER ==================== */
    .app-header {
      grid-area: header;
      background: #1a1a1a;
      border-bottom: 1px solid #333;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
    }
    .app-header h1 {
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 0.05em;
      color: #fff;
    }
    .header-actions {
      display: flex;
      gap: 8px;
    }
    .btn {
      padding: 7px 16px;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      transition: all 0.2s;
    }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { opacity: 0.85; transform: translateY(-1px); }
    .btn-ghost { background: transparent; color: #aaa; border: 1px solid #333; }
    .btn-ghost:hover { border-color: #666; color: #fff; }

    /* ==================== SIDEBAR STÂNGA — CULORI ==================== */
    .sidebar-left {
      grid-area: sidebar-left;
      background: #161616;
      border-right: 1px solid #2a2a2a;
      padding: 20px 16px;
      overflow-y: auto;
    }
    .sidebar-section-title {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #555;
      margin-bottom: 14px;
      margin-top: 20px;
    }
    .sidebar-section-title:first-child { margin-top: 0; }

    .color-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }
    .color-label {
      font-size: 12px;
      color: #aaa;
      flex: 1;
    }
    .color-swatch-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .color-hex {
      font-size: 11px;
      color: #666;
      font-family: monospace;
      width: 58px;
    }
    input[type="color"] {
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      padding: 2px;
      background: #2a2a2a;
    }

    /* Preset palettes */
    .palette-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 8px;
    }
    .palette-btn {
      padding: 8px;
      border-radius: 8px;
      border: 1px solid #2a2a2a;
      background: #1e1e1e;
      cursor: pointer;
      font-size: 11px;
      color: #aaa;
      text-align: center;
      transition: all 0.2s;
    }
    .palette-btn:hover { border-color: var(--accent); color: #fff; }
    .palette-preview {
      display: flex;
      gap: 2px;
      margin-bottom: 4px;
      justify-content: center;
    }
    .palette-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    /* ==================== MAIN — PREVIEW ==================== */
    .main-area {
      grid-area: main;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #0d0d0d;
      overflow: hidden;
      gap: 20px;
    }

    .slide-viewport {
      position: relative;
      width: calc(var(--slide-w) * var(--scale));
      height: calc(var(--slide-h) * var(--scale));
      overflow: hidden;
      border-radius: 4px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6);
    }

    .slides-track {
      display: flex;
      transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
      height: 100%;
    }

    /* ==================== SLIDE BASE ==================== */
    .slide {
      flex-shrink: 0;
      width: calc(var(--slide-w) * var(--scale));
      height: calc(var(--slide-h) * var(--scale));
      background: var(--bg-primary);
      position: relative;
      overflow: hidden;
      padding: calc(80px * var(--scale));
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* Slot-uri de conținut per slide */
    .slide-tag {
      font-size: calc(var(--tag-fs) * var(--scale));
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: calc(16px * var(--scale));
    }
    .slide-number {
      position: absolute;
      top: calc(28px * var(--scale));
      right: calc(32px * var(--scale));
      font-size: calc(11px * var(--scale));
      color: var(--text-secondary);
      font-weight: 600;
      letter-spacing: 0.08em;
    }
    .slide-title {
      font-size: calc(var(--title-fs) * var(--scale));
      font-weight: 900;
      line-height: 1.2;
      color: var(--text-primary);
      margin-bottom: calc(24px * var(--scale));
    }
    .slide-subtitle {
      font-size: calc(var(--subtitle-fs) * var(--scale));
      font-weight: 500;
      line-height: 1.4;
      color: var(--text-secondary);
      margin-bottom: calc(20px * var(--scale));
    }
    .slide-body {
      font-size: calc(var(--body-fs) * var(--scale));
      font-weight: 400;
      line-height: 1.65;
      color: var(--text-secondary);
    }
    .slide-accent-line {
      width: calc(60px * var(--scale));
      height: calc(4px * var(--scale));
      background: var(--accent);
      border-radius: 2px;
      margin-bottom: calc(28px * var(--scale));
    }
    .slide-handle {
      position: absolute;
      bottom: calc(36px * var(--scale));
      left: calc(80px * var(--scale));
      font-size: calc(13px * var(--scale));
      color: var(--text-secondary);
      font-weight: 600;
      letter-spacing: 0.06em;
    }
    .slide-big-bg-number {
      position: absolute;
      font-size: calc(280px * var(--scale));
      font-weight: 900;
      color: var(--text-primary);
      opacity: 0.04;
      right: calc(-20px * var(--scale));
      bottom: calc(-40px * var(--scale));
      line-height: 1;
      pointer-events: none;
      user-select: none;
    }
    .slide-card {
      background: var(--card-bg);
      border-radius: calc(12px * var(--scale));
      padding: calc(24px * var(--scale));
      margin-bottom: calc(16px * var(--scale));
    }
    .slide-card-title {
      font-size: calc(var(--card-title-fs) * var(--scale));
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: calc(8px * var(--scale));
    }
    .slide-card-text {
      font-size: calc(var(--card-text-fs) * var(--scale));
      color: var(--text-secondary);
      line-height: 1.5;
    }
    .slide-cta-btn {
      display: inline-block;
      padding: calc(14px * var(--scale)) calc(32px * var(--scale));
      background: var(--accent);
      color: #fff;
      border-radius: calc(40px * var(--scale));
      font-size: calc(18px * var(--scale));
      font-weight: 700;
      margin-top: calc(24px * var(--scale));
    }
    .slide-divider {
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
      margin: calc(20px * var(--scale)) 0;
    }

    /* ==================== NAVIGARE ==================== */
    .nav-controls {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .nav-btn {
      width: 40px; height: 40px;
      border-radius: 50%;
      border: 1px solid #333;
      background: #1a1a1a;
      color: #fff;
      cursor: pointer;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .nav-btn:hover { border-color: var(--accent); background: #2a2a2a; }
    .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .dots {
      display: flex;
      gap: 6px;
    }
    .dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: #444;
      cursor: pointer;
      transition: all 0.2s;
    }
    .dot.active {
      background: var(--accent);
      width: 18px;
      border-radius: 3px;
    }

    /* ==================== SIDEBAR DREAPTA — SETĂRI ==================== */
    .sidebar-right {
      grid-area: sidebar-right;
      background: #161616;
      border-left: 1px solid #2a2a2a;
      padding: 20px 16px;
      overflow-y: auto;
    }
    .slide-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .slide-thumb {
      padding: 8px 12px;
      border-radius: 6px;
      border: 1px solid #2a2a2a;
      background: #1a1a1a;
      cursor: pointer;
      font-size: 12px;
      color: #888;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .slide-thumb.active {
      border-color: var(--accent);
      color: #fff;
      background: #1e1a1a;
    }
    .slide-thumb-number {
      width: 20px; height: 20px;
      border-radius: 4px;
      background: #2a2a2a;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 700;
      flex-shrink: 0;
    }
    .slide-thumb.active .slide-thumb-number {
      background: var(--accent);
    }

    /* ==================== FOOTER ==================== */
    .app-footer {
      grid-area: footer;
      background: #1a1a1a;
      border-top: 1px solid #2a2a2a;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 12px;
      color: #555;
    }

    /* ==================== SCROLLBAR ==================== */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
  </style>
</head>
<body>
<div class="app">

  <!-- HEADER -->
  <header class="app-header">
    <h1>📱 Instagram Carousel — [TITLU SUBIECT]</h1>
    <div class="header-actions">
      <button class="btn btn-ghost" onclick="copyCSS()">Copiază CSS</button>
      <button class="btn btn-primary" onclick="downloadSlide()">↓ Descarcă slide</button>
    </div>
  </header>

  <!-- SIDEBAR STÂNGA: CULORI -->
  <aside class="sidebar-left">
    <div class="sidebar-section-title">Palete Predefinite</div>
    <div class="palette-grid">
      <button class="palette-btn" onclick="applyPalette('dark')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#0A0A0A"></div>
          <div class="palette-dot" style="background:#FF4D4D"></div>
          <div class="palette-dot" style="background:#FFFFFF"></div>
        </div>
        Dark Bold
      </button>
      <button class="palette-btn" onclick="applyPalette('pastel')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#FFF8F0"></div>
          <div class="palette-dot" style="background:#FF8C69"></div>
          <div class="palette-dot" style="background:#2D2D2D"></div>
        </div>
        Pastel Soft
      </button>
      <button class="palette-btn" onclick="applyPalette('ocean')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#0A1628"></div>
          <div class="palette-dot" style="background:#40E0D0"></div>
          <div class="palette-dot" style="background:#E8F4F8"></div>
        </div>
        Ocean
      </button>
      <button class="palette-btn" onclick="applyPalette('forest')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#F5F0E8"></div>
          <div class="palette-dot" style="background:#6B9E5E"></div>
          <div class="palette-dot" style="background:#1A2A1A"></div>
        </div>
        Forest
      </button>
      <button class="palette-btn" onclick="applyPalette('electric')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#FFFFFF"></div>
          <div class="palette-dot" style="background:#7B2FFF"></div>
          <div class="palette-dot" style="background:#000000"></div>
        </div>
        Electric
      </button>
      <button class="palette-btn" onclick="applyPalette('rose')">
        <div class="palette-preview">
          <div class="palette-dot" style="background:#1A0A0F"></div>
          <div class="palette-dot" style="background:#FF6B9D"></div>
          <div class="palette-dot" style="background:#FFE4EE"></div>
        </div>
        Rose Night
      </button>
    </div>

    <div class="sidebar-section-title">Culori Personalizate</div>

    <div class="color-row">
      <span class="color-label">Fundal principal</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-bg-primary">#0A0A0A</span>
        <input type="color" value="#0A0A0A" oninput="setColor('--bg-primary', this.value, 'hex-bg-primary')">
      </div>
    </div>
    <div class="color-row">
      <span class="color-label">Fundal secundar</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-bg-secondary">#1A1A1A</span>
        <input type="color" value="#1A1A1A" oninput="setColor('--bg-secondary', this.value, 'hex-bg-secondary')">
      </div>
    </div>
    <div class="color-row">
      <span class="color-label">Text titlu</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-text-primary">#FFFFFF</span>
        <input type="color" value="#FFFFFF" oninput="setColor('--text-primary', this.value, 'hex-text-primary')">
      </div>
    </div>
    <div class="color-row">
      <span class="color-label">Text body</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-text-secondary">#A0A0A0</span>
        <input type="color" value="#A0A0A0" oninput="setColor('--text-secondary', this.value, 'hex-text-secondary')">
      </div>
    </div>
    <div class="color-row">
      <span class="color-label">Accent / CTA</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-accent">#FF4D4D</span>
        <input type="color" value="#FF4D4D" oninput="setColor('--accent', this.value, 'hex-accent')">
      </div>
    </div>
    <div class="color-row">
      <span class="color-label">Fundal card</span>
      <div class="color-swatch-wrap">
        <span class="color-hex" id="hex-card-bg">#141414</span>
        <input type="color" value="#141414" oninput="setColor('--card-bg', this.value, 'hex-card-bg')">
      </div>
    </div>
  </aside>

  <!-- MAIN: PREVIEW -->
  <main class="main-area">
    <div class="slide-viewport" id="slideViewport">
      <div class="slides-track" id="slidesTrack">

        <!-- ====== SLIDE 1: HOOK ====== -->
        <div class="slide">
          <span class="slide-tag">[TAG / CATEGORIE]</span>
          <div class="slide-accent-line"></div>
          <h1 class="slide-title">[TITLU<br>HOOK<br>MARE]</h1>
          <p class="slide-subtitle">[Subtitlu care stârnește curiozitatea]</p>
          <div class="slide-handle">@[handle]</div>
          <div class="slide-big-bg-number">1</div>
        </div>

        <!-- ====== SLIDE 2 ====== -->
        <div class="slide">
          <span class="slide-number">02 / [N]</span>
          <span class="slide-tag">[TAG]</span>
          <div class="slide-accent-line"></div>
          <h2 class="slide-title">[Titlu<br>Slide 2]</h2>
          <p class="slide-body">[Conținut slide 2. Concis, un singur concept. Max 3–4 rânduri.]</p>
          <div class="slide-handle">@[handle]</div>
          <div class="slide-big-bg-number">2</div>
        </div>

        <!-- ====== SLIDE 3 ====== -->
        <div class="slide">
          <span class="slide-number">03 / [N]</span>
          <div class="slide-card">
            <div class="slide-card-title">🔹 [Punct cheie 1]</div>
            <div class="slide-card-text">[Explicație scurtă]</div>
          </div>
          <div class="slide-card">
            <div class="slide-card-title">🔹 [Punct cheie 2]</div>
            <div class="slide-card-text">[Explicație scurtă]</div>
          </div>
          <div class="slide-card">
            <div class="slide-card-title">🔹 [Punct cheie 3]</div>
            <div class="slide-card-text">[Explicație scurtă]</div>
          </div>
          <div class="slide-handle">@[handle]</div>
        </div>

        <!-- ====== SLIDE FINAL: CTA ====== -->
        <div class="slide" style="text-align:center; justify-content:center; align-items:center;">
          <span class="slide-tag" style="text-align:center;">[TAG FINAL]</span>
          <div class="slide-accent-line" style="margin: 0 auto calc(28px * var(--scale));"></div>
          <h2 class="slide-title" style="text-align:center;">[Titlu<br>CTA]</h2>
          <p class="slide-body" style="text-align:center;">[Text CTA scurt și motivant]</p>
          <div class="slide-cta-btn">[Buton CTA]</div>
          <div class="slide-handle" style="left:50%;transform:translateX(-50%);text-align:center;">@[handle]</div>
        </div>

      </div>
    </div>

    <!-- NAVIGARE -->
    <div class="nav-controls">
      <button class="nav-btn" id="prevBtn" onclick="navigate(-1)">←</button>
      <div class="dots" id="dotsContainer"></div>
      <button class="nav-btn" id="nextBtn" onclick="navigate(1)">→</button>
    </div>
  </main>

  <!-- SIDEBAR DREAPTA: SLIDE LIST -->
  <aside class="sidebar-right">
    <div class="sidebar-section-title">Slide-uri</div>
    <div class="slide-list" id="slideList"></div>
    
    <div class="sidebar-section-title" style="margin-top:24px;">Zoom Preview</div>
    <input type="range" min="0.25" max="0.55" step="0.01" value="0.37"
      oninput="updateScale(this.value)"
      style="width:100%;accent-color:var(--accent);">

    <div class="sidebar-section-title" style="margin-top:24px;">Mărime Fonturi</div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Titlu</span><span id="lb-title-fs">76px</span>
      </div>
      <input type="range" min="40" max="120" step="1" value="76"
        oninput="updateFontSize('--title-fs', this.value, 'lb-title-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Subtitlu</span><span id="lb-subtitle-fs">40px</span>
      </div>
      <input type="range" min="20" max="80" step="1" value="40"
        oninput="updateFontSize('--subtitle-fs', this.value, 'lb-subtitle-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Body</span><span id="lb-body-fs">26px</span>
      </div>
      <input type="range" min="14" max="60" step="1" value="26"
        oninput="updateFontSize('--body-fs', this.value, 'lb-body-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Tag</span><span id="lb-tag-fs">20px</span>
      </div>
      <input type="range" min="12" max="40" step="1" value="20"
        oninput="updateFontSize('--tag-fs', this.value, 'lb-tag-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Titlu Card</span><span id="lb-card-title-fs">18px</span>
      </div>
      <input type="range" min="12" max="60" step="1" value="18"
        oninput="updateFontSize('--card-title-fs', this.value, 'lb-card-title-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
    <div style="margin-bottom: 8px;">
      <div style="font-size:11px;color:#aaa;margin-bottom:4px;display:flex;justify-content:space-between">
        <span>Text Card</span><span id="lb-card-text-fs">14px</span>
      </div>
      <input type="range" min="10" max="40" step="1" value="14"
        oninput="updateFontSize('--card-text-fs', this.value, 'lb-card-text-fs')"
        style="width:100%;accent-color:var(--accent);">
    </div>
  </aside>

  <!-- FOOTER -->
  <footer class="app-footer">
    <span>Format 4:5 · 1080×1350px</span>
    <span>·</span>
    <span id="slideCounter">Slide 1 din 4</span>
    <span>·</span>
    <span>Taste ← → pentru navigare</span>
  </footer>

</div>

<script>
  // ==================== STARE ====================
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;

  // ==================== PALETES ====================
  const palettes = {
    dark:     { '--bg-primary':'#0A0A0A','--bg-secondary':'#1A1A1A','--text-primary':'#FFFFFF','--text-secondary':'#A0A0A0','--accent':'#FF4D4D','--card-bg':'#141414' },
    pastel:   { '--bg-primary':'#FFF8F0','--bg-secondary':'#FFE4CC','--text-primary':'#2D2D2D','--text-secondary':'#6B6B6B','--accent':'#FF8C69','--card-bg':'#FFFFFF' },
    ocean:    { '--bg-primary':'#0A1628','--bg-secondary':'#162440','--text-primary':'#E8F4F8','--text-secondary':'#8BB4C8','--accent':'#40E0D0','--card-bg':'#0F1F38' },
    forest:   { '--bg-primary':'#F5F0E8','--bg-secondary':'#E8DFD0','--text-primary':'#1A2A1A','--text-secondary':'#4A5A3A','--accent':'#6B9E5E','--card-bg':'#FFFFFF' },
    electric: { '--bg-primary':'#FFFFFF','--bg-secondary':'#F0F0F0','--text-primary':'#000000','--text-secondary':'#333333','--accent':'#7B2FFF','--card-bg':'#F8F8F8' },
    rose:     { '--bg-primary':'#1A0A0F','--bg-secondary':'#2A0F1A','--text-primary':'#FFE4EE','--text-secondary':'#CC8FA8','--accent':'#FF6B9D','--card-bg':'#220D15' },
  };

  function applyPalette(name) {
    const p = palettes[name];
    Object.entries(p).forEach(([k, v]) => {
      document.documentElement.style.setProperty(k, v);
    });
    // Sync color pickers
    const map = {
      '--bg-primary': ['hex-bg-primary'], '--bg-secondary': ['hex-bg-secondary'],
      '--text-primary': ['hex-text-primary'], '--text-secondary': ['hex-text-secondary'],
      '--accent': ['hex-accent'], '--card-bg': ['hex-card-bg']
    };
    document.querySelectorAll('input[type="color"]').forEach((inp, i) => {
      const keys = Object.keys(map);
      if (keys[i]) {
        inp.value = p[keys[i]];
        document.getElementById(map[keys[i]][0]).textContent = p[keys[i]].toUpperCase();
      }
    });
  }

  function setColor(variable, value, hexId) {
    document.documentElement.style.setProperty(variable, value);
    document.getElementById(hexId).textContent = value.toUpperCase();
  }

  // ==================== NAVIGARE ====================
  function goToSlide(n) {
    currentSlide = Math.max(0, Math.min(n, totalSlides - 1));
    document.getElementById('slidesTrack').style.transform =
      `translateX(-${currentSlide * 100}%)`;
    document.getElementById('slideCounter').textContent =
      `Slide ${currentSlide + 1} din ${totalSlides}`;
    document.getElementById('prevBtn').disabled = currentSlide === 0;
    document.getElementById('nextBtn').disabled = currentSlide === totalSlides - 1;
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    document.querySelectorAll('.slide-thumb').forEach((t, i) => t.classList.toggle('active', i === currentSlide));
  }

  function navigate(dir) { goToSlide(currentSlide + dir); }

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });

  // ==================== DOTS & THUMBS ====================
  const slideNames = ['01 · Hook', '02 · Conținut', '03 · Lista', '04 · CTA'];
  const dotsContainer = document.getElementById('dotsContainer');
  const slideList = document.getElementById('slideList');

  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);

    const thumb = document.createElement('div');
    thumb.className = 'slide-thumb' + (i === 0 ? ' active' : '');
    thumb.innerHTML = `<div class="slide-thumb-number">${String(i+1).padStart(2,'0')}</div>${slideNames[i] || 'Slide ' + (i+1)}`;
    thumb.onclick = () => goToSlide(i);
    slideList.appendChild(thumb);
  }

  // ==================== FONT SIZE ====================
  function updateFontSize(variable, val, labelId) {
    document.documentElement.style.setProperty(variable, val + 'px');
    document.getElementById(labelId).textContent = val + 'px';
  }

  // ==================== ZOOM ====================
  function updateScale(val) {
    document.documentElement.style.setProperty('--scale', val);
    document.querySelector('.slide-viewport').style.width = `calc(1080px * ${val})`;
    document.querySelector('.slide-viewport').style.height = `calc(1350px * ${val})`;
    document.querySelectorAll('.slide').forEach(s => {
      s.style.width = `calc(1080px * ${val})`;
      s.style.height = `calc(1350px * ${val})`;
    });
  }

  // ==================== COPY CSS ====================
  function copyCSS() {
    const vars = ['--bg-primary','--bg-secondary','--text-primary','--text-secondary','--accent','--card-bg'];
    const css = ':root {\n' + vars.map(v =>
      `  ${v}: ${getComputedStyle(document.documentElement).getPropertyValue(v).trim()};`
    ).join('\n') + '\n}';
    navigator.clipboard.writeText(css).then(() => alert('CSS copiat! ✅'));
  }

  // ==================== DOWNLOAD ====================
  async function downloadSlide() {
    const slide = slides[currentSlide];
    const canvas = await html2canvas(slide, { scale: 2, useCORS: true });
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `carousel-slide-${currentSlide + 1}.png`;
    a.click();
  }

  // Init
  goToSlide(0);
</script>
</body>
</html>
```

---

## Note de personalizare

1. **Înlocuiește** `[FONT_ALES]` cu fontul ales din Google Fonts
2. **Înlocuiește** `[SUBIECT]`, `[TITLU]`, `[N]`, `[handle]`, `[TAG]` cu conținut real
3. **Adaugă slide-uri** duplicând blocurile `<div class="slide">...</div>`
4. **Actualizează** `slideNames` array din JS cu titlurile reale
5. **Schimbă** paleta default în `:root {}` dacă vrei alt look implicit
