// Komponen bersama Perisai Pixel: SFX 8-bit, Pixel SVG Sprites, HUD Header & Footer

(function () {
  var SFX_KEY = 'perisai_sfx_enabled';

  // 1. Web Audio API 8-bit Synthesizer (tanpa file audio eksternal)
  var audioCtx = null;
  var sfxEnabled = true;
  try {
    var saved = localStorage.getItem(SFX_KEY);
    if (saved !== null) sfxEnabled = saved === 'true';
  } catch (e) {
    sfxEnabled = true;
  }

  function ensureAudio() {
    if (!sfxEnabled) return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delay) {
    var ctx = ensureAudio();
    if (!ctx) return;
    var start = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(gainVal || 0.045, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  window.PerisaiSFX = {
    isEnabled: function () { return sfxEnabled; },
    toggle: function () {
      sfxEnabled = !sfxEnabled;
      try { localStorage.setItem(SFX_KEY, String(sfxEnabled)); } catch (e) {}
      if (sfxEnabled) this.select();
      return sfxEnabled;
    },
    click: function () { playTone(520, 0.05, 'square', 0.035); },
    select: function () {
      playTone(587, 0.05, 'square', 0.04, 0);
      playTone(880, 0.07, 'square', 0.04, 0.05);
    },
    success: function () {
      playTone(523, 0.07, 'square', 0.045, 0);
      playTone(659, 0.07, 'square', 0.045, 0.07);
      playTone(784, 0.12, 'square', 0.045, 0.14);
    },
    alert: function () {
      playTone(260, 0.09, 'sawtooth', 0.04, 0);
      playTone(196, 0.12, 'sawtooth', 0.04, 0.09);
    },
    type: function () { playTone(740, 0.022, 'triangle', 0.02); }
  };

  // 2. Inline Pixel SVG Library (16x16 / 12x12 grid, crispEdges)
  function svgWrap(viewBox, size, body, label) {
    var aria = label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"';
    return '<svg class="pixel-svg" width="' + size + '" height="' + size + '" viewBox="' + viewBox + '" ' + aria + '>' + body + '</svg>';
  }

  var SPRITES = {
    shield: function (size) {
      return svgWrap('0 0 16 16', size || 32,
        '<rect x="3" y="1" width="10" height="2" fill="#1E1B2E"/>' +
        '<rect x="2" y="3" width="1" height="6" fill="#1E1B2E"/>' +
        '<rect x="13" y="3" width="1" height="6" fill="#1E1B2E"/>' +
        '<rect x="3" y="9" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="11" y="9" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="5" y="11" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="11" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="7" y="13" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="3" y="3" width="10" height="6" fill="#2563EB"/>' +
        '<rect x="5" y="9" width="6" height="2" fill="#2563EB"/>' +
        '<rect x="7" y="11" width="2" height="2" fill="#2563EB"/>' +
        '<rect x="4" y="4" width="3" height="3" fill="#60A5FA"/>' +
        '<rect x="7" y="4" width="2" height="6" fill="#F59E0B"/>' +
        '<rect x="5" y="6" width="6" height="2" fill="#F59E0B"/>',
        'Logo Perisai Pixel'
      );
    },
    fisik: function (size) {
      return svgWrap('0 0 16 16', size || 64,
        '<rect x="4" y="2" width="8" height="2" fill="#1E1B2E"/>' +
        '<rect x="2" y="4" width="12" height="8" fill="#E11D48"/>' +
        '<rect x="3" y="3" width="10" height="2" fill="#FB7185"/>' +
        '<rect x="4" y="6" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="10" y="6" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="4" y="5" width="2" height="1" fill="#FFF8E7"/>' +
        '<rect x="10" y="5" width="2" height="1" fill="#FFF8E7"/>' +
        '<rect x="5" y="9" width="6" height="2" fill="#1E1B2E"/>' +
        '<rect x="6" y="9" width="1" height="1" fill="#FFF8E7"/>' +
        '<rect x="9" y="9" width="1" height="1" fill="#FFF8E7"/>' +
        '<rect x="3" y="12" width="4" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="12" width="4" height="2" fill="#1E1B2E"/>',
        'Sprite Physical Golem'
      );
    },
    verbal: function (size) {
      return svgWrap('0 0 16 16', size || 64,
        '<rect x="5" y="3" width="6" height="2" fill="#10B981"/>' +
        '<rect x="3" y="5" width="10" height="7" fill="#10B981"/>' +
        '<rect x="2" y="9" width="12" height="4" fill="#059669"/>' +
        '<rect x="5" y="7" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="7" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="6" y="10" width="4" height="2" fill="#1E1B2E"/>' +
        '<rect x="11" y="2" width="3" height="2" fill="#F59E0B"/>' +
        '<rect x="12" y="1" width="1" height="1" fill="#E11D48"/>',
        'Sprite Verbal Slime'
      );
    },
    sosial: function (size) {
      return svgWrap('0 0 16 16', size || 64,
        '<rect x="5" y="2" width="6" height="2" fill="#60A5FA"/>' +
        '<rect x="3" y="4" width="10" height="8" fill="#2563EB"/>' +
        '<rect x="3" y="12" width="2" height="2" fill="#2563EB"/>' +
        '<rect x="7" y="12" width="2" height="2" fill="#2563EB"/>' +
        '<rect x="11" y="12" width="2" height="2" fill="#2563EB"/>' +
        '<rect x="5" y="6" width="2" height="2" fill="#FFF8E7"/>' +
        '<rect x="9" y="6" width="2" height="2" fill="#FFF8E7"/>' +
        '<rect x="6" y="7" width="1" height="1" fill="#1E1B2E"/>' +
        '<rect x="10" y="7" width="1" height="1" fill="#1E1B2E"/>' +
        '<rect x="6" y="10" width="4" height="1" fill="#1E1B2E"/>',
        'Sprite Social Ghost'
      );
    },
    cyber: function (size) {
      return svgWrap('0 0 16 16', size || 64,
        '<rect x="2" y="3" width="12" height="9" fill="#1E1B2E"/>' +
        '<rect x="3" y="4" width="10" height="7" fill="#7C3AED"/>' +
        '<rect x="4" y="6" width="3" height="2" fill="#22D3EE"/>' +
        '<rect x="9" y="6" width="3" height="2" fill="#F43F5E"/>' +
        '<rect x="5" y="9" width="6" height="1" fill="#FFF8E7"/>' +
        '<rect x="6" y="12" width="4" height="2" fill="#1E1B2E"/>' +
        '<rect x="4" y="14" width="8" height="1" fill="#1E1B2E"/>' +
        '<rect x="1" y="1" width="2" height="2" fill="#22D3EE"/>' +
        '<rect x="13" y="1" width="2" height="2" fill="#F43F5E"/>',
        'Sprite Cyber Troll'
      );
    },
    knight: function (size) {
      return svgWrap('0 0 16 16', size || 48,
        '<rect x="5" y="2" width="6" height="2" fill="#F59E0B"/>' +
        '<rect x="4" y="4" width="8" height="6" fill="#2563EB"/>' +
        '<rect x="5" y="5" width="6" height="3" fill="#FFF8E7"/>' +
        '<rect x="6" y="6" width="1" height="1" fill="#1E1B2E"/>' +
        '<rect x="9" y="6" width="1" height="1" fill="#1E1B2E"/>' +
        '<rect x="3" y="10" width="10" height="4" fill="#1D4ED8"/>' +
        '<rect x="1" y="9" width="3" height="5" fill="#F59E0B"/>',
        'Avatar Ksatria Perisai'
      );
    },
    scout: function (size) {
      return svgWrap('0 0 16 16', size || 48,
        '<rect x="4" y="2" width="8" height="3" fill="#0891B2"/>' +
        '<rect x="4" y="5" width="8" height="5" fill="#FDE68A"/>' +
        '<rect x="5" y="6" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="6" width="2" height="2" fill="#1E1B2E"/>' +
        '<rect x="4" y="10" width="8" height="4" fill="#0E7490"/>' +
        '<rect x="12" y="8" width="2" height="2" fill="#22D3EE"/>',
        'Avatar Pengintai Siber'
      );
    },
    healer: function (size) {
      return svgWrap('0 0 16 16', size || 48,
        '<rect x="4" y="2" width="8" height="3" fill="#10B981"/>' +
        '<rect x="7" y="2" width="2" height="2" fill="#FFF8E7"/>' +
        '<rect x="4" y="5" width="8" height="5" fill="#FDE68A"/>' +
        '<rect x="6" y="6" width="1" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="6" width="1" height="2" fill="#1E1B2E"/>' +
        '<rect x="4" y="10" width="8" height="4" fill="#059669"/>',
        'Avatar Penyembuh Empati'
      );
    },
    mage: function (size) {
      return svgWrap('0 0 16 16', size || 48,
        '<rect x="6" y="1" width="4" height="2" fill="#7C3AED"/>' +
        '<rect x="3" y="3" width="10" height="2" fill="#7C3AED"/>' +
        '<rect x="4" y="5" width="8" height="5" fill="#FDE68A"/>' +
        '<rect x="6" y="6" width="1" height="2" fill="#1E1B2E"/>' +
        '<rect x="9" y="6" width="1" height="2" fill="#1E1B2E"/>' +
        '<rect x="4" y="10" width="8" height="4" fill="#5B21B6"/>' +
        '<rect x="13" y="5" width="2" height="7" fill="#F59E0B"/>',
        'Avatar Penjaga Kata'
      );
    },
    // Ikon pixel media sosial
    instagram: function (size) {
      return svgWrap('0 0 12 12', size || 22,
        '<rect x="1" y="1" width="10" height="10" fill="#E11D48"/>' +
        '<rect x="2" y="2" width="8" height="8" fill="none" stroke="#FFF8E7" stroke-width="1"/>' +
        '<rect x="4" y="4" width="4" height="4" fill="none" stroke="#FFF8E7" stroke-width="1"/>' +
        '<rect x="8" y="3" width="1" height="1" fill="#FFF8E7"/>'
      );
    },
    tiktok: function (size) {
      return svgWrap('0 0 12 12', size || 22,
        '<rect x="1" y="1" width="10" height="10" fill="#1E1B2E"/>' +
        '<rect x="6" y="2" width="2" height="6" fill="#22D3EE"/>' +
        '<rect x="7" y="2" width="2" height="2" fill="#F43F5E"/>' +
        '<rect x="3" y="6" width="4" height="3" fill="#FFF8E7"/>' +
        '<rect x="4" y="7" width="2" height="1" fill="#1E1B2E"/>'
      );
    },
    threads: function (size) {
      return svgWrap('0 0 12 12', size || 22,
        '<rect x="1" y="1" width="10" height="10" fill="#1E1B2E"/>' +
        '<rect x="3" y="3" width="6" height="1" fill="#F59E0B"/>' +
        '<rect x="3" y="4" width="1" height="5" fill="#F59E0B"/>' +
        '<rect x="3" y="8" width="6" height="1" fill="#F59E0B"/>' +
        '<rect x="5" y="5" width="3" height="2" fill="#FFF8E7"/>' +
        '<rect x="8" y="4" width="1" height="3" fill="#F59E0B"/>'
      );
    }
  };

  window.PerisaiSprites = {
    get: function (key, size) {
      var fn = SPRITES[key] || SPRITES.shield;
      return fn(size);
    }
  };

  // 3. Render Shared HUD Header & Footer
  function renderHeader(activePage) {
    var mount = document.getElementById('site-header');
    if (!mount || !window.PERISAI_DATA) return;
    var data = window.PERISAI_DATA;

    var navLinks = data.navItems.map(function (item) {
      var active = item.id === activePage;
      var cls = active
        ? 'bg-[#F59E0B] text-[#1E1B2E] border-2 border-[#FFF8E7]'
        : 'text-[#FFF8E7] hover:bg-[#2E2947] border-2 border-transparent';
      var marker = active ? '<span aria-hidden="true">▶</span>' : '<span class="text-[#F59E0B]" aria-hidden="true">' + item.stage + '</span>';
      return '<a href="' + item.href + '" data-sfx="click" class="font-pixel text-xs px-2.5 py-1.5 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ' + cls + '"' + (active ? ' aria-current="page"' : '') + '>' + marker + '<span>' + item.label + '</span></a>';
    }).join('');

    var mobileLinks = data.navItems.map(function (item) {
      var active = item.id === activePage;
      var cls = active ? 'bg-[#F59E0B] text-[#1E1B2E]' : 'bg-[#2E2947] text-[#FFF8E7]';
      return '<a href="' + item.href + '" data-sfx="click" class="font-pixel text-sm px-3 py-2.5 border-2 border-[#FFF8E7] flex items-center justify-between ' + cls + '"' + (active ? ' aria-current="page"' : '') + '><span>[' + item.stage + '] ' + item.label + '</span><span>' + (active ? '◀' : '→') + '</span></a>';
    }).join('');

    mount.innerHTML =
      '<div class="bg-[#1E1B2E] text-[#FFF8E7] border-b-4 border-[#1E1B2E] shadow-[0_4px_0_0_#F59E0B]">' +
        '<div class="pixel-container py-3 flex items-center justify-between gap-3">' +
          '<a href="index.html" data-sfx="click" class="flex items-center gap-2.5 text-[#FFF8E7] no-underline group">' +
            SPRITES.shield(32) +
            '<div>' +
              '<span class="font-arcade text-xs sm:text-sm block tracking-wide text-[#F59E0B]">' + data.brand.name + '</span>' +
              '<span class="font-pixel text-[10px] text-[#CBD5E1] hidden sm:block">ANTI-BULLYING QUEST</span>' +
            '</div>' +
          '</a>' +
          '<nav aria-label="Navigasi Utama" class="hidden md:flex items-center gap-1.5">' + navLinks + '</nav>' +
          '<div class="flex items-center gap-2">' +
            '<button id="sfx-toggle-btn" type="button" class="font-pixel text-xs px-2.5 py-1.5 whitespace-nowrap border-2 border-[#FFF8E7] bg-[#2E2947] text-[#FFF8E7] hover:bg-[#F59E0B] hover:text-[#1E1B2E] cursor-pointer" aria-pressed="' + sfxEnabled + '" title="Aktifkan/Matikan Efek Suara 8-bit">' +
              'SFX: ' + (sfxEnabled ? 'ON' : 'OFF') +
            '</button>' +
            '<button id="mobile-menu-btn" type="button" class="md:hidden font-pixel text-xs px-2.5 py-2 border-2 border-[#FFF8E7] bg-[#F59E0B] text-[#1E1B2E] cursor-pointer" aria-expanded="false" aria-controls="mobile-menu-drawer">' +
              'MENU ☰' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div id="mobile-menu-drawer" class="hidden md:hidden border-t-2 border-[#3F3A5E] bg-[#1E1B2E] px-4 py-3">' +
          '<nav aria-label="Navigasi Mobile" class="flex flex-col gap-2">' + mobileLinks + '</nav>' +
        '</div>' +
      '</div>';

    var sfxBtn = document.getElementById('sfx-toggle-btn');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', function () {
        var on = window.PerisaiSFX.toggle();
        sfxBtn.textContent = 'SFX: ' + (on ? 'ON' : 'OFF');
        sfxBtn.setAttribute('aria-pressed', String(on));
      });
    }

    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-menu-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        window.PerisaiSFX.click();
        var isHidden = drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden');
        menuBtn.setAttribute('aria-expanded', String(isHidden));
        menuBtn.textContent = isHidden ? 'TUTUP ✕' : 'MENU ☰';
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount || !window.PERISAI_DATA) return;
    var data = window.PERISAI_DATA;

    var pageLinks = data.navItems.map(function (item) {
      return '<li><a href="' + item.href + '" data-sfx="click" class="font-pixel text-xs text-[#FFF8E7] hover:text-[#F59E0B] underline-offset-4 hover:underline">[' + item.stage + '] ' + item.label + '</a></li>';
    }).join('');

    var socialLinks = data.socials.map(function (s) {
      return '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" data-sfx="click" class="pixel-btn pixel-btn-light text-xs px-3 py-2 justify-start" aria-label="Ikuti ' + s.name + ' Perisai Pixel (' + s.handle + ')">' +
        SPRITES[s.id](20) +
        '<span>' + s.name + ' <span class="text-[#57534E] font-sans font-semibold">(' + s.handle + ')</span></span>' +
      '</a>';
    }).join('');

    mount.innerHTML =
      '<div class="bg-[#1E1B2E] text-[#FFF8E7] border-t-4 border-[#1E1B2E] mt-16">' +
        '<div class="h-2 bg-[#F59E0B]"></div>' +
        '<div class="pixel-container py-10 grid grid-cols-1 md:grid-cols-12 gap-8">' +
          '<div class="md:col-span-5 space-y-3">' +
            '<div class="flex items-center gap-2.5">' +
              SPRITES.shield(28) +
              '<span class="font-arcade text-sm text-[#F59E0B]">' + data.brand.name + '</span>' +
            '</div>' +
            '<p class="text-sm text-[#E2E8F0] leading-relaxed">' + data.brand.tagline + '. Bersama kita ubah penonton pasif menjadi Upstander yang peduli.</p>' +
            '<p class="font-pixel text-xs text-[#F59E0B]">' + data.brand.hashtag + '</p>' +
          '</div>' +
          '<div class="md:col-span-3 space-y-3">' +
            '<h2 class="font-pixel text-xs uppercase text-[#F59E0B]">Peta Halaman</h2>' +
            '<ul class="space-y-2 list-none p-0 m-0">' + pageLinks + '</ul>' +
          '</div>' +
          '<div class="md:col-span-4 space-y-3">' +
            '<h2 class="font-pixel text-xs uppercase text-[#F59E0B]">Ikuti Media Sosial</h2>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2">' + socialLinks + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="border-t-2 border-[#312D4B] py-4">' +
          '<div class="pixel-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#CBD5E1]">' +
            '<span>© ' + data.brand.year + ' Kampanye Perisai Pixel · Web Edukasi Statis Anti-Bullying.</span>' +
            '<span>Butuh bantuan darurat anak? Hubungi resmi <strong class="text-[#F59E0B]">SAPA 129</strong> (WA 08111-129-129).</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var activePage = document.body.getAttribute('data-page') || 'beranda';
    renderHeader(activePage);
    renderFooter();

    document.body.addEventListener('click', function (ev) {
      var target = ev.target.closest('[data-sfx]');
      if (!target) return;
      var kind = target.getAttribute('data-sfx');
      if (window.PerisaiSFX && window.PerisaiSFX[kind]) {
        window.PerisaiSFX[kind]();
      }
    });
  });
})();
