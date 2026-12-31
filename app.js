// ==========================================================================
// Petualangan Mengenal Pandawa Lima — Logika Game, Audio & Interaksi
// ==========================================================================

(() => {
  const state = {
    currentSlide: 1,
    visitedSlides: new Set([1]),
    navHistory: [],
    sfxEnabled: true,
    musicEnabled: true,
    isSpeaking: false,

    // Slide 4: Apersepsi
    apersepsiAnswer: null,
    // Slide 5: Tujuan Pembelajaran
    revealedTujuanCount: 1,
    // Slide 6: Mengenal Wayang
    activeWayangPart: "wayang",
    // Slide 7: Mengenal Pandawa Lima
    selectedHeroCard: "yudistira",
    // Slide 8: Silsilah Keluarga
    highlightedParent: "pandu",
    // Slides 9-13: Pertanyaan tokoh & kuda Nakula
    charFeedback: {},
    nakulaHorseShown: false,
    // Slide 14: Mini match
    miniMatchHero: null,
    miniMatchResult: null,
    // Slide 15: Kisah Perjalanan (Mode Cerita & Susun Urutan)
    storyTab: "read",
    storyChapter: 1,
    storyPool: [],
    storyPlaced: [],
    storyFeedback: null,
    // Slide 16: Nilai-Nilai Keteladanan
    activeNilai: "kejujuran",
    pledgedNilai: null,
    // Slide 17: Ayo Bermain (Pasangkan Tokoh & Sifat)
    matchSelectedHero: null,
    matchAssignments: {},
    matchTraitsOrder: [],
    matchFeedback: null,
    // Slide 18 & 19: Evaluasi Kuis & Refleksi
    quizIndex: 0,
    quizSelected: Array(PANDAWA_DATA.quizQuestions.length).fill(null),
    quizSubmitted: Array(PANDAWA_DATA.quizQuestions.length).fill(false),
    reflections: { r1: "", r2: "", r3: "" },
    // Slide 20: Anggota kelompok
    members: [...PANDAWA_DATA.kelompok7Members]
  };

  // DOM References
  const stage = document.getElementById("stageContainer");
  const topHud = document.getElementById("topHud");
  const bottomNav = document.getElementById("bottomNav");
  const bgScrim = document.getElementById("bgScrim");
  const slideBadge = document.getElementById("slideBadge");
  const hudSlideTitle = document.getElementById("hudSlideTitle");
  const progressDots = document.getElementById("progressDots");
  const btnHome = document.getElementById("btnHome");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnNarration = document.getElementById("btnNarration");
  const narrationIcon = document.getElementById("narrationIcon");
  const narrationLabel = document.getElementById("narrationLabel");
  const btnMusic = document.getElementById("btnMusic");
  const musicLabel = document.getElementById("musicLabel");
  const btnSfx = document.getElementById("btnSfx");
  const sfxIcon = document.getElementById("sfxIcon");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  // ========================================================================
  // Audio Engine (MP3 Backsound per Materi + Web Audio SFX + Web Speech API)
  // ========================================================================
  let audioCtx = null;
  const bgmAudio = new Audio();
  bgmAudio.loop = true;
  const BGM_VOLUME_NORMAL = 0.08;
  const BGM_VOLUME_DUCKED = 0.02;
  bgmAudio.volume = BGM_VOLUME_NORMAL;
  let currentBgmSrc = "";

  bgmAudio.addEventListener("error", () => {
    // Abaikan error pemuatan audio agar tidak mengganggu jalannya game
  });

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.2, type = "sine", gainVal = 0.08, delay = 0) {
    if (!state.sfxEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playSfx(kind) {
    if (!state.sfxEnabled) return;
    if (kind === "click") {
      playTone(587.33, 0.08, "triangle", 0.04);
    } else if (kind === "correct") {
      playTone(523.25, 0.14, "sine", 0.05, 0);
      playTone(659.25, 0.16, "sine", 0.05, 0.1);
      playTone(783.99, 0.24, "sine", 0.06, 0.2);
    } else if (kind === "wrong") {
      playTone(280, 0.16, "sawtooth", 0.03, 0);
      playTone(220, 0.22, "sawtooth", 0.03, 0.14);
    } else if (kind === "win") {
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(f, 0.22, "triangle", 0.05, idx * 0.1);
      });
    }
  }

  function updateMusicBtnUI() {
    if (state.musicEnabled) {
      musicLabel.textContent = "Musik: Hidup";
      btnMusic.classList.add("active-audio");
    } else {
      musicLabel.textContent = "Musik: Mati";
      btnMusic.classList.remove("active-audio");
    }
  }

  function syncBgmForSlide(slideId) {
    updateMusicBtnUI();
    if (!state.musicEnabled) {
      bgmAudio.pause();
      return;
    }
    const targetSrc = (PANDAWA_DATA.bgmBySlide && PANDAWA_DATA.bgmBySlide[slideId]) || "";
    if (!targetSrc) return;

    if (currentBgmSrc !== targetSrc) {
      currentBgmSrc = targetSrc;
      bgmAudio.src = targetSrc;
      bgmAudio.load();
    }
    bgmAudio.volume = state.isSpeaking ? BGM_VOLUME_DUCKED : BGM_VOLUME_NORMAL;
    if (bgmAudio.paused) {
      bgmAudio.play().catch(() => {});
    }
  }

  function toggleMusic() {
    state.musicEnabled = !state.musicEnabled;
    if (state.musicEnabled) {
      syncBgmForSlide(state.currentSlide);
    } else {
      bgmAudio.pause();
      updateMusicBtnUI();
    }
  }

  function stopNarration() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    state.isSpeaking = false;
    bgmAudio.volume = BGM_VOLUME_NORMAL;
    updateNarrationBtn();
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      showModal("<h3>Narasi Audio</h3><p>Browser ini belum mendukung pembacaan suara otomatis, tetapi kamu tetap bisa membaca seluruh materi di layar.</p>");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "id-ID";
    utter.rate = 0.96;
    utter.pitch = 1.04;

    const voices = window.speechSynthesis.getVoices();
    const jvOrIdVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("jv")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("id"));
    if (jvOrIdVoice) utter.voice = jvOrIdVoice;

    utter.onstart = () => {
      state.isSpeaking = true;
      bgmAudio.volume = BGM_VOLUME_DUCKED;
      updateNarrationBtn();
    };
    utter.onend = () => {
      state.isSpeaking = false;
      bgmAudio.volume = BGM_VOLUME_NORMAL;
      updateNarrationBtn();
    };
    utter.onerror = () => {
      state.isSpeaking = false;
      bgmAudio.volume = BGM_VOLUME_NORMAL;
      updateNarrationBtn();
    };

    window.speechSynthesis.speak(utter);
  }

  function updateNarrationBtn() {
    if (state.isSpeaking) {
      narrationIcon.textContent = "⏹️";
      narrationLabel.textContent = "Hentikan";
      btnNarration.classList.add("active-audio");
    } else {
      narrationIcon.textContent = "🔊";
      narrationLabel.textContent = "Narasi";
      btnNarration.classList.remove("active-audio");
    }
  }

  // ========================================================================
  // Helpers
  // ========================================================================
  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function resetStoryGame() {
    state.storyPool = shuffleArray(PANDAWA_DATA.storyEvents);
    state.storyPlaced = [];
    state.storyFeedback = null;
  }

  function resetMatchingGame() {
    state.matchSelectedHero = null;
    state.matchAssignments = {};
    state.matchFeedback = null;
    state.matchTraitsOrder = shuffleArray(
      PANDAWA_DATA.characters.map((c) => ({
        heroId: c.id,
        label: c.shortTrait
      }))
    );
  }

  function showModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.classList.remove("hidden");
  }

  function hideModal() {
    modalBackdrop.classList.add("hidden");
  }

  function goToSlide(slideId, { isBack = false } = {}) {
    stopNarration();
    playSfx("click");
    const target = Math.max(1, Math.min(20, slideId));

    if (!isBack) {
      if (target === 1 || target === 2) {
        state.navHistory = [];
      } else if (target !== state.currentSlide && state.currentSlide >= 2) {
        const last = state.navHistory[state.navHistory.length - 1];
        if (last !== state.currentSlide) {
          state.navHistory.push(state.currentSlide);
        }
      }
    }

    state.currentSlide = target;
    state.visitedSlides.add(state.currentSlide);

    if (state.currentSlide === 15 && state.storyPool.length === 0 && state.storyPlaced.length === 0) {
      resetStoryGame();
    }
    if (state.currentSlide === 17 && state.matchTraitsOrder.length === 0) {
      resetMatchingGame();
    }

    render();
    syncBgmForSlide(state.currentSlide);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSubnavPills(activeSlide) {
    const items = [
      { id: 4, label: "Apersepsi" },
      { id: 6, label: "Wayang" },
      { id: 7, label: "5 Pandawa" },
      { id: 8, label: "Keluarga" },
      { id: 9, label: "Yudistira" },
      { id: 10, label: "Bima" },
      { id: 11, label: "Arjuna" },
      { id: 12, label: "Nakula" },
      { id: 13, label: "Sadewa" },
      { id: 14, label: "Melengkapi" }
    ];
    return `
      <div class="subnav-pills">
        ${items
          .map(
            (it) =>
              `<button class="subnav-pill ${it.id === activeSlide ? "active" : ""}" data-goto="${it.id}">${it.label}</button>`
          )
          .join("")}
      </div>
    `;
  }

  // ========================================================================
  // Render HUD & Navigation
  // ========================================================================
  function updateChrome() {
    const s = state.currentSlide;
    const meta = PANDAWA_DATA.slidesMeta.find((m) => m.id === s);

    if (s === 1) {
      topHud.classList.add("hidden");
      bottomNav.classList.add("hidden");
      bgScrim.classList.add("cover-mode");
    } else if (s === 2) {
      topHud.classList.remove("hidden");
      bottomNav.classList.add("hidden");
      bgScrim.classList.remove("cover-mode");
    } else {
      topHud.classList.remove("hidden");
      bottomNav.classList.remove("hidden");
      bgScrim.classList.remove("cover-mode");
    }

    slideBadge.textContent = `Halaman ${s} / 20`;
    hudSlideTitle.textContent = meta ? meta.title : "";
    btnPrev.disabled = s <= 1;
    btnNext.disabled = s >= 20;

    progressDots.innerHTML = Array.from({ length: 20 }, (_, i) => {
      const id = i + 1;
      const cls = id === s ? "active" : state.visitedSlides.has(id) ? "visited" : "";
      return `<button class="p-dot ${cls}" data-goto="${id}" title="Halaman ${id}"></button>`;
    }).join("");
  }

  // ========================================================================
  // Slide Renderers (1–20)
  // ========================================================================
  function renderSlide1() {
    stage.innerHTML = `
      <section class="cover-stage">
        <button class="cover-audio-hint" id="btnCoverAudio" title="Dengarkan narasi sambutan">
          🔊 Sambutan
        </button>

        <div class="cover-canvas">
          <img
            class="cover-title-board"
            src="images/01_Papan_Judul_Petualangan_Mengenal_Pandawa_Lima.png"
            alt="Petualangan Mengenal Pandawa Lima"
          />

          <div class="cover-group-wrap">
            <img
              class="cover-group-img"
              src="images/LimaKesatriaCilikNusantara.png"
              alt="Lima Kesatria Cilik Nusantara - Pandawa Lima"
            />
            <div class="cover-names-row">
              ${PANDAWA_DATA.characters
                .map(
                  (c) => `
                <button class="cover-char-name" data-hero-preview="${c.id}" title="Klik untuk menyapa ${c.name}">
                  ${c.name}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="plaque-kelompok">
            <span class="plaque-main">Kelompok 7</span>
          </div>

          <button class="btn-mulai-img" id="btnCoverStart" aria-label="Mulai Petualangan">
            <img class="play-tri" src="images/01_Segitiga_Play.png" alt="" />
            <img class="mulai-word" src="images/05_Teks_Mulai.png" alt="Mulai" />
          </button>
        </div>
      </section>
    `;

    document.getElementById("btnCoverStart").addEventListener("click", () => goToSlide(2));
    document.getElementById("btnCoverAudio").addEventListener("click", () => {
      speakText(PANDAWA_DATA.slidesMeta[0].narration);
    });

    stage.querySelectorAll("[data-hero-preview]").forEach((el) => {
      el.addEventListener("click", () => {
        const hero = PANDAWA_DATA.characters.find((c) => c.id === el.dataset.heroPreview);
        if (!hero) return;
        playSfx("click");
        speakText(`Sugeng rawuh! Aku ${hero.name}. Aku dikenal ${hero.shortTrait}.`);
      });
    });
  }

  function renderSlide2() {
    const visitedCount = state.visitedSlides.size;
    stage.innerHTML = `
      <section class="menu-stage">
        <img class="menu-header-banner" src="images/tombol/00_Header_Menu_Utama.png" alt="Menu Utama" />

        <div class="menu-grid">
          ${PANDAWA_DATA.menuButtons
            .map((btn) => {
              const visited = state.visitedSlides.has(btn.slideId);
              return `
                <button class="menu-img-btn" data-goto="${btn.slideId}" aria-label="${btn.alt}">
                  <img src="${btn.image}" alt="${btn.alt}" />
                  ${visited ? '<span class="menu-visited-badge">✓ Dibuka</span>' : ""}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="menu-quick-strip">
          <span><strong>Progres Belajar:</strong> ${visitedCount} / 20 halaman</span>
          <button class="quick-pill" data-goto="4">🎭 Apersepsi</button>
          <button class="quick-pill" data-goto="6">🏮 Mengenal Wayang</button>
          <button class="quick-pill" data-goto="8">🌳 Silsilah Keluarga</button>
          <button class="quick-pill" data-goto="14">🤝 Saling Melengkapi</button>
        </div>
      </section>
    `;
  }

  function renderSlide3() {
    const items = [
      { icon: "▶️", text: "Tekan tombol MULAI untuk masuk ke menu utama." },
      { icon: "📋", text: "Pilih menu materi yang ingin dipelajari." },
      { icon: "🎭", text: "Tekan gambar tokoh untuk melihat informasi lebih lanjut." },
      { icon: "🔊", text: "Tekan ikon pengeras suara (Narasi) untuk mendengarkan penjelasan." },
      { icon: "⬅️➡️", text: "Gunakan tombol BERIKUTNYA dan KEMBALI untuk berpindah halaman." },
      { icon: "🎮", text: "Kerjakan permainan dan evaluasi setelah mempelajari materi." },
      { icon: "🏠", text: "Tekan tombol BERANDA untuk kembali ke menu utama kapan saja." }
    ];

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">PETUNJUK PENGGUNAAN MEDIA</h1>
            <p class="board-subtitle">Ikuti langkah-langkah berikut agar petualangan belajarmu semakin seru!</p>
          </div>
          <button class="game-btn" id="btnReplayGuideAudio">🔊 Ulangi Narasi</button>
        </div>

        <div class="guide-list">
          ${items
            .map(
              (it) => `
            <div class="guide-item">
              <div class="guide-icon">${it.icon}</div>
              <div>${it.text}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="feedback-banner info">
          💡 <span>Tip: Kamu bisa menekan tombol <strong>Musik</strong> di bilah atas untuk mendengarkan alunan gamelan lembut!</span>
        </div>
      </section>
    `;

    document.getElementById("btnReplayGuideAudio").addEventListener("click", () => {
      speakText(PANDAWA_DATA.slidesMeta[2].narration);
    });
  }

  function renderWayangSvg(activePart) {
    return `
      <div class="wayang-kelir-scene">
        <div class="wayang-kelir-screen ${activePart === "kelir" ? "highlight-kelir" : ""}">
          <div class="wayang-blencong-glow"></div>
          <div class="wayang-figures-row ${activePart === "wayang" ? "highlight-wayang" : ""}">
            <img class="wayang-fig-img" src="images/1.png" alt="Tokoh Wayang 1" />
            <img class="wayang-fig-img" src="images/2.png" alt="Tokoh Wayang 2" />
          </div>
          <div class="wayang-debog"></div>
        </div>

        <div class="wayang-dalang-area ${activePart === "dalang" ? "highlight-dalang" : ""}">
          <img class="wayang-dalang-img" src="images/Dalang.png" alt="Dalang" />
          <div class="wayang-dalang-pill">
            🎭 Dalang (Memainkan &amp; Menggerakkan Wayang)
          </div>
        </div>
      </div>
    `;
  }

  function renderSlide4() {
    const ans = state.apersepsiAnswer;
    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">AYO MENGAMATI!</h1>
            <p class="board-subtitle">Apersepsi sebelum mengenal Pandawa Lima</p>
          </div>
          ${renderSubnavPills(4)}
        </div>

        <div class="two-col">
          <div class="wayang-stage-box">
            ${renderWayangSvg("kelir")}
            <p style="margin:10px 0 0; font-size:0.92rem;">Gambar pagelaran wayang kulit, dhalang, lan kelir</p>
          </div>

          <div class="info-box">
            <p><strong>Gatekna gambar pagelaran wayang ing sisih kiwa!</strong></p>
            <ul class="teladan-list">
              <li>Apa kowe tau ndeleng pagelaran wayang?</li>
              <li>Ing endi kowe tau ndeleng pagelaran kasebut?</li>
              <li>Miturut panemumu, sapa sing ngobahake tokoh-tokoh wayang?</li>
              <li>Apa sing bisa disinaoni saka sawijining crita?</li>
            </ul>

            <div style="margin-top:14px;">
              <p style="margin:0 0 8px; font-weight:800;">Apa kowe tau ndeleng pagelaran wayang?</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="game-btn ${ans === "pernah" ? "green" : ""}" data-apersepsi="pernah">🙋 Tau</button>
                <button class="game-btn secondary ${ans === "belum" ? "green" : ""}" data-apersepsi="belum">👀 Durung tau</button>
              </div>
            </div>

            ${
              ans
                ? `<div class="feedback-banner success">
                    🌟 <span>${
                      ans === "pernah"
                        ? "Apik banget! Kowe wis tau ndeleng pagelaran wayang. Ayo saiki ngenal limang tokoh Pandawa Lima!"
                        : "Ora apa-apa! Dina iki awake dhewe bakal ngenal pagelaran wayang lan crita Pandawa Lima bebarengan."
                    }</span>
                   </div>`
                : ""
            }
          </div>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-apersepsi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSfx("correct");
        state.apersepsiAnswer = btn.dataset.apersepsi;
        renderSlide4();
      });
    });
  }

  function renderSlide5() {
    const count = state.revealedTujuanCount;
    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">CAPAIAN & TUJUAN PEMBELAJARAN</h1>
            <p class="board-subtitle">Klik setiap nomor tujuan untuk membukanya satu per satu</p>
          </div>
          <button class="game-btn secondary" id="btnShowAllTujuan">✨ Tampilkan Semua</button>
        </div>

        <div class="info-box" style="margin-bottom:14px; background:#fff8e1;">
          <h3 style="margin:0 0 6px; color:var(--wood-dark);">📘 Capaian Pembelajaran</h3>
          <p style="margin:0; font-weight:700;">
            Melalui kegiatan menyimak, membaca, mengamati, dan berinteraksi dengan media, siswa belajar memahami informasi dari teks cerita, mengenali tokoh dan peristiwa, serta menyampaikan kembali isi cerita.
          </p>
        </div>

        <h3 style="margin:0 0 8px; color:var(--wood-dark);">🎯 Tujuan Pembelajaran</h3>
        <div class="tujuan-grid">
          ${PANDAWA_DATA.tujuanPembelajaran
            .map((t, idx) => {
              const unlocked = idx < count;
              return `
                <div class="tujuan-card ${unlocked ? "" : "locked"}" data-tujuan-idx="${idx}">
                  <div class="tujuan-num">${idx + 1}</div>
                  <div style="font-size:1.3rem;">${unlocked ? t.icon : "🔒"}</div>
                  <div style="font-weight:700;">
                    ${unlocked ? t.text : "Klik untuk membuka tujuan pembelajaran ke-" + (idx + 1)}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    document.getElementById("btnShowAllTujuan").addEventListener("click", () => {
      playSfx("correct");
      state.revealedTujuanCount = PANDAWA_DATA.tujuanPembelajaran.length;
      renderSlide5();
    });

    stage.querySelectorAll("[data-tujuan-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.tujuanIdx);
        if (idx >= state.revealedTujuanCount) {
          playSfx("click");
          state.revealedTujuanCount = idx + 1;
          renderSlide5();
        }
      });
    });
  }

  function renderSlide6() {
    const active = PANDAWA_DATA.wayangParts.find((p) => p.id === state.activeWayangPart) || PANDAWA_DATA.wayangParts[0];
    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">MENGENAL WAYANG</h1>
            <p class="board-subtitle">Klik bagian pertunjukan wayang untuk melihat penjelasannya</p>
          </div>
          ${renderSubnavPills(6)}
        </div>

        <div class="two-col">
          <div class="info-box">
            <p style="margin-top:0; font-weight:700;">
              <strong>Wayang</strong> minangka salah sawijining seni pagelaran tradhisional Indonesia sing nyritakake lakon liwat tokoh-tokoh wayang.
            </p>
            <p style="font-weight:700;">
              Wayang ora mung kanggo hiburan. Critane uga menehi piwulang urip, kayata <strong>jujur, wani, tanggung jawab, lan kerja bareng</strong>.
            </p>

            <div class="feedback-banner info" style="flex-direction:column; align-items:flex-start;">
              <strong style="font-size:1.1rem;">🔎 ${active.title}</strong>
              <span>${active.desc}</span>
            </div>
          </div>

          <div class="wayang-stage-box">
            ${renderWayangSvg(state.activeWayangPart)}
            <div class="hotspot-row">
              ${PANDAWA_DATA.wayangParts
                .map(
                  (p) => `
                <button class="hotspot-btn ${p.id === state.activeWayangPart ? "active" : ""}" data-wayang-part="${p.id}">
                  ${p.title}
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-wayang-part]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSfx("click");
        state.activeWayangPart = btn.dataset.wayangPart;
        renderSlide6();
      });
    });
  }

  function renderSlide7() {
    const selected = PANDAWA_DATA.characters.find((c) => c.id === state.selectedHeroCard) || PANDAWA_DATA.characters[0];
    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">SIAPA ITU PANDAWA LIMA?</h1>
            <p class="board-subtitle">Klik masing-masing tokoh untuk mendengar nama dan melihat ringkasan sifatnya</p>
          </div>
          ${renderSubnavPills(7)}
        </div>

        <p style="margin:0 0 8px; font-weight:700;">
          Pandawa Lima yaiku sebutan kanggo limang sedulur ing crita Mahabharata lan pewayangan. Jenenge yaiku <strong>Yudistira, Bima, Arjuna, Nakula, lan Sadewa</strong>. Saben tokoh nduweni sipat lan kabisan sing beda. Bedane kuwi ndadekake dheweke bisa padha nglengkapi.
        </p>

        <div class="pandawa-lineup">
          ${PANDAWA_DATA.characters
            .map(
              (c) => `
            <div class="pandawa-card ${c.id === selected.id ? "selected" : ""}" data-select-hero="${c.id}">
              <img src="${c.image}" alt="${c.name}" />
              <h3>${c.order}. ${c.name}</h3>
              <span class="aka">${c.otherName}</span>
              <span class="trait-chip">${c.shortTrait}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="feedback-banner info" style="margin-top:14px; justify-content:space-between; flex-wrap:wrap;">
          <div>
            <strong>${selected.name} (${selected.otherName}):</strong> ${selected.orderLabel}, sipate ${selected.traitsText}
          </div>
          <button class="game-btn" data-goto="${8 + selected.order}">Sinau ${selected.name} ➡️</button>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-select-hero]").forEach((card) => {
      card.addEventListener("click", () => {
        playSfx("click");
        state.selectedHeroCard = card.dataset.selectHero;
        const hero = PANDAWA_DATA.characters.find((c) => c.id === state.selectedHeroCard);
        if (hero) {
          speakText(`${hero.name} (${hero.otherName}). ${hero.orderLabel}, sipate ${hero.traitsText}`);
        }
        renderSlide7();
      });
    });
  }

  function renderSlide8() {
    const p = state.highlightedParent;
    const kuntiActive = p === "pandu" || p === "kunti";
    const madrimActive = p === "pandu" || p === "madrim";

    const infoMap = {
      pandu: "Prabu Pandu yaiku bapake limang Pandawa (Yudistira, Bima, Arjuna, Nakula, lan Sadewa).",
      kunti: "Dewi Kunti yaiku ibune telung Pandawa: Yudistira, Bima, lan Arjuna.",
      madrim: "Dewi Madrim yaiku ibune sedulur kembar: Nakula lan Sadewa."
    };

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">ASAL-USUL DAN HUBUNGAN KELUARGA</h1>
            <p class="board-subtitle">Klik gambar atau nama orang tua untuk menyorot garis keturunannya</p>
          </div>
          ${renderSubnavPills(8)}
        </div>

        <div class="ftree-board">
          <!-- Baris Orang Tua -->
          <div class="ftree-parents-row">
            <button class="ftree-person ftree-parent ${p === "kunti" ? "active" : ""}" data-parent="kunti">
              <img src="images/Dewi_Kunti.png" alt="Dewi Kunti" />
              <span class="ftree-pill">Dewi Kunti</span>
            </button>

            <div class="ftree-link-h ${kuntiActive ? "lit" : ""}"></div>

            <button class="ftree-person ftree-parent ${p === "pandu" ? "active" : ""}" data-parent="pandu">
              <img src="images/Prabu_Pandu.png" alt="Prabu Pandu" />
              <span class="ftree-pill">Prabu Pandu</span>
            </button>

            <div class="ftree-link-h ${madrimActive ? "lit" : ""}"></div>

            <button class="ftree-person ftree-parent ${p === "madrim" ? "active" : ""}" data-parent="madrim">
              <img src="images/Dewi_Madrim.png" alt="Dewi Madrim" />
              <span class="ftree-pill">Dewi Madrim</span>
            </button>
          </div>

          <!-- Garis Penghubung Turun ke Dua Cabang Anak -->
          <div class="ftree-connectors-row">
            <div class="ftree-drop-col left ${kuntiActive ? "lit" : ""}">
              <span class="ftree-stem-v"></span>
              <span class="ftree-bar-3"></span>
            </div>
            <div class="ftree-drop-col right ${madrimActive ? "lit" : ""}">
              <span class="ftree-stem-v"></span>
              <span class="ftree-bar-2"></span>
            </div>
          </div>

          <!-- Baris Anak-Anak Pandawa -->
          <div class="ftree-children-row">
            <div class="ftree-branch-group left ${kuntiActive ? "lit" : "dim"}">
              ${PANDAWA_DATA.characters
                .slice(0, 3)
                .map(
                  (c) => `
                <div class="ftree-child-col">
                  <span class="ftree-child-stem"></span>
                  <div class="ftree-person ftree-child">
                    <img src="${c.image}" alt="${c.name}" />
                    <span class="ftree-pill">${c.name}</span>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="ftree-branch-group right ${madrimActive ? "lit" : "dim"}">
              ${PANDAWA_DATA.characters
                .slice(3, 5)
                .map(
                  (c) => `
                <div class="ftree-child-col">
                  <span class="ftree-child-stem"></span>
                  <div class="ftree-person ftree-child">
                    <img src="${c.image}" alt="${c.name}" />
                    <span class="ftree-pill">${c.name}</span>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="feedback-banner info" style="margin-top:12px;">
          <span>👨‍👩‍👦‍👦</span>
          <span><strong>${infoMap[p] || infoMap.pandu}</strong> Sanajan ibune beda, limang sedulur iki urip rukun lan padha tulung-tinulung.</span>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-parent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playSfx("click");
        state.highlightedParent = btn.dataset.parent;
        renderSlide8();
      });
    });
  }

  function renderCharacterSlide(slideId) {
    const heroIndex = slideId - 9; // 9->0, 10->1, 11->2, 12->3, 13->4
    const hero = PANDAWA_DATA.characters[heroIndex];
    const fb = state.charFeedback[hero.id];

    let interactiveHtml = "";
    if (hero.question) {
      interactiveHtml = `
        <div class="mini-question-box">
          <strong>💬 Ayo Berpikir: ${hero.question.prompt}</strong>
          <div class="mini-options">
            ${hero.question.options
              .map(
                (opt, idx) => `
              <button class="game-btn secondary" data-char-opt="${idx}">${opt.text}</button>
            `
              )
              .join("")}
          </div>
          ${
            fb
              ? `<div class="feedback-banner ${fb.isCorrect ? "success" : "error"}">
                  <span>${fb.isCorrect ? "✅" : "💡"}</span>
                  <span>${fb.feedback}</span>
                 </div>`
              : ""
          }
        </div>
      `;
    } else if (hero.horseInfo) {
      interactiveHtml = `
        <div class="mini-question-box">
          <strong>🐎 Keahlian Khusus Nakula</strong>
          <p style="margin:6px 0 10px;">Klik tombol ilustrasi kuda di bawah untuk melihat keterangan keterampilan Nakula!</p>
          <button class="game-btn" id="btnNakulaHorse">🐎 Lihat Keterampilan Merawat Kuda</button>
          ${
            state.nakulaHorseShown
              ? `<div class="feedback-banner success"><span>🐴</span><span>${hero.horseInfo}</span></div>`
              : ""
          }
        </div>
      `;
    }

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">${hero.name.toUpperCase()} — ${hero.title}</h1>
            <p class="board-subtitle">${hero.orderLabel} • Ibu: ${hero.mother}</p>
          </div>
          ${renderSubnavPills(slideId)}
        </div>

        <div class="character-spotlight">
          <div class="char-portrait-box">
            <img src="${hero.image}" alt="${hero.name}" />
            <div style="margin-top:8px; font-weight:800; color:var(--wood-dark);">${hero.attributeLabel}</div>
          </div>

          <div>
            <div class="keyword-chips">
              ${hero.keywords.map((k) => `<span class="keyword-chip">${k}</span>`).join("")}
            </div>

            <div class="info-box">
              <p style="margin:0 0 6px;"><strong>Sipat utama:</strong> ${hero.traitsText}</p>
              <p style="margin:0 0 8px;"><strong>Peran &amp; ciri:</strong> ${hero.role}</p>
              <strong>Tuladha kanggo awake dhewe:</strong>
              <ul class="teladan-list">
                ${hero.teladan.map((t) => `<li>${t}</li>`).join("")}
              </ul>
            </div>

            ${interactiveHtml}
          </div>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-char-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.charOpt);
        const opt = hero.question.options[idx];
        playSfx(opt.isCorrect ? "correct" : "wrong");
        state.charFeedback[hero.id] = opt;
        renderCharacterSlide(slideId);
      });
    });

    const horseBtn = document.getElementById("btnNakulaHorse");
    if (horseBtn) {
      horseBtn.addEventListener("click", () => {
        playSfx("correct");
        state.nakulaHorseShown = true;
        renderCharacterSlide(slideId);
      });
    }
  }

  function renderSlide14() {
    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">BERBEDA, TETAPI SALING MELENGKAPI</h1>
            <p class="board-subtitle">Setiap orang memiliki kelebihan dan kekurangan</p>
          </div>
          ${renderSubnavPills(14)}
        </div>

        <div class="pandawa-lineup">
          ${PANDAWA_DATA.characters
            .map(
              (c) => `
            <div class="pandawa-card">
              <img src="${c.image}" alt="${c.name}" />
              <h3>${c.name}</h3>
              <span class="trait-chip">${c.shortTrait}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="feedback-banner info" style="margin-top:16px; justify-content:space-between; flex-wrap:wrap;">
          <span>
            🤝 <strong>Piwulang penting:</strong> Bedane saben wong dudu alasan kanggo ngremehake. Yen padha ngajeni, tetulung, lan kerja bareng, pakaryan bakal luwih gampang!
          </span>
          <button class="game-btn" data-goto="17">🎮 Ayo Dolanan Cocokna!</button>
        </div>
      </section>
    `;
  }

  function renderSlide15() {
    const fb = state.storyFeedback;
    const chIdx = Math.max(1, Math.min(5, state.storyChapter));
    const activeEvent = PANDAWA_DATA.storyEvents.find((e) => e.order === chIdx) || PANDAWA_DATA.storyEvents[0];
    const isReadTab = state.storyTab === "read";

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">KISAH PERJALANAN PANDAWA LIMA</h1>
            <p class="board-subtitle">Baca cerita langkah demi langkah, lalu coba susun urutannya!</p>
          </div>
          <div class="story-mode-tabs">
            <button class="story-tab-btn ${isReadTab ? "active" : ""}" id="tabStoryRead">
              📖 1. Baca Cerita
            </button>
            <button class="story-tab-btn ${!isReadTab ? "active" : ""}" id="tabStoryGame">
              🧩 2. Susun Urutan
            </button>
          </div>
        </div>

        ${
          isReadTab
            ? `
          <div class="story-stepper">
            ${PANDAWA_DATA.storyEvents
              .map(
                (ev) => `
              <button class="story-step-pill ${ev.order === chIdx ? "active" : ""}" data-story-ch="${ev.order}">
                <span>${ev.icon}</span>
                <span>Babak ${ev.order}</span>
              </button>
            `
              )
              .join("")}
          </div>

          <div class="story-reader-card">
            <div class="story-reader-icon">${activeEvent.icon}</div>
            <div class="story-reader-body">
              <span class="story-scene-num">Babak ${activeEvent.order} dari 5</span>
              <h2 class="story-reader-title">${activeEvent.headline}</h2>
              <p class="story-reader-text">${activeEvent.detail}</p>
              <div class="story-reader-actions">
                <button class="game-btn secondary" id="btnStorySpeak">🔊 Bacakan Babak Ini</button>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button class="game-btn secondary" id="btnStoryPrevCh" ${chIdx === 1 ? "disabled" : ""}>⬅️ Babak Sebelumnya</button>
                  ${
                    chIdx < 5
                      ? `<button class="game-btn" id="btnStoryNextCh">Babak Berikutnya ➡️</button>`
                      : `<button class="game-btn green" id="btnGoStoryGame">🧩 Mulai Susun Urutan ➡️</button>`
                  }
                </div>
              </div>
            </div>
          </div>

          <div class="feedback-banner info" style="margin-top:12px;">
            💡 <span><strong>Pesan Cerita:</strong> Kisah ini mengingatkan kita bahwa keserakahan, ketidakadilan, dan perselisihan dapat membawa banyak kesulitan.</span>
          </div>
        `
            : `
          <div class="sequence-builder">
            <div class="seq-guide-bar">
              <span><strong>Cara Bermain:</strong> Klik kartu pilihan di kiri sesuai urutan cerita (1 → 5). Jika salah, klik kartu di sebelah kanan untuk mengembalikannya.</span>
              <button class="game-btn secondary" id="btnHintStory" style="padding:6px 14px; font-size:0.88rem;">💡 Petunjuk</button>
            </div>

            <div class="seq-columns">
              <div class="seq-col-box">
                <strong>📦 Pilihan Peristiwa (Klik untuk memilih):</strong>
                <div class="seq-list">
                  ${
                    state.storyPool.length === 0
                      ? '<span class="seq-empty-note">Semua kartu sudah dipindahkan ke urutan! Tekan <strong>Cek Urutan</strong> di bawah.</span>'
                      : state.storyPool
                          .map(
                            (ev) => `
                        <button class="seq-card-btn" data-pick-story="${ev.order}">
                          <span class="seq-card-icon">${ev.icon}</span>
                          <span>${ev.shortTitle}</span>
                        </button>
                      `
                          )
                          .join("")
                  }
                </div>
              </div>

              <div class="seq-col-box">
                <strong>📋 Urutan Ceritamu (Klik untuk batal):</strong>
                <div class="seq-list">
                  ${
                    state.storyPlaced.length === 0
                      ? '<span class="seq-empty-note">Belum ada yang dipilih. Mulai dari peristiwa ke-1 ya!</span>'
                      : state.storyPlaced
                          .map(
                            (ev, i) => `
                        <button class="seq-card-btn placed" data-remove-story="${ev.order}" title="Klik untuk membatalkan">
                          <span class="seq-num-badge">${i + 1}</span>
                          <span class="seq-card-icon">${ev.icon}</span>
                          <span>${ev.shortTitle}</span>
                          <span style="margin-left:auto; font-size:0.85rem;">✕</span>
                        </button>
                      `
                          )
                          .join("")
                  }
                </div>
              </div>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
              <button class="game-btn green" id="btnCheckStory">✅ Cek Urutan</button>
              <button class="game-btn secondary" id="btnResetStory">🔄 Acak Ulang</button>
              <button class="game-btn secondary" id="btnBackToRead">📖 Baca Cerita Lagi</button>
            </div>

            ${
              fb
                ? `<div class="feedback-banner ${fb.ok ? "success" : fb.hint ? "info" : "error"}">
                    <span>${fb.ok ? "🎉" : "💡"}</span><span>${fb.msg}</span>
                   </div>`
                : ""
            }
          </div>
        `
        }
      </section>
    `;

    document.getElementById("tabStoryRead").addEventListener("click", () => {
      playSfx("click");
      state.storyTab = "read";
      renderSlide15();
    });

    document.getElementById("tabStoryGame").addEventListener("click", () => {
      playSfx("click");
      state.storyTab = "game";
      renderSlide15();
    });

    if (isReadTab) {
      stage.querySelectorAll("[data-story-ch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          playSfx("click");
          state.storyChapter = Number(btn.dataset.storyCh);
          renderSlide15();
        });
      });

      document.getElementById("btnStorySpeak").addEventListener("click", () => {
        speakText(`${activeEvent.headline}. ${activeEvent.detail}`);
      });

      const prevCh = document.getElementById("btnStoryPrevCh");
      if (prevCh) {
        prevCh.addEventListener("click", () => {
          if (state.storyChapter > 1) {
            playSfx("click");
            state.storyChapter--;
            renderSlide15();
          }
        });
      }

      const nextCh = document.getElementById("btnStoryNextCh");
      if (nextCh) {
        nextCh.addEventListener("click", () => {
          if (state.storyChapter < 5) {
            playSfx("click");
            state.storyChapter++;
            renderSlide15();
          }
        });
      }

      const goGame = document.getElementById("btnGoStoryGame");
      if (goGame) {
        goGame.addEventListener("click", () => {
          playSfx("click");
          state.storyTab = "game";
          renderSlide15();
        });
      }
    } else {
      stage.querySelectorAll("[data-pick-story]").forEach((btn) => {
        btn.addEventListener("click", () => {
          playSfx("click");
          const order = Number(btn.dataset.pickStory);
          const idx = state.storyPool.findIndex((e) => e.order === order);
          if (idx !== -1) {
            const [picked] = state.storyPool.splice(idx, 1);
            state.storyPlaced.push(picked);
            state.storyFeedback = null;
            renderSlide15();
          }
        });
      });

      stage.querySelectorAll("[data-remove-story]").forEach((btn) => {
        btn.addEventListener("click", () => {
          playSfx("click");
          const order = Number(btn.dataset.removeStory);
          const idx = state.storyPlaced.findIndex((e) => e.order === order);
          if (idx !== -1) {
            const [removed] = state.storyPlaced.splice(idx, 1);
            state.storyPool.push(removed);
            state.storyFeedback = null;
            renderSlide15();
          }
        });
      });

      document.getElementById("btnHintStory").addEventListener("click", () => {
        playSfx("click");
        const nextOrder = state.storyPlaced.length + 1;
        const nextEv = PANDAWA_DATA.storyEvents.find((e) => e.order === nextOrder);
        state.storyFeedback = {
          ok: false,
          hint: true,
          msg: nextEv ? nextEv.tip : "Semua langkah sudah terisi! Tekan Cek Urutan untuk memeriksa."
        };
        renderSlide15();
      });

      document.getElementById("btnCheckStory").addEventListener("click", () => {
        if (state.storyPlaced.length < 5) {
          playSfx("wrong");
          state.storyFeedback = { ok: false, msg: "Pilih semua 5 kartu peristiwa terlebih dahulu ya!" };
          renderSlide15();
          return;
        }
        const allCorrect = state.storyPlaced.every((ev, idx) => ev.order === idx + 1);
        if (allCorrect) {
          playSfx("win");
          state.storyFeedback = {
            ok: true,
            msg: "Hebat! Urutan kisah Pandawa Lima tepat: Perselisihan keluarga → Permainan dadu → Pengasingan → Konflik berlanjut → Bharatayudha."
          };
        } else {
          playSfx("wrong");
          state.storyFeedback = {
            ok: false,
            msg: "Belum tepat. Klik kartu di sebelah kanan jika ingin menukarnya, atau klik Baca Cerita Lagi."
          };
        }
        renderSlide15();
      });

      document.getElementById("btnResetStory").addEventListener("click", () => {
        playSfx("click");
        resetStoryGame();
        renderSlide15();
      });

      document.getElementById("btnBackToRead").addEventListener("click", () => {
        playSfx("click");
        state.storyTab = "read";
        renderSlide15();
      });
    }
  }

  function renderSlide16() {
    const active =
      PANDAWA_DATA.nilaiKeteladanan.find((n) => n.id === state.activeNilai) ||
      PANDAWA_DATA.nilaiKeteladanan[0];

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">NILAI BAIK YANG DAPAT KITA TELADANI</h1>
            <p class="board-subtitle">Klik setiap nilai untuk melihat contoh perilakunya di sekolah dan rumah</p>
          </div>
        </div>

        <div class="nilai-grid">
          ${PANDAWA_DATA.nilaiKeteladanan
            .map(
              (n) => `
            <div class="nilai-card ${n.id === active.id ? "active" : ""}" data-nilai="${n.id}">
              <div style="font-size:1.5rem;">${n.icon}</div>
              <h4>${n.title}</h4>
              <p style="margin:0; font-size:0.9rem; font-weight:700;">${n.desc}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="feedback-banner info" style="margin-top:14px; justify-content:space-between; flex-wrap:wrap;">
          <div>
            <strong>${active.icon} ${active.title}:</strong> ${active.example}
          </div>
          <button class="game-btn ${state.pledgedNilai === active.id ? "green" : ""}" id="btnPledgeNilai">
            ${state.pledgedNilai === active.id ? "🌟 Aku Pilih Nilai Ini Hari Ini!" : "✋ Praktikkan Nilai Ini Hari Ini"}
          </button>
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-nilai]").forEach((card) => {
      card.addEventListener("click", () => {
        playSfx("click");
        state.activeNilai = card.dataset.nilai;
        renderSlide16();
      });
    });

    document.getElementById("btnPledgeNilai").addEventListener("click", () => {
      playSfx("correct");
      state.pledgedNilai = active.id;
      renderSlide16();
    });
  }

  function renderSlide17() {
    const usedLabels = new Set(Object.values(state.matchAssignments));
    const fb = state.matchFeedback;

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">AYO BERMAIN! — PASANGKAN TOKOH & SIFATNYA</h1>
            <p class="board-subtitle">Klik nama tokoh lalu klik sifat yang tepat (atau seret kartu sifat ke tokohnya!)</p>
          </div>
        </div>

        <div class="match-game-layout">
          <div class="match-col">
            <strong>1. Tokoh Pandawa Lima</strong>
            ${PANDAWA_DATA.characters
              .map((c) => {
                const assigned = state.matchAssignments[c.id];
                let statusCls = "";
                if (state.matchFeedback) {
                  statusCls = assigned === c.shortTrait ? "correct" : "wrong";
                } else if (state.matchSelectedHero === c.id) {
                  statusCls = "selected";
                }
                return `
                  <div class="match-hero-row ${statusCls}" data-match-hero="${c.id}">
                    <div class="match-hero-info">
                      <img src="${c.image}" alt="${c.name}" />
                      <div>
                        <strong style="font-size:1.05rem;">${c.name}</strong><br />
                        <small>${c.otherName}</small>
                      </div>
                    </div>
                    <div class="match-drop-slot ${assigned ? "filled" : ""}">
                      ${assigned || "Pilih sifatnya..."}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="match-col">
            <strong>2. Kartu Sifat / Ciri</strong>
            ${state.matchTraitsOrder
              .map((tr) => {
                const isUsed = usedLabels.has(tr.label);
                return `
                  <button
                    class="trait-bank-btn"
                    draggable="${!isUsed}"
                    data-trait-label="${tr.label}"
                    ${isUsed ? "disabled" : ""}
                  >
                    🏷️ ${tr.label}
                  </button>
                `;
              })
              .join("")}

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
              <button class="game-btn" id="btnCheckMatch">✅ CEK JAWABAN</button>
              <button class="game-btn secondary" id="btnResetMatch">🔄 ULANGI</button>
              <button class="game-btn secondary" data-goto="2">🏠 MENU UTAMA</button>
            </div>
          </div>
        </div>

        ${
          fb
            ? `<div class="feedback-banner ${fb.ok ? "success" : "error"}">
                <span>${fb.ok ? "🎉" : "💡"}</span><span>${fb.msg}</span>
               </div>`
            : ""
        }
      </section>
    `;

    // Click-to-pair + Drag-and-drop handlers
    stage.querySelectorAll("[data-match-hero]").forEach((row) => {
      row.addEventListener("click", () => {
        playSfx("click");
        state.matchSelectedHero = row.dataset.matchHero;
        state.matchFeedback = null;
        renderSlide17();
      });

      row.addEventListener("dragover", (e) => {
        e.preventDefault();
      });

      row.addEventListener("drop", (e) => {
        e.preventDefault();
        const label = e.dataTransfer.getData("text/plain");
        if (!label) return;
        playSfx("click");
        state.matchAssignments[row.dataset.matchHero] = label;
        state.matchSelectedHero = null;
        state.matchFeedback = null;
        renderSlide17();
      });
    });

    stage.querySelectorAll("[data-trait-label]").forEach((btn) => {
      btn.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", btn.dataset.traitLabel);
      });

      btn.addEventListener("click", () => {
        if (!state.matchSelectedHero) {
          showModal("<h3>Pilih Tokoh Dulu</h3><p>Klik salah satu tokoh Pandawa di sebelah kiri, lalu klik sifat yang sesuai di sebelah kanan.</p>");
          return;
        }
        playSfx("click");
        state.matchAssignments[state.matchSelectedHero] = btn.dataset.traitLabel;
        state.matchSelectedHero = null;
        state.matchFeedback = null;
        renderSlide17();
      });
    });

    document.getElementById("btnCheckMatch").addEventListener("click", () => {
      const total = PANDAWA_DATA.characters.length;
      if (Object.keys(state.matchAssignments).length < total) {
        playSfx("wrong");
        state.matchFeedback = { ok: false, msg: "Pasangkan semua 5 tokoh terlebih dahulu ya!" };
        renderSlide17();
        return;
      }
      const correctCount = PANDAWA_DATA.characters.filter(
        (c) => state.matchAssignments[c.id] === c.shortTrait
      ).length;

      if (correctCount === total) {
        playSfx("win");
        state.matchFeedback = { ok: true, msg: "Hebat, semua pasanganmu benar! (5/5 tepat)" };
      } else {
        playSfx("wrong");
        state.matchFeedback = {
          ok: false,
          msg: `Coba lagi, perhatikan ciri tokohnya. (${correctCount}/5 pasangan sudah tepat)`
        };
      }
      renderSlide17();
    });

    document.getElementById("btnResetMatch").addEventListener("click", () => {
      playSfx("click");
      resetMatchingGame();
      renderSlide17();
    });
  }

  function renderSlide18() {
    const idx = state.quizIndex;
    const total = PANDAWA_DATA.quizQuestions.length;
    const qObj = PANDAWA_DATA.quizQuestions[idx];
    const selected = state.quizSelected[idx];
    const submitted = state.quizSubmitted[idx];
    const letters = ["A", "B", "C", "D"];
    const pct = Math.round(((idx + 1) / total) * 100);

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">EVALUASI — KUIS PEMAHAMAN</h1>
            <p class="board-subtitle">Soal ${idx + 1} dari ${total} • Setiap jawaban benar bernilai 10 poin (Skor maksimal 100)</p>
          </div>
          <div class="slide-badge" style="background:var(--wood-dark); color:var(--gold-bright);">
            Soal ${idx + 1}/${total}
          </div>
        </div>

        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>

        <p class="quiz-question-text">${idx + 1}. ${qObj.q}</p>

        <div class="quiz-options-grid">
          ${qObj.options
            .map((opt, optIdx) => {
              let cls = "";
              if (submitted) {
                if (optIdx === qObj.correct) cls = "opt-correct";
                else if (optIdx === selected) cls = "opt-wrong";
              }
              return `
                <button class="quiz-opt-btn ${cls}" data-quiz-opt="${optIdx}" ${submitted ? "disabled" : ""}>
                  <span class="opt-letter">${letters[optIdx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          submitted
            ? `<div class="feedback-banner ${selected === qObj.correct ? "success" : "error"}">
                <span>${selected === qObj.correct ? "🎉" : "💡"}</span>
                <div>
                  <strong>${selected === qObj.correct ? "Hebat! Jawabanmu benar." : "Belum tepat. Ayo coba ingat kembali materi yang sudah dipelajari."}</strong>
                  <div>${qObj.explanation}</div>
                </div>
               </div>`
            : ""
        }

        <div style="display:flex; justify-content:space-between; margin-top:16px; flex-wrap:wrap; gap:10px;">
          <button class="game-btn secondary" id="btnQuizPrev" ${idx === 0 ? "disabled" : ""}>⬅️ Soal Sebelumnya</button>
          ${
            idx < total - 1
              ? `<button class="game-btn" id="btnQuizNext">Soal Berikutnya ➡️</button>`
              : `<button class="game-btn green" id="btnQuizFinish">🏆 Lihat Hasil Evaluasi</button>`
          }
        </div>
      </section>
    `;

    stage.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const optIdx = Number(btn.dataset.quizOpt);
        state.quizSelected[idx] = optIdx;
        state.quizSubmitted[idx] = true;
        playSfx(optIdx === qObj.correct ? "correct" : "wrong");
        renderSlide18();
      });
    });

    const prevBtn = document.getElementById("btnQuizPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.quizIndex > 0) {
          playSfx("click");
          state.quizIndex--;
          renderSlide18();
        }
      });
    }

    const nextBtn = document.getElementById("btnQuizNext");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        playSfx("click");
        state.quizIndex++;
        renderSlide18();
      });
    }

    const finishBtn = document.getElementById("btnQuizFinish");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        playSfx("win");
        goToSlide(19);
      });
    }
  }

  function renderSlide19() {
    const total = PANDAWA_DATA.quizQuestions.length;
    let correctCount = 0;
    PANDAWA_DATA.quizQuestions.forEach((q, i) => {
      if (state.quizSelected[i] === q.correct) correctCount++;
    });
    const wrongCount = total - correctCount;
    const score = correctCount * 10;

    let categoryMsg = "Ayo pelajari kembali materi dan coba lagi!";
    if (score >= 90) categoryMsg = "Hebat, pemahamanmu sangat baik!";
    else if (score >= 70) categoryMsg = "Bagus, terus tingkatkan!";

    stage.innerHTML = `
      <section class="parchment-board">
        <div class="board-header">
          <div>
            <h1 class="board-title">HASIL EVALUASI DAN REFLEKSI</h1>
            <p class="board-subtitle">Terus semangat belajar dan jangan takut mencoba lagi!</p>
          </div>
        </div>

        <div class="two-col">
          <div class="score-trophy-card">
            <div style="font-size:3rem;">🏅</div>
            <div>Nilai Kamu</div>
            <div class="big-score">${score}</div>
            <p style="margin:6px 0; font-weight:800;">
              Jawaban Benar: ${correctCount} • Jawaban Salah: ${wrongCount}
            </p>
            <div class="feedback-banner success" style="justify-content:center;">
              🌟 ${categoryMsg}
            </div>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
              <button class="game-btn" id="btnRetryQuiz">🔄 ULANGI KUIS</button>
              <button class="game-btn secondary" data-goto="7">📖 KEMBALI KE MATERI</button>
            </div>
          </div>

          <div class="info-box">
            <h3 style="margin:0 0 10px; color:var(--wood-dark);">✍️ Refleksi Diri</h3>
            <label style="display:block; margin-bottom:10px; font-weight:700;">
              1. Tokoh Pandawa mana yang paling kamu ingat? Mengapa?
              <input class="reflection-input" id="ref1" value="${state.reflections.r1}" placeholder="Tulis jawabanmu di sini..." />
            </label>
            <label style="display:block; margin-bottom:10px; font-weight:700;">
              2. Sikap baik apa yang kamu pelajari dari tokoh tersebut?
              <input class="reflection-input" id="ref2" value="${state.reflections.r2}" placeholder="Tulis jawabanmu di sini..." />
            </label>
            <label style="display:block; margin-bottom:10px; font-weight:700;">
              3. Sikap baik apa yang akan kamu lakukan di rumah atau sekolah?
              <input class="reflection-input" id="ref3" value="${state.reflections.r3}" placeholder="Tulis jawabanmu di sini..." />
            </label>
            <button class="game-btn green" id="btnSaveReflection">💾 Simpan Refleksi</button>
          </div>
        </div>
      </section>
    `;

    document.getElementById("btnRetryQuiz").addEventListener("click", () => {
      playSfx("click");
      state.quizIndex = 0;
      state.quizSelected = Array(total).fill(null);
      state.quizSubmitted = Array(total).fill(false);
      goToSlide(18);
    });

    ["ref1", "ref2", "ref3"].forEach((id, idx) => {
      const el = document.getElementById(id);
      el.addEventListener("input", () => {
        state.reflections[`r${idx + 1}`] = el.value;
      });
    });

    document.getElementById("btnSaveReflection").addEventListener("click", () => {
      playSfx("correct");
      showModal("<h3>Refleksi Tersimpan! 🌟</h3><p>Terima kasih sudah menuliskan refleksimu. Jangan lupa terapkan sikap baik tersebut di rumah dan sekolah ya!</p>");
    });
  }

  function renderSlide20() {
    stage.innerHTML = `
      <section class="parchment-board" style="text-align:center;">
        <div class="board-header" style="justify-content:center; text-align:center;">
          <div>
            <h1 class="board-title">PROFIL PENYUSUN & PENUTUP</h1>
            <p class="board-subtitle">Media Pembelajaran Interaktif: Petualangan Mengenal Pandawa Lima</p>
          </div>
        </div>

        <div class="closing-wave-row">
          <img class="closing-group-img" src="images/LimaKesatriaCilikNusantara.png" alt="Pandawa Lima" />
        </div>

        <div class="info-box" style="max-width:560px; margin:0 auto 14px; text-align:left;">
          <h3 style="margin:0 0 8px; text-align:center; color:var(--wood-dark);">Disusun oleh: Kelompok 7</h3>
          <ol style="margin:0; padding-left:22px; font-weight:700;">
            ${state.members.map((m) => `<li style="margin-bottom:4px;">${m}</li>`).join("")}
          </ol>
        </div>

        <p style="font-size:1.1rem; font-weight:800; color:var(--wood-dark); margin:8px 0 14px;">
          “Beda kabisan, tetep padha ngajeni lan kerja bareng.”
        </p>

        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="game-btn secondary" data-goto="2">🏠 KEMBALI KE MENU</button>
          <button class="game-btn green" id="btnFinishMedia">🎉 SELESAI</button>
        </div>
      </section>
    `;

    document.getElementById("btnFinishMedia").addEventListener("click", () => {
      playSfx("win");
      showModal(`
        <div style="text-align:center;">
          <div style="font-size:3rem;">🎊</div>
          <h2>Terima Kasih Telah Belajar Bersama!</h2>
          <p>Kamu telah menyelesaikan <strong>Petualangan Mengenal Pandawa Lima</strong>. Teruslah menjadi anak yang jujur, berani, tekun, bertanggung jawab, dan saling menghargai!</p>
          <button class="game-btn" id="btnModalBackCover">Kembali ke Sampul</button>
        </div>
      `);
      const backBtn = document.getElementById("btnModalBackCover");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          hideModal();
          goToSlide(1);
        });
      }
    });
  }

  // ========================================================================
  // Master Render
  // ========================================================================
  function render() {
    updateChrome();
    const s = state.currentSlide;
    stage.classList.toggle("is-cover", s === 1);

    if (s === 1) renderSlide1();
    else if (s === 2) renderSlide2();
    else if (s === 3) renderSlide3();
    else if (s === 4) renderSlide4();
    else if (s === 5) renderSlide5();
    else if (s === 6) renderSlide6();
    else if (s === 7) renderSlide7();
    else if (s === 8) renderSlide8();
    else if (s >= 9 && s <= 13) renderCharacterSlide(s);
    else if (s === 14) renderSlide14();
    else if (s === 15) renderSlide15();
    else if (s === 16) renderSlide16();
    else if (s === 17) renderSlide17();
    else if (s === 18) renderSlide18();
    else if (s === 19) renderSlide19();
    else if (s === 20) renderSlide20();
  }

  // ========================================================================
  // Global Event Listeners
  // ========================================================================
  btnHome.addEventListener("click", () => goToSlide(2));
  btnPrev.addEventListener("click", () => {
    if (state.navHistory.length > 0) {
      const prevSlide = state.navHistory.pop();
      goToSlide(prevSlide, { isBack: true });
    } else {
      goToSlide(state.currentSlide - 1, { isBack: true });
    }
  });
  btnNext.addEventListener("click", () => goToSlide(state.currentSlide + 1));

  btnNarration.addEventListener("click", () => {
    if (state.isSpeaking) {
      stopNarration();
    } else {
      const meta = PANDAWA_DATA.slidesMeta.find((m) => m.id === state.currentSlide);
      if (meta) speakText(meta.narration);
    }
  });

  btnMusic.addEventListener("click", toggleMusic);

  btnSfx.addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    sfxIcon.textContent = state.sfxEnabled ? "🔔" : "🔕";
    if (state.sfxEnabled) playSfx("click");
  });

  modalClose.addEventListener("click", hideModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) hideModal();
  });

  // Delegated click handler untuk semua elemen [data-goto] agar tetap berfungsi setelah re-render parsial
  document.addEventListener("click", (e) => {
    const gotoEl = e.target.closest("[data-goto]");
    if (!gotoEl) return;
    const target = Number(gotoEl.dataset.goto);
    if (!Number.isNaN(target)) goToSlide(target);
  });

  // Initial render
  render();
  updateMusicBtnUI();

  // Mulai backsound otomatis setelah interaksi pertama pengguna (aturan browser)
  const startBgmOnFirstGesture = () => {
    if (state.musicEnabled && bgmAudio.paused) {
      syncBgmForSlide(state.currentSlide);
    }
    document.removeEventListener("pointerdown", startBgmOnFirstGesture);
  };
  document.addEventListener("pointerdown", startBgmOnFirstGesture);
})();
