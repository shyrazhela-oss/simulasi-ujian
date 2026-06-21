const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Data statistik
let stats = {
  visitors: 0,
  likes: 0,
  messages: []
};

// Route utama
app.get('/', (req, res) => {
  stats.visitors++;
  
  res.send(`
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🌸 Cylaa's Dream World</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :root {
      --bg1: #fce4ec;
      --bg2: #f3e5f5;
      --bg3: #e8eaf6;
      --bg4: #e0f7fa;
      --card-bg: rgba(255, 255, 255, 0.85);
      --text-primary: #4a3a5a;
      --text-secondary: #9c88a8;
      --shadow-color: rgba(255, 182, 193, 0.3);
      --border-color: rgba(255, 255, 255, 0.3);
      --input-bg: rgba(255, 255, 255, 0.7);
      --msg-bg: rgba(255, 255, 255, 0.6);
      --music-bg: rgba(255, 255, 255, 0.5);
    }

    [data-theme="dark"] {
      --bg1: #1a1a2e;
      --bg2: #16213e;
      --bg3: #0f3460;
      --bg4: #1a1a2e;
      --card-bg: rgba(30, 30, 60, 0.9);
      --text-primary: #e8d5f5;
      --text-secondary: #a890b8;
      --shadow-color: rgba(100, 50, 150, 0.3);
      --border-color: rgba(255, 255, 255, 0.1);
      --input-bg: rgba(255, 255, 255, 0.1);
      --msg-bg: rgba(255, 255, 255, 0.08);
      --music-bg: rgba(255, 255, 255, 0.05);
    }

    body {
      font-family: 'Segoe UI', 'Quicksand', system-ui, sans-serif;
      min-height: 100vh;
      background: linear-gradient(135deg, var(--bg1), var(--bg2), var(--bg3), var(--bg4));
      background-size: 400% 400%;
      animation: gradientShift 15s ease infinite;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      transition: background 0.5s ease;
    }

    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    /* Floating elements */
    .clock {
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--card-bg);
      backdrop-filter: blur(10px);
      padding: 10px 18px;
      border-radius: 50px;
      font-size: 14px;
      font-weight: 600;
      color: var(--text-primary);
      box-shadow: 0 4px 20px var(--shadow-color);
      border: 1px solid var(--border-color);
      z-index: 100;
      transition: all 0.3s ease;
    }

    .container {
      max-width: 700px;
      width: 100%;
    }

    .card {
      background: var(--card-bg);
      backdrop-filter: blur(20px);
      border-radius: 32px;
      padding: 40px 35px;
      box-shadow: 0 20px 60px var(--shadow-color), 0 0 0 1px var(--border-color) inset;
      transition: all 0.4s ease;
      border: 1px solid var(--border-color);
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 30px 80px var(--shadow-color);
    }

    /* Header */
    .header {
      text-align: center;
      margin-bottom: 20px;
    }

    .emoji-big {
      font-size: 60px;
      display: block;
      margin-bottom: 5px;
      animation: float 3s ease-in-out infinite;
      cursor: pointer;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(-3deg); }
      50% { transform: translateY(-15px) rotate(3deg); }
    }

    h1 {
      font-size: 32px;
      font-weight: 800;
      background: linear-gradient(135deg, #f06292, #ce93d8, #90caf9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px;
      transition: all 0.3s ease;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, #a8e6cf, #dcedc1);
      padding: 8px 18px;
      border-radius: 50px;
      font-size: 13px;
      font-weight: 600;
      color: #2d5a4b;
      margin: 10px 0 5px;
      box-shadow: 0 4px 15px rgba(168, 230, 207, 0.4);
    }

    .status-dot {
      width: 10px;
      height: 10px;
      background: #4caf84;
      border-radius: 50%;
      display: inline-block;
      animation: pulse 1.5s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.8); }
    }

    /* Music Player */
    .music-player {
      background: var(--music-bg);
      border-radius: 20px;
      padding: 15px 20px;
      margin: 15px 0 20px;
      border: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }

    .music-info {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
    }

    .music-icon {
      font-size: 28px;
      animation: spin 4s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .music-details {
      flex: 1;
    }

    .music-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .music-artist {
      font-size: 12px;
      color: var(--text-secondary);
    }

    .music-controls {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .music-btn {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      padding: 8px 16px;
      border-radius: 30px;
      font-size: 18px;
      cursor: pointer;
      transition: all 0.3s ease;
      color: var(--text-primary);
      box-shadow: 0 2px 10px var(--shadow-color);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .music-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 20px var(--shadow-color);
    }

    .music-btn:active {
      transform: scale(0.95);
    }

    .music-btn.active {
      background: linear-gradient(135deg, #ffcdd2, #f8bbd0);
    }

    .volume-slider {
      width: 80px;
      height: 4px;
      -webkit-appearance: none;
      background: var(--border-color);
      border-radius: 4px;
      outline: none;
    }

    .volume-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: linear-gradient(135deg, #f06292, #ce93d8);
      cursor: pointer;
    }

    /* Toolbar */
    .toolbar {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin: 10px 0 15px;
      flex-wrap: wrap;
    }

    .toolbar-btn {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      padding: 7px 14px;
      border-radius: 30px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-shadow: 0 2px 10px var(--shadow-color);
    }

    .toolbar-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 20px var(--shadow-color);
    }

    .toolbar-btn:active {
      transform: scale(0.95);
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin: 15px 0 20px;
    }

    .stat-item {
      background: var(--msg-bg);
      border-radius: 16px;
      padding: 14px 10px;
      text-align: center;
      transition: all 0.3s ease;
      border: 1px solid var(--border-color);
      cursor: default;
    }

    .stat-item:hover {
      background: var(--card-bg);
      transform: scale(1.05);
      box-shadow: 0 4px 20px var(--shadow-color);
    }

    .stat-number {
      font-size: 28px;
      font-weight: 700;
      background: linear-gradient(135deg, #f06292, #ba68c8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.2;
    }

    .stat-label {
      font-size: 11px;
      color: var(--text-secondary);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 3px;
    }

    /* Like Button */
    .like-section {
      text-align: center;
      margin: 12px 0 18px;
    }

    .like-btn {
      background: linear-gradient(135deg, #ffcdd2, #f8bbd0);
      border: none;
      padding: 12px 40px;
      border-radius: 50px;
      font-size: 17px;
      font-weight: 700;
      color: #7a4a5a;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 6px 25px rgba(255, 205, 210, 0.5);
      display: inline-flex;
      align-items: center;
      gap: 10px;
      position: relative;
      overflow: hidden;
    }

    .like-btn:hover {
      transform: scale(1.06);
      box-shadow: 0 8px 35px rgba(255, 205, 210, 0.7);
    }

    .like-btn:active {
      transform: scale(0.92);
    }

    .like-count {
      background: rgba(255, 255, 255, 0.5);
      padding: 2px 14px;
      border-radius: 30px;
      font-size: 15px;
    }

    /* Message Area */
    .message-area {
      margin-top: 18px;
      background: var(--msg-bg);
      border-radius: 20px;
      padding: 18px;
      border: 1px solid var(--border-color);
      transition: all 0.3s ease;
    }

    .message-area h3 {
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 10px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .input-group {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .input-group input {
      flex: 1;
      min-width: 120px;
      padding: 10px 16px;
      border: 2px solid rgba(206, 147, 216, 0.3);
      border-radius: 16px;
      font-size: 13px;
      background: var(--input-bg);
      color: var(--text-primary);
      transition: all 0.3s ease;
      outline: none;
      font-family: inherit;
    }

    .input-group input:focus {
      border-color: #ce93d8;
      background: var(--card-bg);
      box-shadow: 0 0 0 4px rgba(206, 147, 216, 0.15);
    }

    .sticker-select {
      padding: 9px 12px;
      border: 2px solid rgba(206, 147, 216, 0.3);
      border-radius: 16px;
      font-size: 18px;
      background: var(--input-bg);
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.3s ease;
      outline: none;
    }

    .sticker-select:focus {
      border-color: #ce93d8;
      box-shadow: 0 0 0 4px rgba(206, 147, 216, 0.15);
    }

    .input-group button {
      padding: 10px 24px;
      background: linear-gradient(135deg, #b39ddb, #90caf9);
      border: none;
      border-radius: 16px;
      color: white;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .input-group button:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 25px rgba(144, 202, 249, 0.4);
    }

    .input-group button:active {
      transform: scale(0.95);
    }

    /* Message List */
    .message-list {
      margin-top: 12px;
      max-height: 130px;
      overflow-y: auto;
    }

    .message-item {
      background: var(--msg-bg);
      padding: 8px 14px;
      border-radius: 12px;
      margin-bottom: 6px;
      font-size: 13px;
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 10px;
      border: 1px solid var(--border-color);
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .message-item .msg-emoji { font-size: 20px; }
    .message-item .msg-text { flex: 1; word-break: break-word; }
    .message-item .msg-time {
      font-size: 10px;
      color: var(--text-secondary);
      opacity: 0.7;
    }

    .empty-message {
      text-align: center;
      color: var(--text-secondary);
      font-size: 12px;
      padding: 15px 0;
      font-style: italic;
      opacity: 0.7;
    }

    /* Footer */
    .footer {
      text-align: center;
      margin-top: 18px;
      padding-top: 15px;
      border-top: 1px solid var(--border-color);
      font-size: 12px;
      color: var(--text-secondary);
    }

    .footer span {
      display: inline-block;
      animation: wave 2s ease-in-out infinite;
    }

    @keyframes wave {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(12deg); }
      75% { transform: rotate(-12deg); }
    }

    /* Scrollbar */
    .message-list::-webkit-scrollbar {
      width: 4px;
    }
    .message-list::-webkit-scrollbar-track {
      background: transparent;
    }
    .message-list::-webkit-scrollbar-thumb {
      background: #d4c4dc;
      border-radius: 10px;
    }

    /* Responsive */
    @media (max-width: 520px) {
      .card {
        padding: 20px 15px;
      }
      .stats-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
      }
      .stat-number { font-size: 20px; }
      h1 { font-size: 22px; }
      .input-group { flex-direction: column; }
      .input-group button { width: 100%; }
      .sticker-select { width: 100%; }
      .clock { font-size: 11px; padding: 6px 12px; top: 10px; right: 10px; }
      .toolbar-btn { font-size: 10px; padding: 5px 10px; }
      .music-player { flex-direction: column; align-items: stretch; }
      .music-controls { justify-content: center; }
      .volume-slider { width: 100%; }
    }
  </style>
</head>
<body>
  <!-- Clock -->
  <div class="clock" id="clock">🕐 00:00:00</div>

  <div class="container">
    <div class="card">
      <!-- Header -->
      <div class="header">
        <span class="emoji-big" id="mainEmoji" onclick="changeEmoji()">🌸</span>
        <h1 id="mainTitle">Cylaa's Dream World</h1>
        <div class="status-badge">
          <span class="status-dot"></span>
          🚀 Running in Docker
        </div>
      </div>

      <!-- ===== MUSIC PLAYER ===== -->
      <div class="music-player">
        <div class="music-info">
          <span class="music-icon" id="musicIcon">🎵</span>
          <div class="music-details">
            <div class="music-title" id="musicTitle">Ambient Dream</div>
            <div class="music-artist" id="musicArtist">Cylaa's Lofi</div>
          </div>
        </div>
        <div class="music-controls">
          <button class="music-btn" id="playBtn" onclick="toggleMusic()">▶️</button>
          <button class="music-btn" onclick="nextTrack()">⏭️</button>
          <input type="range" class="volume-slider" id="volumeSlider" min="0" max="100" value="50" oninput="updateVolume(this.value)">
        </div>
      </div>

      <!-- Toolbar -->
      <div class="toolbar">
        <button class="toolbar-btn" onclick="toggleTheme()">🌙 Theme</button>
        <button class="toolbar-btn" onclick="randomColor()">🎨 Random</button>
        <button class="toolbar-btn" onclick="changeEmoji()">😊 Emoji</button>
        <button class="toolbar-btn" onclick="resetAll()">🔄 Reset</button>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-number" id="visitorCount">${stats.visitors}</div>
          <div class="stat-label">👀 Pengunjung</div>
        </div>
        <div class="stat-item">
          <div class="stat-number" id="likeCount">${stats.likes}</div>
          <div class="stat-label">❤️ Like</div>
        </div>
        <div class="stat-item">
          <div class="stat-number" id="messageCount">${stats.messages.length}</div>
          <div class="stat-label">💬 Pesan</div>
        </div>
      </div>

      <!-- Like Button -->
      <div class="like-section">
        <button class="like-btn" onclick="handleLike()">
          ❤️ <span>Like</span>
          <span class="like-count" id="likeDisplay">${stats.likes}</span>
        </button>
      </div>

      <!-- Message Area -->
      <div class="message-area">
        <h3>💌 Tinggalkan Pesan</h3>
        <div class="input-group">
          <input type="text" id="messageInput" placeholder="Tulis pesan..." maxlength="60" />
          <select class="sticker-select" id="stickerSelect">
            <option value="💕">💕</option>
            <option value="🌸">🌸</option>
            <option value="🌷">🌷</option>
            <option value="✨">✨</option>
            <option value="💖">💖</option>
            <option value="🦋">🦋</option>
            <option value="🌺">🌺</option>
            <option value="⭐">⭐</option>
            <option value="🌈">🌈</option>
            <option value="🎀">🎀</option>
          </select>
          <button onclick="sendMessage()">Kirim 🎀</button>
        </div>
        <div class="message-list" id="messageList">
          ${stats.messages.length === 0 ? '<div class="empty-message">✨ Belum ada pesan, jadilah yang pertama!</div>' : ''}
          ${stats.messages.map(msg => `
            <div class="message-item">
              <span class="msg-emoji">${msg.emoji || '💕'}</span>
              <span class="msg-text">${msg.text}</span>
              <span class="msg-time">${msg.time}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <span>💖</span> Dibuat dengan cinta untuk UAS Docker <span>💖</span>
        <br>
        <span style="font-size:11px;opacity:0.6;">Cylaa — 2026</span>
      </div>
    </div>
  </div>

  <script>
    // ==========================================
    // 🎵 MUSIC PLAYER - REAL AMBIENT MUSIC
    // ==========================================
    let audioCtx = null;
    let isPlaying = false;
    let currentTrack = 0;
    let volume = 0.5;
    let oscillators = [];
    let gainNodes = [];
    let animationId = null;

    const tracks = [
      { name: 'Soft Piano', emoji: '🎹' },
      { name: 'Dreamy Pad', emoji: '🌊' },
      { name: 'Warm Bells', emoji: '🔔' },
      { name: 'Ambient Lofi', emoji: '🌙' },
      { name: 'Crystal Chime', emoji: '✨' }
    ];

    function initAudio() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }

    function createAmbientSound(freqs, type = 'sine', duration = 2) {
      if (!audioCtx) return;
      
      freqs.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = type;
        osc.frequency.value = freq;
        
        // Panning untuk efek stereo
        const pan = audioCtx.createStereoPanner();
        pan.pan.value = (i / freqs.length - 0.5) * 2;
        
        // ADSR Envelope
        const now = audioCtx.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08 * volume, now + 0.5);
        gain.gain.linearRampToValueAtTime(0.06 * volume, now + duration - 0.5);
        gain.gain.linearRampToValueAtTime(0, now + duration);
        
        osc.connect(gain);
        gain.connect(pan);
        pan.connect(audioCtx.destination);
        
        osc.start(now);
        osc.stop(now + duration);
        
        oscillators.push(osc);
        gainNodes.push(gain);
      });
    }

    function playAmbientMusic() {
      if (!audioCtx) return;
      
      const patterns = [
        { freqs: [523, 659, 784], type: 'sine', duration: 3 },
        { freqs: [392, 523, 659], type: 'sine', duration: 3 },
        { freqs: [440, 554, 659], type: 'sine', duration: 3 },
        { freqs: [349, 440, 523], type: 'sine', duration: 3 },
        { freqs: [587, 740, 880], type: 'sine', duration: 2.5 },
        { freqs: [494, 622, 740], type: 'sine', duration: 2.5 },
        { freqs: [370, 494, 587], type: 'sine', duration: 3 },
        { freqs: [659, 784, 988], type: 'sine', duration: 2 }
      ];

      let patternIndex = 0;

      function playNextPattern() {
        if (!isPlaying) return;
        
        const pattern = patterns[patternIndex % patterns.length];
        // Tambah efek chorus (detune)
        const freqsWithDetune = pattern.freqs.map(f => f + (Math.random() - 0.5) * 2);
        createAmbientSound(freqsWithDetune, pattern.type, pattern.duration);
        
        patternIndex++;
        
        // Schedule next pattern
        const delay = pattern.duration + 0.3 + Math.random() * 0.5;
        setTimeout(playNextPattern, delay * 1000);
      }

      // Mulai dengan delay 0.5 detik
      setTimeout(playNextPattern, 500);
    }

    function toggleMusic() {
      initAudio();
      
      if (isPlaying) {
        // Stop
        isPlaying = false;
        oscillators.forEach(osc => {
          try { osc.stop(); } catch(e) {}
        });
        oscillators = [];
        gainNodes = [];
        document.getElementById('playBtn').textContent = '▶️';
        document.getElementById('musicIcon').textContent = '🎵';
        document.getElementById('playBtn').classList.remove('active');
      } else {
        // Start
        isPlaying = true;
        document.getElementById('playBtn').textContent = '⏸️';
        document.getElementById('musicIcon').textContent = '🎶';
        document.getElementById('playBtn').classList.add('active');
        playAmbientMusic();
      }
    }

    function nextTrack() {
      currentTrack = (currentTrack + 1) % tracks.length;
      const track = tracks[currentTrack];
      document.getElementById('musicTitle').textContent = track.name;
      document.getElementById('musicArtist').textContent = 'Cylaa\'s Lofi';
      document.getElementById('musicIcon').textContent = track.emoji;
      
      // Restart music
      if (isPlaying) {
        // Stop current
        oscillators.forEach(osc => {
          try { osc.stop(); } catch(e) {}
        });
        oscillators = [];
        gainNodes = [];
        // Play new
        setTimeout(playAmbientMusic, 300);
      }
    }

    function updateVolume(val) {
      volume = val / 100;
      // Update all gain nodes
      gainNodes.forEach(gain => {
        try {
          const now = audioCtx.currentTime;
          gain.gain.setValueAtTime(0.08 * volume, now);
        } catch(e) {}
      });
    }

    // ==========================================
    // 🎨 FUNGSI LAINNYA
    // ==========================================

    // Confetti
    function launchConfetti() {
      const colors = ['#ff6b9d', '#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a78bfa'];
      for (let i = 0; i < 25; i++) {
        const el = document.createElement('div');
        el.style.cssText = \`
          position: fixed;
          width: 7px;
          height: 7px;
          background: \${colors[Math.floor(Math.random() * colors.length)]};
          left: \${Math.random() * 100}vw;
          top: -10px;
          border-radius: \${Math.random() > 0.5 ? '50%' : '2px'};
          pointer-events: none;
          z-index: 999;
          animation: confettiFall \${2 + Math.random() * 2}s linear forwards;
          animation-delay: \${Math.random() * 0.5}s;
          opacity: \${0.7 + Math.random() * 0.3};
          transform: rotate(\${Math.random() * 360}deg);
        \`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 4000);
      }
    }

    // Inject confetti style
    if (!document.getElementById('confettiStyle')) {
      const style = document.createElement('style');
      style.id = 'confettiStyle';
      style.textContent = \`
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg) scale(0.5); opacity: 0; }
        }
      \`;
      document.head.appendChild(style);
    }

    // Sound effect (short beep)
    function playBeep(freq, duration) {
      try {
        initAudio();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      } catch(e) {}
    }

    function playLikeSound() {
      playBeep(523, 0.1);
      setTimeout(() => playBeep(659, 0.1), 100);
      setTimeout(() => playBeep(784, 0.15), 200);
    }

    function playMessageSound() {
      playBeep(440, 0.08);
      setTimeout(() => playBeep(554, 0.08), 80);
      setTimeout(() => playBeep(659, 0.12), 160);
    }

    // Like
    function handleLike() {
      fetch('/api/like', { method: 'POST' })
        .then(res => res.json())
        .then(data => {
          document.getElementById('likeCount').textContent = data.likes;
          document.getElementById('likeDisplay').textContent = data.likes;
          const btn = document.querySelector('.like-btn');
          btn.style.transform = 'scale(1.2)';
          setTimeout(() => btn.style.transform = '', 300);
          playLikeSound();
          launchConfetti();
          localStorage.setItem('cylaa_likes', data.likes);
        });
    }

    // Send message
    function sendMessage() {
      const input = document.getElementById('messageInput');
      const sticker = document.getElementById('stickerSelect').value;
      const text = input.value.trim();
      if (!text) {
        input.style.borderColor = '#f06292';
        input.style.boxShadow = '0 0 0 4px rgba(240, 98, 146, 0.2)';
        setTimeout(() => {
          input.style.borderColor = '';
          input.style.boxShadow = '';
        }, 1000);
        return;
      }

      fetch('/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, emoji: sticker })
      })
      .then(res => res.json())
      .then(data => {
        input.value = '';
        const list = document.getElementById('messageList');
        const msgHTML = \`
          <div class="message-item">
            <span class="msg-emoji">\${data.emoji || '💕'}</span>
            <span class="msg-text">\${data.text}</span>
            <span class="msg-time">\${data.time}</span>
          </div>
        \`;
        const empty = list.querySelector('.empty-message');
        if (empty) empty.remove();
        list.insertAdjacentHTML('afterbegin', msgHTML);
        document.getElementById('messageCount').textContent = data.count;
        list.scrollTop = 0;
        playMessageSound();
        try {
          const saved = JSON.parse(localStorage.getItem('cylaa_messages') || '[]');
          saved.unshift({ text: data.text, emoji: data.emoji, time: data.time });
          if (saved.length > 50) saved.pop();
          localStorage.setItem('cylaa_messages', JSON.stringify(saved));
        } catch(e) {}
      });
    }

    // Theme toggle
    function toggleTheme() {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme');
      if (current === 'dark') {
        html.removeAttribute('data-theme');
        document.querySelector('.toolbar-btn:first-child').textContent = '🌙 Theme';
      } else {
        html.setAttribute('data-theme', 'dark');
        document.querySelector('.toolbar-btn:first-child').textContent = '☀️ Theme';
      }
      localStorage.setItem('cylaa_theme', html.getAttribute('data-theme') || 'light');
    }

    // Random color
    function randomColor() {
      const colors = [
        ['#fce4ec', '#f3e5f5', '#e8eaf6', '#e0f7fa'],
        ['#fff3e0', '#fce4ec', '#f3e5f5', '#e8f5e9'],
        ['#e8f5e9', '#e0f2f1', '#e0f7fa', '#f3e5f5'],
        ['#fce4ec', '#fff