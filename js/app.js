/* ============================================
   Love Letter — Create Page Logic
   ============================================ */

(function () {
  'use strict';

  // ---- Constants ----
  const HISTORY_KEY = 'love_letters_v1';
  const MAX_HISTORY = 20;
  const MAX_MESSAGE_LENGTH = 5000;

  // ---- DOM refs ----
  const form = document.getElementById('loveForm');
  const loverNameInput = document.getElementById('loverName');
  const loveMessageInput = document.getElementById('loveMessage');
  const signatureInput = document.getElementById('signature');
  const charCount = document.getElementById('charCount');
  const submitBtn = document.getElementById('submitBtn');
  const resultCard = document.getElementById('resultCard');
  const resultLink = document.getElementById('resultLink');
  const copyBtn = document.getElementById('copyBtn');
  const qrWrap = document.getElementById('qrWrap');
  const historyList = document.getElementById('historyList');
  const historyEmpty = document.getElementById('historyEmpty');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const nav = document.getElementById('nav');

  // ---- Utils ----
  function showMsg(msg, type) {
    const el = document.createElement('div');
    el.textContent = msg;
    Object.assign(el.style, {
      position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)',
      padding: '12px 28px', borderRadius: '50px', zIndex: '9999',
      fontWeight: '600', fontSize: '0.9rem',
      background: type === 'error' ? '#fee2e2' : '#dcfce7',
      color: type === 'error' ? '#991b1b' : '#166534',
      border: '1px solid ' + (type === 'error' ? '#fecaca' : '#bbf7d0'),
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      opacity: '0', transition: 'opacity 0.3s'
    });
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.style.opacity = '1'; });
    setTimeout(function () {
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 300);
    }, 3000);
  }

  // ---- Character counter ----
  loveMessageInput.addEventListener('input', function () {
    var len = this.value.length;
    charCount.textContent = len;
    if (len > MAX_MESSAGE_LENGTH * 0.9) {
      charCount.style.color = '#e07a8e';
    } else {
      charCount.style.color = '';
    }
  });

  // ---- Nav scroll effect ----
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  // ---- Data compression ----
  function compressData(data) {
    var json = JSON.stringify(data);
    return LZString.compressToEncodedURIComponent(json);
  }

  function decompressData(compressed) {
    try {
      var json = LZString.decompressFromEncodedURIComponent(compressed);
      return json ? JSON.parse(json) : null;
    } catch (e) {
      return null;
    }
  }

  // ---- Generate share URL ----
  function generateShareURL(data) {
    var compressed = compressData(data);
    var base = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
    return base + 'view.html?d=' + encodeURIComponent(compressed);
  }

  // ---- QR Code ----
  function generateQR(url) {
    qrWrap.innerHTML = '';
    try {
      QRCode.toCanvas(url, {
        width: 180, margin: 1,
        color: { dark: '#e07a8e', light: '#ffffff' }
      }, function (err, canvas) {
        if (!err) qrWrap.appendChild(canvas);
      });
    } catch (e) { /* silently fail */ }
  }

  // ---- Poster generation (replicate original greeting card style) ----
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () { resolve(img); };
      img.onerror = reject;
      img.src = src;
    });
  }

  function qrToDataURL(url, options) {
    return new Promise(function (resolve, reject) {
      try {
        var c = document.createElement('canvas');
        QRCode.toCanvas(c, url, options, function (err) {
          if (err) reject(err);
          else resolve(c.toDataURL('image/png'));
        });
      } catch (e) { reject(e); }
    });
  }

  async function generatePoster(url, loverName) {
    // Ensure web fonts are loaded for canvas rendering
    await document.fonts.ready;

    var canvas = document.createElement('canvas');
    var W = 720, H = 1280;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    // 1. Background image with crop to 9:16
    var bg = await loadImage('origin.jpg');
    var imgRatio = bg.width / bg.height;
    var targetRatio = W / H;
    var drawW, drawH, offX, offY;
    if (imgRatio > targetRatio) {
      drawH = bg.height;
      drawW = drawH * targetRatio;
      offX = (bg.width - drawW) / 2;
      offY = 0;
    } else {
      drawW = bg.width;
      drawH = drawW / targetRatio;
      offX = 0;
      offY = (bg.height - drawH) / 2;
    }
    ctx.drawImage(bg, offX, offY, drawW, drawH, 0, 0, W, H);

    // 2. Soft dark overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.20)';
    ctx.fillRect(0, 0, W, H);

    // 3. Title "A Love Letter" in rose
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e07a8e';
    ctx.font = 'bold 56px "Playfair Display", Georgia, "Times New Roman", serif';
    ctx.fillText('A Love Letter', W / 2, 180);

    // 4. Heart icon
    var heart = await loadImage('origin-heart.jpg');
    var hs = 60;
    ctx.drawImage(heart, W / 2 - hs / 2, 240, hs, hs);

    // 5. "To [Name]" in elegant script
    ctx.fillStyle = '#ffffff';
    ctx.font = 'normal 80px "Great Vibes", "Brush Script MT", "Palatino", serif';
    var toText = 'To ' + (loverName || 'My Love');
    ctx.fillText(toText, W / 2, 450);

    // 6. Tagline
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '500 15px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.fillText('For you, with all my love', W / 2, 510);

    // 8. QR code in white box
    var qrSize = 160;
    var qrDataUrl = await qrToDataURL(url, {
      width: qrSize,
      margin: 0,
      color: { dark: '#c6e097', light: '#FFFFFF' }
    });
    var qrImg = await loadImage(qrDataUrl);

    var boxPad = 10;
    var boxSize = qrSize + boxPad * 2;
    var boxX = W / 2 - boxSize / 2;
    var boxY = 840;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.12)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    // rounded rect
    var r = 8;
    ctx.moveTo(boxX + r, boxY);
    ctx.lineTo(boxX + boxSize - r, boxY);
    ctx.quadraticCurveTo(boxX + boxSize, boxY, boxX + boxSize, boxY + r);
    ctx.lineTo(boxX + boxSize, boxY + boxSize - r);
    ctx.quadraticCurveTo(boxX + boxSize, boxY + boxSize, boxX + boxSize - r, boxY + boxSize);
    ctx.lineTo(boxX + r, boxY + boxSize);
    ctx.quadraticCurveTo(boxX, boxY + boxSize, boxX, boxY + boxSize - r);
    ctx.lineTo(boxX, boxY + r);
    ctx.quadraticCurveTo(boxX, boxY, boxX + r, boxY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.drawImage(qrImg, boxX + boxPad, boxY + boxPad, qrSize, qrSize);

    return canvas.toDataURL('image/png');
  }

  // ---- Copy to clipboard ----
  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showMsg('Link copied to clipboard!', 'success');
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showMsg('Link copied!', 'success'); }
    catch (e) { showMsg('Failed to copy', 'error'); }
    document.body.removeChild(ta);
  }

  // ---- History management ----
  function readHistory() {
    try {
      var raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function writeHistory(list) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  }

  function addToHistory(url, data) {
    var list = readHistory().filter(function (item) { return item.url !== url; });
    list.unshift({
      url: url,
      to: data.loverName,
      from: data.signature,
      createdAt: new Date().toISOString()
    });
    writeHistory(list.slice(0, MAX_HISTORY));
    renderHistory();
  }

  function renderHistory() {
    var list = readHistory();
    historyList.innerHTML = '';

    if (list.length === 0) {
      historyList.appendChild(historyEmpty);
      clearHistoryBtn.style.display = 'none';
      return;
    }

    clearHistoryBtn.style.display = 'inline-block';
    list.forEach(function (item) {
      var div = document.createElement('div');
      div.className = 'history-item';

      var info = document.createElement('div');
      info.className = 'history-item-info';
      info.innerHTML =
        '<div class="history-item-to">To ' + escapeHtml(item.to || 'My Love') + '</div>' +
        '<div class="history-item-meta">' +
        formatDate(item.createdAt) +
        (item.from ? ' &middot; by ' + escapeHtml(item.from) : '') +
        '</div>';

      var actions = document.createElement('div');
      actions.className = 'history-item-actions';

      var viewBtn = document.createElement('a');
      viewBtn.className = 'btn btn-ghost btn-sm';
      viewBtn.href = item.url;
      viewBtn.target = '_blank';
      viewBtn.textContent = 'View';

      var copyBtn2 = document.createElement('button');
      copyBtn2.className = 'btn btn-ghost btn-sm';
      copyBtn2.textContent = 'Copy';
      copyBtn2.addEventListener('click', function () { copyToClipboard(item.url); });

      var delBtn = document.createElement('button');
      delBtn.className = 'btn btn-ghost btn-sm';
      delBtn.textContent = 'Delete';
      delBtn.style.color = '#999';
      delBtn.addEventListener('click', function () {
        var newList = readHistory().filter(function (h) { return h.url !== item.url; });
        writeHistory(newList);
        renderHistory();
      });

      actions.appendChild(viewBtn);
      actions.appendChild(copyBtn2);
      actions.appendChild(delBtn);
      div.appendChild(info);
      div.appendChild(actions);
      historyList.appendChild(div);
    });
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  // ---- Form submit ----
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    var loverName = loverNameInput.value.trim();
    var loveMessage = loveMessageInput.value.trim();
    var signature = signatureInput.value.trim();

    if (!loverName) { showMsg('Please enter a name for your beloved.', 'error'); return; }
    if (!loveMessage) { showMsg('Please write your love message.', 'error'); return; }

    // Disable button during generation
    submitBtn.disabled = true;
    submitBtn.innerHTML = '&#10024; Generating...';

    var data = {
      loverName: loverName,
      loveMessage: loveMessage,
      signature: signature
    };

    var url = generateShareURL(data);

    resultLink.value = url;
    resultCard.classList.add('visible');

    // Generate poster
    var posterSection = document.getElementById('posterSection');
    var posterImg = document.getElementById('posterPreview');
    try {
      var posterDataUrl = await generatePoster(url, loverName);
      posterImg.src = posterDataUrl;
      posterSection.style.display = 'block';
      // Store poster in history
      data._posterDataUrl = posterDataUrl;
    } catch (e) {
      console.error('Poster generation failed:', e);
      posterSection.style.display = 'none';
    }

    addToHistory(url, data);

    submitBtn.disabled = false;
    submitBtn.innerHTML = '&#10024; Create Your Love Letter';

    showMsg('&#10084; Your love letter is ready!', 'success');

    // Scroll to result
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---- Poster click to view fullscreen ----
  document.getElementById('posterPreview').addEventListener('click', function () {
    if (!this.src) return;
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;padding:24px;cursor:pointer;';
    var img = document.createElement('img');
    img.src = this.src;
    img.style.cssText = 'max-width:100%;max-height:100%;border-radius:8px;box-shadow:0 8px 40px rgba(0,0,0,0.3);';
    overlay.appendChild(img);
    overlay.addEventListener('click', function () { overlay.remove(); });
    document.body.appendChild(overlay);
  });

  // ---- Copy button ----
  copyBtn.addEventListener('click', function () {
    copyToClipboard(resultLink.value);
  });

  // ---- Clear history ----
  clearHistoryBtn.addEventListener('click', function () {
    if (confirm('Clear all your love letters?')) {
      writeHistory([]);
      renderHistory();
    }
  });

  // ---- Init ----
  renderHistory();
  // Show nav scrolled state based on initial position
  if (window.scrollY > 20) nav.classList.add('scrolled');

})();
