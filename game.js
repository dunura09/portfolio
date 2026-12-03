/* ═══════════════════════════════════════════
   DUNURA HESARA — FOCUS & SNAP PHOTOGRAPHY GAME
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('vfStage');
  if (!stage) return;

  const scoreEl = document.getElementById('gameScore');
  const timeEl = document.getElementById('gameTime');
  const streakEl = document.getElementById('gameStreak');
  const bestEl = document.getElementById('gameBest');
  const soundBtn = document.getElementById('gameSoundBtn');
  const flashEl = document.getElementById('vfFlash');
  const startOverlay = document.getElementById('vfStartOverlay');
  const endOverlay = document.getElementById('vfEndOverlay');
  const startBtn = document.getElementById('startGameBtn');
  const playAgainBtn = document.getElementById('playAgainBtn');
  const endRankEl = document.getElementById('endRank');
  const endScoreEl = document.getElementById('endScore');
  const endStatsEl = document.getElementById('endStats');
  const contactSheetEl = document.getElementById('contactSheet');

  const SUBJECTS = [
    { name: 'Bengal Tiger', img: 'images/web/DSC_0817.JPG', rare: true },
    { name: 'King Vulture', img: 'images/web/DSC_0763.JPG', rare: true },
    { name: 'Sambar Deer', img: 'images/web/DSC_0390.JPG', rare: false },
    { name: 'Peacock', img: 'images/web/DSC_0378.JPG', rare: false },
    { name: 'Flamingo', img: 'images/web/DSC_0695.JPG', rare: false },
    { name: 'The Lioness', img: 'images/web/DSC_0789.JPG', rare: false },
    { name: 'Green Bird', img: 'images/web/green_bee_eater.jpg', rare: false },
    { name: 'Spotted Deer', img: 'images/web/spotted_stag.jpg', rare: false },
    { name: 'Macaw Trio', img: 'images/web/macaws.jpg', rare: false },
  ];

  const BEST_KEY = 'dh_focus_snap_best';
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  bestEl.textContent = bestScore;

  let soundEnabled = true;
  let audioCtx = null;

  function playShutterClick(sharp = true) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = sharp ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(sharp ? 880 : 260, now);
      osc.frequency.exponentialRampToValueAtTime(sharp ? 180 : 110, now + 0.06);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    } catch (_) {}
  }

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? 'Sound: ON' : 'Sound: OFF';
  });

  let score = 0;
  let timeLeft = 30;
  let streak = 0;
  let maxStreak = 0;
  let shotsTaken = 0;
  let shotsHit = 0;
  let capturedImgs = [];
  let running = false;
  let timerId = null;
  let spawnId = null;

  function triggerFlash() {
    flashEl.classList.remove('flash');
    void flashEl.offsetWidth;
    flashEl.classList.add('flash');
  }

  function showPopup(x, y, text, isMiss = false) {
    const pop = document.createElement('span');
    pop.className = 'vf-popup' + (isMiss ? ' miss' : '');
    pop.textContent = text;
    pop.style.left = x + '%';
    pop.style.top = y + '%';
    stage.appendChild(pop);
    setTimeout(() => pop.remove(), 800);
  }

  function updateHUD() {
    scoreEl.textContent = score;
    timeEl.textContent = timeLeft + 's';
    streakEl.textContent = streak + 'x';
  }

  function spawnTarget() {
    if (!running) return;

    const subject = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
    const x = 14 + Math.random() * 72;
    const y = 18 + Math.random() * 64;

    const target = document.createElement('div');
    target.className = 'vf-target' + (subject.rare ? ' rare' : '');
    target.style.left = x + '%';
    target.style.top = y + '%';

    const img = document.createElement('img');
    img.className = 'vf-target__img';
    img.src = subject.img;
    img.alt = subject.name;
    img.draggable = false;

    const ring = document.createElement('div');
    ring.className = 'vf-target__ring';

    const label = document.createElement('span');
    label.className = 'vf-target__label';
    label.textContent = subject.rare ? `★ ${subject.name}` : subject.name;

    target.appendChild(img);
    target.appendChild(ring);
    target.appendChild(label);
    stage.appendChild(target);

    const lifetime = subject.rare ? 1850 : 2200;
    const start = performance.now();
    let captured = false;

    function animateFocus(now) {
      if (captured || !running || !target.isConnected) return;
      const progress = Math.min((now - start) / lifetime, 1);

      // Ring shrinks from 1.6 -> 0.92; sweet spot is 0.45..0.82
      const ringScale = 1.65 - progress * 0.78;
      ring.style.transform = `scale(${ringScale})`;

      const inSweetSpot = progress >= 0.35 && progress <= 0.85;
      target.classList.toggle('in-focus', inSweetSpot);
      img.style.filter = inSweetSpot ? 'blur(0px)' : `blur(${Math.abs(0.6 - progress) * 5}px)`;

      if (progress < 1) {
        requestAnimationFrame(animateFocus);
      } else {
        target.remove();
      }
    }
    requestAnimationFrame(animateFocus);

    target.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (captured || !running) return;
      captured = true;

      const elapsed = performance.now() - start;
      const progress = elapsed / lifetime;
      const inSweetSpot = progress >= 0.35 && progress <= 0.85;

      shotsTaken++;
      shotsHit++;
      streak++;
      if (streak > maxStreak) maxStreak = streak;

      const base = subject.rare ? 200 : 100;
      const focusBonus = inSweetSpot ? 50 : 0;
      const multiplier = Math.min(1 + Math.floor((streak - 1) / 3) * 0.5, 3);
      const pts = Math.round((base + focusBonus) * multiplier);

      score += pts;
      capturedImgs.push(subject.img);
      triggerFlash();
      playShutterClick(true);
      showPopup(x, y, inSweetSpot ? `SHARP! +${pts}` : `+${pts}`);
      updateHUD();
      target.remove();
    });
  }

  stage.addEventListener('pointerdown', (e) => {
    if (!running || e.target !== stage) return;
    shotsTaken++;
    streak = 0;
    playShutterClick(false);
    const rect = stage.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    showPopup(px, py, 'MISS', true);
    updateHUD();
  });

  function endGame() {
    running = false;
    clearInterval(timerId);
    clearInterval(spawnId);
    stage.innerHTML = '';

    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
      bestEl.textContent = bestScore;
    }

    const accuracy = shotsTaken > 0 ? Math.round((shotsHit / shotsTaken) * 100) : 0;
    let rank = 'Weekend Tourist';
    if (score >= 2200) rank = 'Master Wildlife Photographer';
    else if (score >= 1400) rank = 'Field Photographer';
    else if (score >= 700) rank = 'Sharp-Eyed Enthusiast';

    endRankEl.textContent = rank;
    endScoreEl.textContent = score;
    endStatsEl.textContent = `${shotsHit} captures • ${accuracy}% accuracy • Best streak ${maxStreak}x`;

    contactSheetEl.innerHTML = '';
    const uniqueThumbs = [...new Set(capturedImgs)].slice(0, 8);
    uniqueThumbs.forEach(src => {
      const thumb = document.createElement('img');
      thumb.className = 'contact-sheet__thumb';
      thumb.src = src;
      thumb.alt = 'Captured shot';
      contactSheetEl.appendChild(thumb);
    });

    endOverlay.classList.add('active');
  }

  function startGame() {
    score = 0;
    timeLeft = 30;
    streak = 0;
    maxStreak = 0;
    shotsTaken = 0;
    shotsHit = 0;
    capturedImgs = [];
    running = true;
    stage.innerHTML = '';
    startOverlay.classList.remove('active');
    endOverlay.classList.remove('active');
    updateHUD();

    spawnTarget();
    spawnId = setInterval(() => {
      if (stage.children.length < 3) spawnTarget();
    }, 820);

    timerId = setInterval(() => {
      timeLeft--;
      updateHUD();
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  startBtn.addEventListener('click', startGame);
  playAgainBtn.addEventListener('click', startGame);

  // ═══════════════════════════════════════════
  // GAME SWITCHER
  // ═══════════════════════════════════════════
  const gameTabs = document.querySelectorAll('#gameTabs .work__filter');
  const focusPanel = document.getElementById('focusGamePanel');
  const memoryPanel = document.getElementById('memoryGamePanel');

  gameTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      gameTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.game;
      if (target === 'focus') {
        focusPanel.classList.remove('hidden');
        memoryPanel.classList.add('hidden');
      } else {
        focusPanel.classList.add('hidden');
        memoryPanel.classList.remove('hidden');
        if (running) {
          running = false;
          clearInterval(timerId);
          clearInterval(spawnId);
          stage.innerHTML = '';
          startOverlay.classList.add('active');
        }
      }
    });
  });

  // ═══════════════════════════════════════════
  // GAME 2: CONTACT SHEET MATCH (MEMORY)
  // ═══════════════════════════════════════════
  const memoryGrid = document.getElementById('memoryGrid');
  if (memoryGrid) {
    const memPairsEl = document.getElementById('memPairs');
    const memMovesEl = document.getElementById('memMoves');
    const memTimeEl = document.getElementById('memTime');
    const memBestEl = document.getElementById('memBest');
    const memResetBtn = document.getElementById('memResetBtn');
    const memWinOverlay = document.getElementById('memWinOverlay');
    const memWinStats = document.getElementById('memWinStats');
    const memPlayAgainBtn = document.getElementById('memPlayAgainBtn');

    const MEM_PHOTOS = [
      { id: 'tiger', src: 'images/web/DSC_0817.JPG', alt: 'Bengal Tiger' },
      { id: 'peacock', src: 'images/web/DSC_0378.JPG', alt: 'Peacock Plumage' },
      { id: 'highland', src: 'images/web/IMG_1218.JPG', alt: 'Highland Tea Estates' },
      { id: 'clock', src: 'images/web/IMG_3598.JPG', alt: 'Fort Clock Tower' },
      { id: 'sambar', src: 'images/web/DSC_0390.JPG', alt: 'Sambar Deer' },
      { id: 'vulture', src: 'images/web/DSC_0763.JPG', alt: 'King Vulture' },
      { id: 'masks', src: 'images/web/artisan_masks.jpg', alt: 'Artisan Masks' },
      { id: 'rail', src: 'images/web/IMG_3968.JPG', alt: 'Colombo Rail Sunset' },
    ];

    const MEM_BEST_KEY = 'dh_memory_best_moves';
    let memBestMoves = Number(localStorage.getItem(MEM_BEST_KEY) || 0);
    memBestEl.textContent = memBestMoves ? memBestMoves : '--';

    let flippedCards = [];
    let matchedCount = 0;
    let moves = 0;
    let memSeconds = 0;
    let memTimerId = null;
    let memStarted = false;
    let lockBoard = false;

    function shuffle(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function initMemoryGame() {
      clearInterval(memTimerId);
      flippedCards = [];
      matchedCount = 0;
      moves = 0;
      memSeconds = 0;
      memStarted = false;
      lockBoard = false;

      memPairsEl.textContent = '0 / 8';
      memMovesEl.textContent = '0';
      memTimeEl.textContent = '0s';
      memWinOverlay.classList.remove('active');

      const deck = shuffle([...MEM_PHOTOS, ...MEM_PHOTOS]);
      memoryGrid.innerHTML = '';

      deck.forEach(item => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'memory-card';
        card.dataset.id = item.id;
        card.setAttribute('aria-label', 'Flip photo card');
        card.innerHTML = `
          <div class="memory-card__inner">
            <div class="memory-card__face memory-card__front">
              <span class="memory-card__logo">DH</span>
              <span class="memory-card__hint">Frame</span>
            </div>
            <div class="memory-card__face memory-card__back">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
            </div>
          </div>
        `;
        card.addEventListener('click', () => handleCardFlip(card));
        memoryGrid.appendChild(card);
      });
    }

    function handleCardFlip(card) {
      if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;

      if (!memStarted) {
        memStarted = true;
        memTimerId = setInterval(() => {
          memSeconds++;
          memTimeEl.textContent = memSeconds + 's';
        }, 1000);
      }

      card.classList.add('flipped');
      flippedCards.push(card);

      if (flippedCards.length < 2) return;

      moves++;
      memMovesEl.textContent = moves;
      const [first, second] = flippedCards;

      if (first.dataset.id === second.dataset.id) {
        first.classList.add('matched');
        second.classList.add('matched');
        flippedCards = [];
        matchedCount++;
        memPairsEl.textContent = `${matchedCount} / 8`;
        playShutterClick(true);

        if (matchedCount === 8) {
          clearInterval(memTimerId);
          if (!memBestMoves || moves < memBestMoves) {
            memBestMoves = moves;
            localStorage.setItem(MEM_BEST_KEY, String(memBestMoves));
            memBestEl.textContent = memBestMoves;
          }
          setTimeout(() => {
            memWinStats.textContent = `Completed in ${moves} moves and ${memSeconds}s`;
            memWinOverlay.classList.add('active');
          }, 450);
        }
      } else {
        lockBoard = true;
        setTimeout(() => {
          first.classList.remove('flipped');
          second.classList.remove('flipped');
          flippedCards = [];
          lockBoard = false;
        }, 720);
      }
    }

    memResetBtn.addEventListener('click', initMemoryGame);
    memPlayAgainBtn.addEventListener('click', initMemoryGame);
    initMemoryGame();
  }
});
