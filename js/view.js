/* ============================================
   Love Letter — View Page Logic
   ============================================ */

(function () {
  'use strict';

  // ---- DOM refs ----
  var loader = document.getElementById('loader');
  var startBtn = document.getElementById('startBtn');
  var letterContainer = document.getElementById('letterContainer');
  var letterTo = document.getElementById('letterTo');
  var letterBody = document.getElementById('letterBody');
  var letterSignature = document.getElementById('letterSignature');
  var bgMusic = document.getElementById('bgMusic');
  var musicBtn = document.getElementById('musicBtn');
  // ---- Data ----
  var letterData = null;
  var typeIndex = 0;
  var typeTimer = null;
  var petalTimer = null;

  // Default love message for demo/fallback
  var FALLBACK_MESSAGE =
    'My Dearest,\n\n' +
    'I carry your heart with me. I carry it in my heart.\n\n' +
    'You have bewitched me, body and soul, and I love, I love, I love you. ' +
    'I never wish to be parted from you from this day on.\n\n' +
    'In all the world, there is no heart for me like yours.\nEvery love story is beautiful, but ours is my favourite.\n\n' +
    'Yours, always.';

  // ---- Read data from URL ----
  function getDataFromURL() {
    var params = new URLSearchParams(window.location.search);
    var compressed = params.get('d');
    if (!compressed) return null;

    try {
      var json = LZString.decompressFromEncodedURIComponent(compressed);
      return json ? JSON.parse(json) : null;
    } catch (e) {
      console.error('Failed to decompress letter data:', e);
      return null;
    }
  }

  // ---- Page init ----
  function init() {
    letterData = getDataFromURL();

    // Set default music
    bgMusic.src = 'origin.mp3';
    bgMusic.loop = true;

    // Show start button after a brief delay
    setTimeout(function () {
      startBtn.classList.add('visible');
    }, 1800);

    // Music button toggle
    musicBtn.addEventListener('click', toggleMusic);
  }

  // ---- Start button handler ----
  startBtn.addEventListener('click', function () {
    // Hide loader
    loader.classList.add('hidden');

    // Show letter container
    letterContainer.classList.add('visible');

    // Populate letter
    populateLetter();

    // Start typewriter after a moment
    setTimeout(function () {
      startTypewriter();
      startPetals();
    }, 800);

    // Try playing music
    tryPlayMusic();
  });

  // ---- Populate letter ----
  function populateLetter() {
    var data = letterData;
    if (!data) {
      letterTo.textContent = 'To My Love';
      letterBody.textContent = '';  // typewriter will use fallback
      return;
    }

    letterTo.textContent = 'To ' + (data.loverName || 'My Love');
    // letterBody will be filled by typewriter from data.loveMessage
  }

  // ---- Typewriter effect ----
  function startTypewriter() {
    var message = (letterData && letterData.loveMessage) || FALLBACK_MESSAGE;

    // Clear existing content but keep cursor
    letterBody.innerHTML = '<span class="cursor"></span>';
    typeIndex = 0;

    function type() {
      if (typeIndex >= message.length) {
        // Done typing
        var cursor = letterBody.querySelector('.cursor');
        if (cursor) cursor.classList.add('done');

        // Show signature
        showSignature();
        return;
      }

      var char = message.charAt(typeIndex);
      var cursor = letterBody.querySelector('.cursor');

      if (char === '\n') {
        cursor.insertAdjacentHTML('beforebegin', '<br>');
      } else if (char === ' ') {
        // Check if previous char was also a space
        if (typeIndex > 0 && message.charAt(typeIndex - 1) === ' ') {
          cursor.insertAdjacentHTML('beforebegin', '&nbsp;');
        } else {
          cursor.insertAdjacentText('beforebegin', ' ');
        }
      } else {
        cursor.insertAdjacentText('beforebegin', char);
      }

      typeIndex++;
      typeTimer = setTimeout(type, 80);
    }

    type();
  }

  function showSignature() {
    var name = (letterData && letterData.signature) || '';
    if (name && name.trim()) {
      letterSignature.textContent = '——' + name.trim();
      letterSignature.style.display = 'block';
    }
  }

  // ---- Falling petals (original-style) ----
  function startPetals() {
    var colors = ['#FFD1DC', '#FFC0CB', '#FFB6C1', '#FF69B4'];
    var petalCount = 30;
    var spawnInterval = 300;

    function createSinglePetal() {
      var el = document.createElement('div');
      el.className = 'petal';

      var randomX = (Math.random() - 0.5) * 50;
      var randomRotate = Math.random() * 360;
      var randomScale = Math.random() * 0.5 + 0.5;
      var fallDuration = Math.random() * 10 + 10;
      var fallHeight = Math.random() * 100 + 100;
      var size = Math.random() * 20 + 15;
      var left = 10 + Math.random() * 80;
      var rotation = Math.random() * 360;

      el.style.setProperty('--random-x', randomX);
      el.style.setProperty('--random-rotate', randomRotate);
      el.style.setProperty('--fall-height', fallHeight);
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = left + 'vw';
      el.style.top = '-50px';
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = '50% 0 50% 50%';
      el.style.transform = 'rotate(' + rotation + 'deg) scale(' + randomScale + ')';
      el.style.animationDuration = fallDuration + 's';

      document.body.appendChild(el);

      setTimeout(function () {
        if (el.parentNode) el.remove();
      }, fallDuration * 1000 + 500);
    }

    function spawnBatch() {
      for (var i = 0; i < petalCount; i++) {
        setTimeout(createSinglePetal, i * spawnInterval);
      }
      petalTimer = setTimeout(spawnBatch, petalCount * spawnInterval);
    }

    spawnBatch();
  }

  // ---- Music ----
  function tryPlayMusic() {
    if (!bgMusic.src || bgMusic.src.indexOf('origin.mp3') === -1) {
      bgMusic.src = 'origin.mp3';
    }
    bgMusic.currentTime = 0;

    var playPromise = bgMusic.play();
    if (playPromise && playPromise.then) {
      playPromise.then(function () {
        musicBtn.classList.remove('muted');
        musicBtn.classList.add('playing');
      }).catch(function () {
        // Autoplay blocked, user can click the music button
        console.log('Music autoplay blocked, waiting for user interaction');
      });
    }
  }

  function toggleMusic() {
    if (bgMusic.paused) {
      // Ensure src is set
      if (!bgMusic.src || bgMusic.src === '') {
        bgMusic.src = 'origin.mp3';
      }
      bgMusic.play().then(function () {
        musicBtn.classList.remove('muted');
        musicBtn.classList.add('playing');
      }).catch(function () {});
    } else {
      bgMusic.pause();
      musicBtn.classList.remove('playing');
      musicBtn.classList.add('muted');
    }
  }

  // ---- Keyboard shortcut: Space or Enter to open ----
  document.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter') {
      if (!loader.classList.contains('hidden') && startBtn.classList.contains('visible')) {
        e.preventDefault();
        startBtn.click();
      }
    }
  });

  // ---- Init on DOM ready ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
