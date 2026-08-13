// SBM TWERK PARTY ENGINE 🍑🔥

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const landingScreen = document.getElementById('landing-screen');
  const partyScreen = document.getElementById('party-screen');
  const stage = document.getElementById('stage');
  const mainTwerker = document.getElementById('main-twerker');
  const btnSpawn = document.getElementById('btn-spawn');
  const btnAirhorn = document.getElementById('btn-airhorn');
  const btnDrop = document.getElementById('btn-drop');
  const btnRain = document.getElementById('btn-rain');
  const btnChaos = document.getElementById('btn-chaos');
  const speedRange = document.getElementById('speed-range');
  const speedVal = document.getElementById('speed-val');
  const twerkerCountBadge = document.getElementById('twerker-count');
  const clickEffectsLayer = document.getElementById('click-effects-layer');
  const bgCanvas = document.getElementById('bg-canvas');
  const ctx = bgCanvas.getContext('2d');
  const lasersContainer = document.getElementById('lasers-container');

  // Audio Context State
  let audioCtx = null;
  let isPartyActive = false;
  let isPlayingBeat = false;
  let beatTimer = null;
  let currentStep = 0;
  let bpm = 135;
  let twerkerCount = 1;
  let isHyperChaos = false;

  // Sound Words for Floating Text
  const hypes = [
    'ONA TYM SRA!?', 'TRZES TYM!', '🍑 BOOM!', 'ALE CHODZI!',
    'ALE DUPSKO!', 'JEB!', 'FIRE! 🔥', 'DANCE!', 'MEGA BASS!',
    'TWERK IT!', 'SHAKE IT!', 'HARDCORE!'
  ];

  const avatarStyles = ['avatar-cyber', 'avatar-neon', 'avatar-gold', 'avatar-alien'];
  const glassesList = ['🕶️', '🥽', '👓', '😎', '🥸'];
  const faceList = ['🤪', '😜', '😈', '😏', '🤑'];

  // Resize Canvas
  function resizeCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Create Lasers
  function initLasers() {
    lasersContainer.innerHTML = '';
    const colors = ['#ff0055', '#00e5ff', '#ffe600', '#7600ff', '#00ff66'];
    for (let i = 0; i < 8; i++) {
      const laser = document.createElement('div');
      laser.className = 'laser';
      laser.style.left = `${(i + 1) * 11}%`;
      laser.style.color = colors[i % colors.length];
      laser.style.animationDelay = `${i * 0.3}s`;
      laser.style.animationDuration = `${2 + (i % 3)}s`;
      lasersContainer.appendChild(laser);
    }
  }

  // Canvas Background Animation Loop
  let particles = [];
  function createParticles() {
    particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * bgCanvas.width,
        y: Math.random() * bgCanvas.height,
        radius: Math.random() * 4 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3,
      });
    }
  }
  createParticles();

  function renderCanvas() {
    if (!isPartyActive) return;
    ctx.fillStyle = 'rgba(8, 4, 13, 0.2)';
    ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > bgCanvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > bgCanvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = p.color;
      ctx.fill();
    });

    requestAnimationFrame(renderCanvas);
  }

  // ==========================================================================
  // Web Audio API Synthesizer (SBM Trap Beat Generator)
  // ==========================================================================
  function initAudio() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Synth Kick Drum (808 Sub-Bass Punch)
  function playKick(time) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, time);
    osc.frequency.exponentialRampToValueAtTime(35, time + 0.18);

    gain.gain.setValueAtTime(1.0, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + 0.35);
  }

  // Synth Snare / Clap
  function playSnare(time) {
    if (!audioCtx) return;
    // Noise buffer
    const bufferSize = audioCtx.sampleRate * 0.15;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1000;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.7, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start(time);
  }

  // Synth Hi-Hat
  function playHiHat(time) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(8000, time);

    filter.type = 'highpass';
    filter.frequency.value = 7000;

    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.05);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + 0.05);
  }

  // Synth Catchy Lead Riff (SBM Vibe)
  const melNotes = [220, 261.63, 293.66, 329.63, 392, 440];
  function playLeadSynth(time, step) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    const freq = melNotes[step % melNotes.length];
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.25, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + 0.2);
  }

  // Trap Beat Sequencer Loop
  function scheduleBeat() {
    if (!isPlayingBeat) return;

    const now = audioCtx.currentTime;
    const stepTime = (60 / bpm) / 4; // 16th notes

    // Step 0, 4, 8, 10, 12: Kicks
    if (currentStep === 0 || currentStep === 6 || currentStep === 10 || currentStep === 14) {
      playKick(now);
      triggerBassPulse();
    }

    // Step 4, 12: Snares
    if (currentStep === 4 || currentStep === 12) {
      playSnare(now);
    }

    // Every step: Hi-hat
    playHiHat(now);

    // Lead melody on select steps
    if (currentStep % 2 === 0) {
      playLeadSynth(now, currentStep);
    }

    currentStep = (currentStep + 1) % 16;
    beatTimer = setTimeout(scheduleBeat, stepTime * 1000);
  }

  // Airhorn Sound Effect Generator 🎺
  function playAirhorn() {
    initAudio();
    if (!audioCtx) return;

    const freqs = [370, 466.16, 554.37];
    const now = audioCtx.currentTime;

    freqs.forEach(f => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);

      // Staccato airhorn bursts
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
    });

    spawnPopText(window.innerWidth / 2, window.innerHeight / 2, '🎺 BEEP BEEP BEEP!');
  }

  // Bass Drop Sound Generator 💣
  function playBassDrop() {
    initAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(350, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 1.2);

    gain.gain.setValueAtTime(1.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 1.2);

    partyScreen.classList.add('shake-screen');
    setTimeout(() => partyScreen.classList.remove('shake-screen'), 1200);

    spawnPopText(window.innerWidth / 2, window.innerHeight / 3, '💣 BASS DROP!!');
  }

  // Visual Screen Pulse on Bass
  function triggerBassPulse() {
    document.body.style.filter = 'brightness(1.25) contrast(1.1)';
    setTimeout(() => {
      document.body.style.filter = 'none';
    }, 80);
  }

  // Audio MP3 Track Player (muzyka.mp3 starting at 1:37 = 97s)
  const START_TIME = 97; // 1 min 37 sec
  const bgMusic = new Audio('muzyka.mp3');
  bgMusic.loop = false; // We handle loop manually to restart at START_TIME

  bgMusic.addEventListener('ended', () => {
    bgMusic.currentTime = START_TIME;
    bgMusic.play().catch(e => console.log(e));
  });

  // ==========================================================================
  // Start Party Event (Main trigger: "Kliknij dowolny przycisk")
  // ==========================================================================
  function startParty() {
    if (isPartyActive) return;

    isPartyActive = true;
    initAudio();

    // Play muzyka.mp3 starting at 1:37 (97s)
    bgMusic.currentTime = START_TIME;
    bgMusic.play().then(() => {
      console.log(`Playing muzyka.mp3 from ${START_TIME}s (1:37)`);
    }).catch(err => {
      console.warn('muzyka.mp3 not found or blocked, falling back to Web Audio Synth beat', err);
      // Fallback synth beat loop
      isPlayingBeat = true;
      currentStep = 0;
      scheduleBeat();
    });

    // Fade out landing screen
    landingScreen.classList.add('fade-out');
    setTimeout(() => {
      landingScreen.style.display = 'none';
      partyScreen.classList.remove('hidden');
      initLasers();
      renderCanvas();
    }, 350);

    // Initial blast
    playBassDrop();
  }

  // Global trigger on ANY keypress or click on landing
  window.addEventListener('keydown', (e) => {
    if (!isPartyActive) {
      startParty();
    } else {
      // Extra interactive fun on keydown
      spawnPopText(
        Math.random() * (window.innerWidth - 200) + 100,
        Math.random() * (window.innerHeight - 300) + 100,
        hypes[Math.floor(Math.random() * hypes.length)]
      );
      spawnFloatingBooty();
      triggerBassPulse();
    }
  });

  window.addEventListener('mousedown', (e) => {
    if (!isPartyActive) {
      startParty();
    } else if (e.target.closest('.landing-screen')) {
      startParty();
    } else if (!e.target.closest('.hud-controls')) {
      // Click on background spawns pop text & booty
      spawnPopText(e.clientX, e.clientY, hypes[Math.floor(Math.random() * hypes.length)]);
      spawnFloatingBooty(e.clientX, e.clientY);
    }
  });

  // Touch support for mobile
  window.addEventListener('touchstart', (e) => {
    if (!isPartyActive) {
      startParty();
    }
  }, { passive: true });

  // ==========================================================================
  // Dynamic Twerker Avatar Spawner
  // ==========================================================================
  function createTwerkerAvatar() {
    twerkerCount++;
    twerkerCountBadge.textContent = twerkerCount;

    const wrapper = document.createElement('div');
    wrapper.className = 'twerker-wrapper';

    // Randomize position across the stage
    const posX = Math.random() * 80 + 10; // 10% to 90%
    const scale = Math.random() * 0.4 + 0.6; // 0.6 to 1.0 scale depth
    wrapper.style.left = `${posX}%`;
    wrapper.style.transform = `scale(${scale})`;
    wrapper.style.zIndex = Math.floor(scale * 100);

    const styleClass = avatarStyles[Math.floor(Math.random() * avatarStyles.length)];
    const glasses = glassesList[Math.floor(Math.random() * glassesList.length)];
    const face = faceList[Math.floor(Math.random() * faceList.length)];

    wrapper.innerHTML = `
      <div class="twerker-character ${styleClass}">
        <div class="twerker-head">
          <span class="glasses">${glasses}</span>
          <span class="face-emoji">${face}</span>
        </div>
        <div class="twerker-torso">
          <div class="twerker-arm arm-left">💪</div>
          <div class="twerker-arm arm-right">🤙</div>
        </div>
        <div class="twerker-butt-zone">
          <div class="butt-left 🍑">🍑</div>
          <div class="butt-right 🍑">🍑</div>
        </div>
        <div class="twerker-legs">
          <div class="leg leg-left"></div>
          <div class="leg leg-right"></div>
        </div>
      </div>
    `;

    // Click on character to make it jump
    wrapper.addEventListener('click', () => {
      wrapper.style.transform = `scale(${scale * 1.3}) translateY(-40px)`;
      spawnPopText(wrapper.getBoundingClientRect().left + 50, wrapper.getBoundingClientRect().top, '🍑 BOUNCE!');
      setTimeout(() => {
        wrapper.style.transform = `scale(${scale})`;
      }, 200);
    });

    stage.appendChild(wrapper);
  }

  // Floating Pop Text Effect
  function spawnPopText(x, y, text) {
    const el = document.createElement('div');
    el.className = 'pop-text';
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    clickEffectsLayer.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 800);
  }

  // Floating Booties Rain Effect
  function spawnFloatingBooty(x, y) {
    const booty = document.createElement('div');
    booty.className = 'floating-booty';
    booty.textContent = '🍑';
    booty.style.left = `${x || Math.random() * window.innerWidth}px`;
    booty.style.top = `${y || window.innerHeight - 100}px`;

    document.body.appendChild(booty);
    setTimeout(() => booty.remove(), 2500);
  }

  function triggerBootyRain() {
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        spawnFloatingBooty(Math.random() * window.innerWidth, window.innerHeight);
      }, i * 70);
    }
  }

  // HUD Button Event Listeners
  btnSpawn.addEventListener('click', createTwerkerAvatar);
  btnAirhorn.addEventListener('click', playAirhorn);
  btnDrop.addEventListener('click', playBassDrop);
  btnRain.addEventListener('click', triggerBootyRain);

  btnChaos.addEventListener('click', () => {
    isHyperChaos = !isHyperChaos;
    if (isHyperChaos) {
      partyScreen.classList.add('hyper-chaos-bg');
      btnChaos.textContent = '🔥 CHAOS MAX ACTIVE!';
      bpm = 220;
      speedRange.value = 220;
      speedVal.textContent = '220%';
      bgMusic.playbackRate = 2.2;
    } else {
      partyScreen.classList.remove('hyper-chaos-bg');
      btnChaos.textContent = '⚡ HYPER CHAOS';
      bpm = 135;
      speedRange.value = 100;
      speedVal.textContent = '100%';
      bgMusic.playbackRate = 1.0;
    }
  });

  // Speed / BPM Range Input
  speedRange.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    speedVal.textContent = `${val}%`;
    bpm = Math.floor(135 * (val / 100));

    // Update audio playback speed
    bgMusic.playbackRate = val / 100;

    // Update CSS animation speeds for all twerkers
    const animSpeed = 0.16 / (val / 100);
    document.querySelectorAll('.twerker-butt-zone').forEach(zone => {
      zone.style.animationDuration = `${animSpeed}s`;
    });
  });
});
