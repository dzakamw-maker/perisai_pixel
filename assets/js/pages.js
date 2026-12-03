// Pengendali interaksi spesifik tiap halaman Perisai Pixel

(function () {
  var PLEDGE_STORAGE_KEY = 'perisai_pledges_v1';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      onDone(Boolean(ok));
    } catch (e) {
      onDone(false);
    }
  }

  // =========================================================
  // HALAMAN 1: BERANDA (index.html)
  // =========================================================
  function initBeranda() {
    var data = window.PERISAI_DATA;
    var sprites = window.PerisaiSprites;

    var npcBox = document.getElementById('hero-npc-sprite');
    var dialogueEl = document.getElementById('hero-dialogue-text');
    var speakerEl = document.getElementById('hero-speaker');
    if (npcBox) npcBox.innerHTML = sprites.get('knight', 52);

    var typeTimer = null;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function showDialogue(key) {
      var entry = data.dialogues[key] || data.dialogues.intro;
      if (speakerEl) speakerEl.textContent = entry.speaker;
      if (!dialogueEl) return;

      if (typeTimer) clearInterval(typeTimer);
      if (reducedMotion) {
        dialogueEl.textContent = entry.text;
        return;
      }

      dialogueEl.textContent = '';
      var idx = 0;
      typeTimer = setInterval(function () {
        idx += 1;
        dialogueEl.textContent = entry.text.slice(0, idx);
        if (idx >= entry.text.length) {
          clearInterval(typeTimer);
          typeTimer = null;
        }
      }, 16);
    }

    showDialogue('intro');

    document.querySelectorAll('.dialogue-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.dialogue-btn').forEach(function (b) {
          b.classList.remove('bg-[#F59E0B]', 'text-[#1E1B2E]');
          b.classList.add('bg-[#2E2947]', 'text-[#FFF8E7]');
        });
        btn.classList.remove('bg-[#2E2947]', 'text-[#FFF8E7]');
        btn.classList.add('bg-[#F59E0B]', 'text-[#1E1B2E]');
        showDialogue(btn.getAttribute('data-dialogue'));
      });
    });

    // Arena Preview
    var knightSlot = document.getElementById('hero-arena-knight');
    var monsterSlot = document.getElementById('hero-arena-monster');
    var monsterName = document.getElementById('hero-arena-monster-name');
    var hpLabel = document.getElementById('hero-hp-label');
    var hpFill = document.getElementById('hero-hp-fill');
    var statusLabel = document.getElementById('hero-arena-status');
    var badgeLabel = document.getElementById('hero-shield-badge');

    if (knightSlot) knightSlot.innerHTML = sprites.get('knight', 56);

    var monsterKeys = ['cyber', 'verbal', 'sosial', 'fisik'];
    var monsterIdx = 0;
    var shieldHp = 80;

    function renderArena() {
      var m = data.monsters.find(function (item) { return item.id === monsterKeys[monsterIdx]; }) || data.monsters[0];
      if (monsterSlot) monsterSlot.innerHTML = sprites.get(m.id, 56);
      if (monsterName) monsterName.textContent = m.name.toUpperCase();
      if (hpLabel) hpLabel.textContent = shieldHp + ' / 100 HP';
      if (hpFill) hpFill.style.width = shieldHp + '%';
    }
    renderArena();

    var boostBtn = document.getElementById('hero-boost-btn');
    if (boostBtn) {
      boostBtn.addEventListener('click', function () {
        shieldHp = shieldHp >= 100 ? 75 : Math.min(100, shieldHp + 15);
        window.PerisaiSFX.success();
        if (statusLabel) statusLabel.textContent = shieldHp === 100 ? 'PERISAI PENUH!' : 'Empati +15!';
        if (badgeLabel) badgeLabel.textContent = shieldHp === 100 ? 'MAX SHIELD ★' : 'SHIELD AKTIF';
        renderArena();
      });
    }

    var swapBtn = document.getElementById('hero-swap-btn');
    if (swapBtn) {
      swapBtn.addEventListener('click', function () {
        monsterIdx = (monsterIdx + 1) % monsterKeys.length;
        window.PerisaiSFX.select();
        if (statusLabel) statusLabel.textContent = 'Analisis Lawan...';
        renderArena();
      });
    }

    // Fakta vs Mitos Cards
    var mythGrid = document.getElementById('myth-grid');
    if (mythGrid) {
      mythGrid.innerHTML = data.myths.map(function (item) {
        return '<button type="button" data-myth-id="' + item.id + '" aria-expanded="false" class="myth-card pixel-box p-5 text-left bg-[#FFFDF7] pixel-card-interactive space-y-3 w-full">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="font-pixel text-xs px-2 py-0.5 bg-[#FFE4E6] text-[#9F1239] border-2 border-[#1E1B2E] myth-badge">' + item.tag + '</span>' +
            '<span class="font-pixel text-xs text-[#2563EB] myth-hint">Klik untuk cek fakta →</span>' +
          '</div>' +
          '<p class="font-bold text-base text-[#1E1B2E]">' + escapeHtml(item.myth) + '</p>' +
          '<div class="myth-answer hidden pt-3 border-t-2 border-dashed border-[#CBD5E1] text-sm text-[#1E1B2E] bg-[#ECFDF5] p-3 border-2 border-[#1E1B2E]">' +
            '<strong class="font-pixel text-xs text-[#065F46] block mb-1">FAKTA SEBENARNYA:</strong>' +
            escapeHtml(item.fact) +
          '</div>' +
        '</button>';
      }).join('');

      mythGrid.querySelectorAll('.myth-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var ans = card.querySelector('.myth-answer');
          var hint = card.querySelector('.myth-hint');
          var badge = card.querySelector('.myth-badge');
          var open = card.getAttribute('aria-expanded') === 'true';
          card.setAttribute('aria-expanded', String(!open));
          ans.classList.toggle('hidden');
          window.PerisaiSFX.select();
          if (!open) {
            hint.textContent = 'Terbuka ✓';
            badge.className = 'font-pixel text-xs px-2 py-0.5 bg-[#ECFDF5] text-[#065F46] border-2 border-[#1E1B2E] myth-badge';
          } else {
            hint.textContent = 'Klik untuk cek fakta →';
            badge.className = 'font-pixel text-xs px-2 py-0.5 bg-[#FFE4E6] text-[#9F1239] border-2 border-[#1E1B2E] myth-badge';
          }
        });
      });
    }
  }

  // =========================================================
  // HALAMAN 2: EDUKASI / MONSTERPEDIA (edukasi.html)
  // =========================================================
  function initEdukasi() {
    var data = window.PERISAI_DATA;
    var sprites = window.PerisaiSprites;
    var cardsEl = document.getElementById('monster-cards');
    var detailEl = document.getElementById('monster-detail');
    if (!cardsEl || !detailEl) return;

    var currentFilter = 'all';
    var activeId = data.monsters[0].id;

    function renderDetail(monster) {
      detailEl.innerHTML =
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#1E1B2E] pb-4">' +
          '<div class="flex items-center gap-4">' +
            '<div class="bg-[#1E1B2E] p-3 border-4 border-[#1E1B2E] shrink-0">' + sprites.get(monster.id, 72) + '</div>' +
            '<div>' +
              '<span class="font-pixel text-xs px-2 py-0.5 border-2 border-[#1E1B2E] inline-block" style="background:' + monster.badgeBg + ';color:' + monster.badgeText + ';">' + escapeHtml(monster.category) + '</span>' +
              '<h3 class="font-arcade text-lg sm:text-xl text-[#1E1B2E] mt-1.5">' + escapeHtml(monster.name) + '</h3>' +
            '</div>' +
          '</div>' +
          '<div class="sm:w-44 space-y-1">' +
            '<div class="flex justify-between font-pixel text-xs"><span>TINGKAT RISIKO</span><span>' + monster.threat + '/100</span></div>' +
            '<div class="pixel-bar-track"><div class="pixel-bar-fill" style="width:' + monster.threat + '%;background:' + monster.barColor + ';"></div></div>' +
          '</div>' +
        '</div>' +
        '<p class="text-sm sm:text-base text-[#1E1B2E] font-medium">' + escapeHtml(monster.summary) + '</p>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<div class="pixel-box-sm p-4 bg-[#FFF1F2] space-y-2">' +
            '<h4 class="font-pixel text-xs font-bold text-[#9F1239]">SERANGAN KHAS (CONTOH)</h4>' +
            '<ul class="text-sm space-y-1.5 pl-4 m-0 list-disc text-[#1E1B2E]">' +
              monster.attacks.map(function (a) { return '<li>' + escapeHtml(a) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="pixel-box-sm p-4 bg-[#FEF3C7] space-y-2">' +
            '<h4 class="font-pixel text-xs font-bold text-[#92400E]">TANDA PERINGATAN PADA KORBAN</h4>' +
            '<ul class="text-sm space-y-1.5 pl-4 m-0 list-disc text-[#1E1B2E]">' +
              monster.signs.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="pixel-box-sm p-4 bg-[#EFF6FF]">' +
          '<h4 class="font-pixel text-xs font-bold text-[#1E40AF] mb-1">DAMPAK JANGKA PANJANG</h4>' +
          '<p class="text-sm text-[#1E1B2E]">' + escapeHtml(monster.impact) + '</p>' +
        '</div>' +
        '<div class="pixel-box-emerald p-4 space-y-2">' +
          '<h4 class="font-pixel text-xs font-bold text-[#065F46]">★ JURUS COUNTER (CARA MENGHADAPI)</h4>' +
          '<p class="text-sm text-[#1E1B2E] font-medium">' + escapeHtml(monster.counter) + '</p>' +
        '</div>';
    }

    function renderList() {
      var list = currentFilter === 'all'
        ? data.monsters
        : data.monsters.filter(function (m) { return m.id === currentFilter; });

      if (!list.some(function (m) { return m.id === activeId; }) && list.length > 0) {
        activeId = list[0].id;
      }

      cardsEl.innerHTML = list.map(function (m) {
        var isActive = m.id === activeId;
        return '<button type="button" data-monster-id="' + m.id + '" class="monster-card pixel-box p-4 text-left flex items-center gap-4 w-full pixel-card-interactive ' + (isActive ? 'is-active' : 'bg-[#FFFDF7]') + '">' +
          '<div class="bg-[#1E1B2E] p-2 border-2 border-[#1E1B2E] shrink-0">' + sprites.get(m.id, 48) + '</div>' +
          '<div class="min-w-0 flex-1 space-y-1">' +
            '<span class="font-pixel text-[11px] px-2 py-0.5 border border-[#1E1B2E] inline-block" style="background:' + m.badgeBg + ';color:' + m.badgeText + ';">' + escapeHtml(m.category) + '</span>' +
            '<h3 class="font-pixel text-base font-bold text-[#1E1B2E]">' + escapeHtml(m.name) + '</h3>' +
            '<div class="pixel-bar-track h-2.5"><div class="pixel-bar-fill" style="width:' + m.threat + '%;background:' + m.barColor + ';"></div></div>' +
          '</div>' +
          '<span class="font-pixel text-sm text-[#1E1B2E]" aria-hidden="true">' + (isActive ? '▶' : '+') + '</span>' +
        '</button>';
      }).join('');

      cardsEl.querySelectorAll('.monster-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeId = btn.getAttribute('data-monster-id');
          window.PerisaiSFX.select();
          renderList();
        });
      });

      var selected = data.monsters.find(function (m) { return m.id === activeId; }) || data.monsters[0];
      renderDetail(selected);
    }

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('pixel-btn-primary');
          b.classList.add('pixel-btn-light');
        });
        btn.classList.remove('pixel-btn-light');
        btn.classList.add('pixel-btn-primary');
        renderList();
      });
    });

    renderList();

    // Role Tabs
    var roleTabs = document.getElementById('role-tabs');
    var roleDetail = document.getElementById('role-detail');
    if (roleTabs && roleDetail) {
      var activeRoleId = data.roles[0].id;

      function renderRoles() {
        roleTabs.innerHTML = data.roles.map(function (r) {
          var active = r.id === activeRoleId;
          return '<button type="button" data-role-id="' + r.id + '" class="pixel-btn text-xs py-3 px-3 text-left justify-start ' + (active ? 'pixel-btn-primary' : 'pixel-btn-light') + '">' +
            '<span>' + escapeHtml(r.title.split(' ')[0]) + '</span>' +
          '</button>';
        }).join('');

        var role = data.roles.find(function (r) { return r.id === activeRoleId; }) || data.roles[0];
        roleDetail.innerHTML =
          '<div class="space-y-3">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="font-pixel text-xs px-2.5 py-1 text-[#1E1B2E] font-bold" style="background:' + role.color + ';">' + escapeHtml(role.badge) + '</span>' +
              '<h3 class="font-arcade text-sm sm:text-base text-[#FFF8E7]">' + escapeHtml(role.title) + '</h3>' +
            '</div>' +
            '<p class="text-sm sm:text-base text-[#E2E8F0]">' + escapeHtml(role.desc) + '</p>' +
            '<div class="p-3 bg-[#2E2947] border-2 border-[#F59E0B] text-sm text-[#FEF3C7]">' +
              '<strong class="font-pixel text-xs text-[#F59E0B] block mb-1">TIPS AKSI:</strong>' +
              escapeHtml(role.tips) +
            '</div>' +
          '</div>';

        roleTabs.querySelectorAll('button').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeRoleId = btn.getAttribute('data-role-id');
            window.PerisaiSFX.select();
            renderRoles();
          });
        });
      }
      renderRoles();
    }
  }

  // =========================================================
  // HALAMAN 3: AKSI & BANTUAN (aksi.html)
  // =========================================================
  function initAksi() {
    var data = window.PERISAI_DATA;
    var sprites = window.PerisaiSprites;

    // 1. RPG Scenario Quiz
    var arena = document.getElementById('quiz-arena');
    if (arena) {
      var step = 0;
      var shieldScore = 50;
      var bestCount = 0;
      var answeredOption = null;

      function clampScore(val) {
        return Math.max(0, Math.min(100, val));
      }

      function renderQuiz() {
        var scenarios = data.quizScenarios;
        if (step >= scenarios.length) {
          var rank = shieldScore >= 90 ? 'KSATRIA PERISAI EMAS' : (shieldScore >= 60 ? 'UPSTANDER HANDAL' : 'PETUALANG BELAJAR');
          var summaryMsg = shieldScore >= 90
            ? 'Keputusanmu sigap, aman, dan melindungi teman tanpa memicu kekerasan baru!'
            : 'Langkah yang bagus! Terus latih respon asertif dan jangan ragu melibatkan pihak aman.';

          arena.innerHTML =
            '<div class="text-center space-y-5 py-4">' +
              '<div class="inline-block p-3 bg-[#2E2947] border-2 border-[#F59E0B] pixel-float">' + sprites.get('knight', 64) + '</div>' +
              '<div>' +
                '<span class="font-pixel text-xs text-[#F59E0B] block">SIMULASI SELESAI</span>' +
                '<h3 class="font-arcade text-lg sm:text-2xl text-[#FFF8E7] mt-1">' + rank + '</h3>' +
              '</div>' +
              '<div class="max-w-md mx-auto space-y-2">' +
                '<div class="flex justify-between font-pixel text-xs"><span>EMPATHY SHIELD AKHIR</span><span class="text-[#10B981]">' + shieldScore + ' / 100</span></div>' +
                '<div class="pixel-bar-track bg-[#2E2947] border-[#FFF8E7]"><div class="pixel-bar-fill bg-[#10B981]" style="width:' + shieldScore + '%;"></div></div>' +
                '<p class="text-xs font-pixel text-[#CBD5E1]">Pilihan Upstander tepat: ' + bestCount + ' dari ' + scenarios.length + ' babak</p>' +
              '</div>' +
              '<p class="text-sm sm:text-base text-[#E2E8F0] max-w-xl mx-auto">' + summaryMsg + '</p>' +
              '<div class="flex flex-wrap justify-center gap-3">' +
                '<button id="quiz-restart-btn" type="button" class="pixel-btn pixel-btn-primary text-xs sm:text-sm">↻ Ulangi Simulasi</button>' +
                '<a href="komunitas.html" data-sfx="success" class="pixel-btn pixel-btn-emerald text-xs sm:text-sm">Tulis Janji di Babak 04 →</a>' +
              '</div>' +
            '</div>';

          document.getElementById('quiz-restart-btn').addEventListener('click', function () {
            step = 0;
            shieldScore = 50;
            bestCount = 0;
            answeredOption = null;
            window.PerisaiSFX.click();
            renderQuiz();
          });
          return;
        }

        var sc = scenarios[step];
        var optionsHtml = sc.options.map(function (opt, idx) {
          var cls = 'bg-[#2E2947] text-[#FFF8E7] border-[#FFF8E7] hover:bg-[#3F3A5E]';
          if (answeredOption !== null) {
            if (opt.isBest) {
              cls = 'bg-[#065F46] text-[#FFF8E7] border-[#10B981]';
            } else if (answeredOption === idx) {
              cls = 'bg-[#9F1239] text-[#FFF8E7] border-[#FB7185]';
            } else {
              cls = 'bg-[#242038] text-[#94A3B8] border-[#475569]';
            }
          }
          return '<button type="button" data-opt-idx="' + idx + '" ' + (answeredOption !== null ? 'disabled' : '') + ' class="quiz-opt w-full text-left p-3.5 border-2 font-sans text-sm sm:text-base flex items-start gap-3 transition-colors ' + cls + ' ' + (answeredOption === null ? 'cursor-pointer' : 'cursor-default') + '">' +
            '<span class="font-pixel text-xs px-2 py-1 bg-[#F59E0B] text-[#1E1B2E] shrink-0">[' + opt.key + ']</span>' +
            '<span>' + escapeHtml(opt.label) + '</span>' +
          '</button>';
        }).join('');

        var feedbackHtml = '';
        if (answeredOption !== null) {
          var chosen = sc.options[answeredOption];
          var deltaTxt = chosen.delta > 0 ? ('+' + chosen.delta + ' Shield') : (chosen.delta + ' Shield');
          feedbackHtml =
            '<div class="p-4 border-2 ' + (chosen.isBest ? 'border-[#10B981] bg-[#064E3B]' : 'border-[#F59E0B] bg-[#3B2618]') + ' space-y-2">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="font-pixel text-xs font-bold text-[#F59E0B]">' + (chosen.isBest ? '✓ AKSI TEPAT!' : '! PERLU PERTIMBANGAN') + '</span>' +
                '<span class="font-pixel text-xs text-[#FFF8E7]">' + deltaTxt + '</span>' +
              '</div>' +
              '<p class="text-sm text-[#FFF8E7]">' + escapeHtml(chosen.feedback) + '</p>' +
              '<button id="quiz-next-btn" type="button" class="pixel-btn pixel-btn-primary text-xs mt-1">' +
                (step === scenarios.length - 1 ? 'Lihat Hasil Akhir →' : 'Lanjut Stage Berikutnya →') +
              '</button>' +
            '</div>';
        }

        arena.innerHTML =
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#3F3A5E] pb-3">' +
            '<span class="font-pixel text-xs text-[#F59E0B]">' + escapeHtml(sc.location) + ' (' + (step + 1) + '/' + scenarios.length + ')</span>' +
            '<div class="sm:w-56 space-y-1">' +
              '<div class="flex justify-between font-pixel text-[11px]"><span>EMPATHY SHIELD</span><span class="text-[#10B981]">' + shieldScore + '/100</span></div>' +
              '<div class="pixel-bar-track bg-[#2E2947] border-[#FFF8E7] h-3"><div class="pixel-bar-fill bg-[#10B981]" style="width:' + shieldScore + '%;"></div></div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-[#2E2947] p-4 border-2 border-[#FFF8E7]">' +
            '<div class="shrink-0 bg-[#1E1B2E] p-2 border-2 border-[#FFF8E7]">' + sprites.get(sc.monsterId, 52) + '</div>' +
            '<p class="text-sm sm:text-base text-[#FFF8E7] font-medium">' + escapeHtml(sc.prompt) + '</p>' +
          '</div>' +
          '<div class="space-y-2.5">' + optionsHtml + '</div>' +
          feedbackHtml;

        if (answeredOption === null) {
          arena.querySelectorAll('.quiz-opt').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var idx = Number(btn.getAttribute('data-opt-idx'));
              answeredOption = idx;
              var chosen = sc.options[idx];
              shieldScore = clampScore(shieldScore + chosen.delta);
              if (chosen.isBest) {
                bestCount += 1;
                window.PerisaiSFX.success();
              } else {
                window.PerisaiSFX.alert();
              }
              renderQuiz();
            });
          });
        } else {
          var nextBtn = document.getElementById('quiz-next-btn');
          if (nextBtn) {
            nextBtn.addEventListener('click', function () {
              step += 1;
              answeredOption = null;
              window.PerisaiSFX.click();
              renderQuiz();
            });
          }
        }
      }

      renderQuiz();
    }

    // 2. Panduan Equip Shield Tabs
    var guideContent = document.getElementById('guide-content');
    var activeGuide = 'korban';

    function renderGuide() {
      var guide = data.actionGuides[activeGuide];
      if (!guideContent || !guide) return;
      guideContent.innerHTML =
        '<h3 class="font-arcade text-base sm:text-lg text-[#1E1B2E]">' + escapeHtml(guide.title) + '</h3>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          guide.steps.map(function (st) {
            return '<div class="pixel-box-sm p-4 bg-[#FFF8E7] space-y-1.5">' +
              '<span class="font-arcade text-xs px-2 py-0.5 bg-[#1E1B2E] text-[#F59E0B] inline-block">LANGKAH ' + st.num + '</span>' +
              '<h4 class="font-pixel text-sm font-bold text-[#1E1B2E] pt-1">' + escapeHtml(st.head) + '</h4>' +
              '<p class="text-sm text-[#44403C]">' + escapeHtml(st.body) + '</p>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    document.querySelectorAll('.guide-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeGuide = tab.getAttribute('data-guide');
        document.querySelectorAll('.guide-tab').forEach(function (t) {
          t.classList.remove('pixel-btn-primary');
          t.classList.add('pixel-btn-light');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.remove('pixel-btn-light');
        tab.classList.add('pixel-btn-primary');
        tab.setAttribute('aria-selected', 'true');
        renderGuide();
      });
    });
    renderGuide();

    // 3. Generator Draf Laporan Aman
    var repRole = document.getElementById('rep-role');
    var repType = document.getElementById('rep-type');
    var repTarget = document.getElementById('rep-target');
    var repWhen = document.getElementById('rep-when');
    var repStory = document.getElementById('rep-story');
    var repEvidence = document.getElementById('rep-evidence');
    var repOutput = document.getElementById('rep-output');
    var repStatus = document.getElementById('rep-copy-status');

    function buildDraft() {
      if (!repOutput) return;
      var role = repRole ? repRole.value : '';
      var type = repType ? repType.value : '';
      var target = repTarget ? repTarget.value : 'Guru BK / Wali Kelas';
      var when = (repWhen && repWhen.value.trim()) ? repWhen.value.trim() : '[isi tanggal, jam, dan lokasi/platform]';
      var story = (repStory && repStory.value.trim()) ? repStory.value.trim() : '[ceritakan singkat kejadian yang dialami atau dilihat]';
      var evidence = (repEvidence && repEvidence.value.trim()) ? repEvidence.value.trim() : '[screenshot / foto / nama saksi jika ada]';

      repOutput.value =
        'Halo ' + target + ',\n' +
        'Saya ingin menyampaikan laporan terkait dugaan perundungan (' + type + ').\n\n' +
        '• Posisi Pelapor: ' + role + '\n' +
        '• Waktu & Tempat/Platform: ' + when + '\n' +
        '• Kronologi Singkat: ' + story + '\n' +
        '• Bukti Tersimpan: ' + evidence + '\n\n' +
        'Mohon bantuannya untuk tindak lanjut yang aman dan menjaga kerahasiaan identitas pelapor. Terima kasih.';
    }

    [repRole, repType, repTarget, repWhen, repStory, repEvidence].forEach(function (el) {
      if (el) el.addEventListener('input', buildDraft);
      if (el) el.addEventListener('change', buildDraft);
    });
    buildDraft();

    var copyBtn = document.getElementById('rep-copy-btn');
    if (copyBtn && repOutput) {
      copyBtn.addEventListener('click', function () {
        copyText(repOutput.value, function (ok) {
          if (ok) {
            window.PerisaiSFX.success();
            if (repStatus) repStatus.textContent = '✓ Draf berhasil disalin!';
          } else {
            window.PerisaiSFX.alert();
            if (repStatus) repStatus.textContent = 'Pilih teks lalu tekan Ctrl+C.';
          }
        });
      });
    }

    var resetBtn = document.getElementById('rep-reset-btn');
    var reportForm = document.getElementById('report-form');
    if (resetBtn && reportForm) {
      resetBtn.addEventListener('click', function () {
        reportForm.reset();
        if (repStatus) repStatus.textContent = '';
        buildDraft();
      });
    }
  }

  // =========================================================
  // HALAMAN 4: KOMUNITAS & MEDSOS (komunitas.html)
  // =========================================================
  function initKomunitas() {
    var data = window.PERISAI_DATA;
    var sprites = window.PerisaiSprites;

    var picker = document.getElementById('pledge-avatar-picker');
    var presetsEl = document.getElementById('pledge-presets');
    var nameInput = document.getElementById('pledge-name');
    var groupInput = document.getElementById('pledge-group');
    var textInput = document.getElementById('pledge-text');
    var charCount = document.getElementById('pledge-char-count');
    var previewEl = document.getElementById('pledge-live-preview');
    var wallEl = document.getElementById('pledge-wall');
    var totalEl = document.getElementById('pledge-total-count');
    var feedbackEl = document.getElementById('pledge-feedback');
    var selectedAvatar = data.pledgeAvatars[0].id;

    function loadLocalPledges() {
      try {
        var raw = localStorage.getItem(PLEDGE_STORAGE_KEY);
        if (!raw) return [];
        var parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }

    function saveLocalPledges(list) {
      try { localStorage.setItem(PLEDGE_STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
    }

    function renderCardHtml(entry, isUser) {
      var avMeta = data.pledgeAvatars.find(function (a) { return a.id === entry.avatar; }) || data.pledgeAvatars[0];
      return '<article class="pixel-box p-4 space-y-3 ' + (isUser ? 'bg-[#ECFDF5]' : 'bg-[#FFFDF7]') + '">' +
        '<div class="flex items-center gap-3">' +
          '<div class="bg-[#1E1B2E] p-1.5 border-2 border-[#1E1B2E] shrink-0">' + sprites.get(avMeta.id, 40) + '</div>' +
          '<div class="min-w-0 flex-1">' +
            '<h3 class="font-pixel text-sm font-bold text-[#1E1B2E] truncate">' + escapeHtml(entry.name) + '</h3>' +
            '<p class="font-pixel text-[11px] text-[#57534E] truncate">' + escapeHtml(entry.group || avMeta.role) + '</p>' +
          '</div>' +
          '<span class="font-pixel text-[10px] px-2 py-0.5 border border-[#1E1B2E] ' + (isUser ? 'bg-[#10B981] text-[#1E1B2E]' : 'bg-[#FEF3C7] text-[#1E1B2E]') + '">' + escapeHtml(entry.date) + '</span>' +
        '</div>' +
        '<p class="text-sm text-[#1E1B2E] leading-relaxed">"' + escapeHtml(entry.text) + '"</p>' +
      '</article>';
    }

    function updatePreview() {
      var name = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Nama Kamu';
      var group = (groupInput && groupInput.value.trim()) ? groupInput.value.trim() : 'Pelajar Upstander';
      var txt = (textInput && textInput.value.trim()) ? textInput.value.trim() : 'Saya siap menjadi Perisai dan menjaga ruang aman bebas bullying.';
      if (charCount && textInput) charCount.textContent = textInput.value.length + ' / 160';
      if (previewEl) {
        previewEl.innerHTML = renderCardHtml({
          name: name,
          group: group,
          avatar: selectedAvatar,
          text: txt,
          date: 'Pratinjau'
        }, true);
      }
    }

    function renderAvatars() {
      if (!picker) return;
      picker.innerHTML = data.pledgeAvatars.map(function (av) {
        var active = av.id === selectedAvatar;
        return '<button type="button" role="radio" aria-checked="' + active + '" data-av-id="' + av.id + '" class="pixel-box-sm p-2.5 flex flex-col items-center gap-1.5 text-center cursor-pointer ' + (active ? 'bg-[#FEF3C7] border-[#2563EB]' : 'bg-[#FFFDF7]') + '">' +
          '<div class="bg-[#1E1B2E] p-1.5">' + sprites.get(av.id, 36) + '</div>' +
          '<span class="font-pixel text-[11px] font-bold text-[#1E1B2E]">' + escapeHtml(av.name) + '</span>' +
        '</button>';
      }).join('');

      picker.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedAvatar = btn.getAttribute('data-av-id');
          window.PerisaiSFX.select();
          renderAvatars();
          updatePreview();
        });
      });
    }

    if (presetsEl) {
      presetsEl.innerHTML = data.pledgePresets.map(function (preset, idx) {
        return '<button type="button" data-preset-idx="' + idx + '" class="font-pixel text-[11px] px-2.5 py-1.5 bg-[#EFF6FF] hover:bg-[#FEF3C7] border-2 border-[#1E1B2E] text-[#1E1B2E] cursor-pointer text-left">Preset #' + (idx + 1) + '</button>';
      }).join('');

      presetsEl.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-preset-idx'));
          if (textInput) {
            textInput.value = data.pledgePresets[idx] || '';
            window.PerisaiSFX.click();
            updatePreview();
          }
        });
      });
    }

    function renderWall() {
      var local = loadLocalPledges();
      var combined = local.map(function (p) { return { entry: p, isUser: true }; })
        .concat(data.defaultPledges.map(function (p) { return { entry: p, isUser: false }; }));
      if (totalEl) totalEl.textContent = String(combined.length);
      if (wallEl) {
        wallEl.innerHTML = combined.map(function (item) {
          return renderCardHtml(item.entry, item.isUser);
        }).join('');
      }
    }

    [nameInput, groupInput, textInput].forEach(function (el) {
      if (el) el.addEventListener('input', updatePreview);
    });

    var pledgeForm = document.getElementById('pledge-form');
    if (pledgeForm) {
      pledgeForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var name = nameInput ? nameInput.value.trim() : '';
        var group = groupInput ? groupInput.value.trim() : '';
        var text = textInput ? textInput.value.trim() : '';
        if (!name || !text) return;

        var now = new Date();
        var dateLabel = now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear();
        var list = loadLocalPledges();
        list.unshift({
          id: 'u-' + Date.now(),
          name: name,
          group: group,
          avatar: selectedAvatar,
          text: text,
          date: dateLabel
        });
        saveLocalPledges(list.slice(0, 24));
        window.PerisaiSFX.success();
        if (feedbackEl) feedbackEl.textContent = '✓ Janji kamu sudah dipasang di Dinding Komitmen!';
        pledgeForm.reset();
        updatePreview();
        renderWall();
      });
    }

    var shareCopyBtn = document.getElementById('pledge-copy-share');
    if (shareCopyBtn) {
      shareCopyBtn.addEventListener('click', function () {
        var txt = (textInput && textInput.value.trim()) ? textInput.value.trim() : data.pledgePresets[0];
        var payload = 'Aku bergabung jadi Upstander di Perisai Pixel! "' + txt + '" — Yuk ikutan di @perisaipixel.id #PerisaiPixel #LawanBullying';
        copyText(payload, function (ok) {
          if (ok) {
            window.PerisaiSFX.success();
            if (feedbackEl) feedbackEl.textContent = '✓ Teks kampanye disalin! Siap ditempel ke IG, TikTok, atau Threads.';
          } else {
            window.PerisaiSFX.alert();
          }
        });
      });
    }

    var clearBtn = document.getElementById('pledge-clear-local');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        saveLocalPledges([]);
        window.PerisaiSFX.click();
        if (feedbackEl) feedbackEl.textContent = 'Janji lokal di browser ini telah dibersihkan.';
        renderWall();
      });
    }

    renderAvatars();
    updatePreview();
    renderWall();

    // Hub Media Sosial (IG, TikTok, Threads)
    var socialGrid = document.getElementById('social-cards-grid');
    if (socialGrid) {
      socialGrid.innerHTML = data.socials.map(function (s) {
        return '<article class="pixel-box p-5 flex flex-col justify-between gap-4 bg-[#FFFDF7] pixel-card-interactive">' +
          '<div class="space-y-3">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<div class="p-2 border-2 border-[#1E1B2E]" style="background:' + s.bg + ';">' + sprites.get(s.id, 32) + '</div>' +
              '<span class="font-arcade text-[10px] px-2 py-1 border-2 border-[#1E1B2E] text-[#FFF8E7]" style="background:' + s.accent + ';">' + escapeHtml(s.short) + '</span>' +
            '</div>' +
            '<div>' +
              '<h3 class="font-pixel text-base font-bold text-[#1E1B2E]">' + escapeHtml(s.name) + '</h3>' +
              '<p class="font-pixel text-xs font-bold" style="color:' + s.accent + ';">' + escapeHtml(s.handle) + '</p>' +
            '</div>' +
            '<span class="font-pixel text-[11px] px-2 py-0.5 bg-[#FEF3C7] border border-[#1E1B2E] inline-block text-[#1E1B2E]">' + escapeHtml(s.focus) + '</span>' +
            '<p class="text-sm text-[#44403C]">' + escapeHtml(s.desc) + '</p>' +
          '</div>' +
          '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" data-sfx="select" class="pixel-btn pixel-btn-primary text-xs w-full">' +
            'Buka ' + escapeHtml(s.name) + ' →' +
          '</a>' +
        '</article>';
      }).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page === 'beranda') initBeranda();
    else if (page === 'edukasi') initEdukasi();
    else if (page === 'aksi') initAksi();
    else if (page === 'komunitas') initKomunitas();
  });
})();
