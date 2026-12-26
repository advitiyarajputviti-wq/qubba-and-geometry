/**
 * QUBBA & GEOMETRY — Application Controller
 * Drives the 180° semicircle astrolabe display, monograph drawer,
 * Chahar Bagh paradise plan, dome blueprint lab, and audio visualizer.
 */

(() => {
  const state = {
    selectedIndex: -1,
    hoveredIndex: -1,
    activeFilter: 'all',
    activeDomeId: DOME_TYPES[0].id,
    domeLayers: { showGrid: true, showCompass: true, showThrust: true, showCutaway: true },
    tourTimer: null,
    tourActive: false,
    drawerOpen: false,
    lightboxOpen: false,
    lightboxImages: [],
    lightboxIndex: 0,
    lightboxTitle: '',
    photoMonochrome: false
  };

  // Arc geometry constants matching SVG viewBox 1100 x 590
  const ARC = {
    vbW: 1100,
    vbH: 590,
    cx: 550,
    cy: 525,
    rNodes: 422,
    rLabels: 482,
    startDeg: 171,
    endDeg: 9
  };

  // Paradise Plan interactive zone essays
  const PARADISE_ZONES = {
    garden: {
      title: 'Chahar Bagh — Four-Fold Garden',
      sub: 'QURANIC ARCHETYPE OF JANNAH',
      body: 'Inspired by Persian royal gardens and the Quranic promise of gardens divided by flowing streams, four symmetrical quadrants hold fruit trees, cypresses (eternal life), and fragrant blooms. Every pathway converges geometrically on the central mausoleum—literally placing the beloved at the heart of Paradise.'
    },
    water: {
      title: 'Four Rivers of Paradise',
      sub: 'MIRROR CHANNELS · AL-KAWTHAR',
      body: 'Intersecting axial marble channels represent the four sacred rivers of Paradise (water, milk, wine, and honey). Beyond symbolism, their dead-calm surface doubles the height of the tomb in reflection and evaporatively cools desert air drifting through arched chambers.'
    },
    hasht: {
      title: 'Hasht-Bihisht — Eight Paradises',
      sub: 'OCTAGONAL SYMMETRY AROUND A CENTER',
      body: 'A square plan with chamfered corners creates eight symmetrical flanking chambers radiating around a single soaring central hall—echoing the eight gates and levels of Heaven. First pioneered in Timurid Persia, it reached sublime perfection at Humayun’s Tomb and the Taj Mahal.'
    },
    dome: {
      title: 'Qubba — The Celestial Vault',
      sub: 'SQUARE (EARTH) → CIRCLE (ETERNITY)',
      body: 'In Islamic cosmology, the earthly square base transitions via squinches, pendentives, or honeycomb muqarnas into an octagon and finally a pure circular dome. Inside, double-shelled cavities soften voices into luminous multi-second echoes suggesting the infinite cosmos overhead.'
    },
    crypt: {
      title: 'Hidden Crypt & Symbolic Cenotaph',
      sub: 'MODESTY BELOW · BEAUTY ABOVE',
      body: 'Because Islamic tradition encourages simple earth burials aligned toward Mecca, the actual grave almost always rests silently beneath the floor in a dark subterranean chamber. Directly above it sits an ornate empty marble cenotaph—allowing visitors to offer prayers without disturbing the soil.'
    },
    gate: {
      title: 'The Threshold Portal (Darwaza)',
      sub: 'PASSAGE FROM WORLD TO ETERNITY',
      body: 'Monumental entry gateways deliberately compress the viewer inside a dark, echoing stone vault framed by Quranic verses—before suddenly exploding into blinding daylight, symmetry, and calm mirror water. You are architecturally rehearsing entry into Paradise.'
    }
  };

  // DOM References
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const arcBackdrop = $('#arcBackdrop');
  const arcNodesLayer = $('#arcNodesLayer');
  const oculusKicker = $('#oculusKicker');
  const oculusTitle = $('#oculusTitle');
  const oculusMeta = $('#oculusMeta');
  const oculusInst = $('#oculusInst');
  const oculusActions = $('#oculusActions');
  const oculusPlayBtn = $('#oculusPlayBtn');
  const monographBackdrop = $('#monographBackdrop');
  const monoScroll = $('#monoScroll');
  const monoCounter = $('#monoCounter');
  const monoTopEra = $('#monoTopEra');
  const dockPlayBtn = $('#dockPlayBtn');
  const dockPlayIcon = $('#dockPlayIcon');
  const dockTrack = $('#dockTrack');
  const dockSub = $('#dockSub');

  // Helper: Filter predicate
  function matchesFilter(monument, filter) {
    if (filter === 'all') return true;
    if (filter === 'mausoleum') return monument.category === 'mausoleum';
    if (filter === 'double') return ['wooden-double', 'pointed-double', 'ribbed-bulbous', 'onion-amrud'].includes(monument.domeTypeId);
    if (filter === 'mughal') return monument.era.includes('Mughal');
    if (filter === 'brick') return ['samanid-mausoleum', 'qubbat-al-sulaibiya', 'dome-of-soltaniyeh', 'shah-rukn-e-alam', 'sultan-qaitbay'].includes(monument.id);
    return true;
  }

  function degToPoint(deg, radius) {
    const rad = (deg * Math.PI) / 180;
    return {
      x: ARC.cx + Math.cos(rad) * radius,
      y: ARC.cy - Math.sin(rad) * radius
    };
  }

  function angleForIndex(idx, total = MONUMENTS.length) {
    if (total <= 1) return 90;
    return ARC.startDeg + ((ARC.endDeg - ARC.startDeg) * idx) / (total - 1);
  }

  // =========================================================================
  // 1. RENDER SEMICIRCLE ASTROLABE BACKDROP + NODES
  // =========================================================================
  function buildSemicircle() {
    const { cx, cy, rNodes } = ARC;

    // Build SVG drafting arcs, ticks, and radial spokes
    let ticks = '';
    for (let deg = 0; deg <= 180; deg += 3) {
      const isMajor = deg % 15 === 0;
      const p1 = degToPoint(deg, isMajor ? rNodes - 16 : rNodes - 8);
      const p2 = degToPoint(deg, isMajor ? rNodes + 14 : rNodes + 5);
      ticks += `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="currentColor" stroke-width="${isMajor ? 0.9 : 0.45}" opacity="${isMajor ? 0.42 : 0.2}"/>`;
      if (deg % 30 === 0) {
        const pt = degToPoint(deg, 250);
        ticks += `<text x="${pt.x.toFixed(1)}" y="${pt.y.toFixed(1)}" text-anchor="middle" font-size="8" font-family="IBM Plex Mono, monospace" fill="currentColor" opacity="0.28">${deg}°</text>`;
      }
    }

    let spokes = '';
    MONUMENTS.forEach((m, i) => {
      const deg = angleForIndex(i);
      const pIn = degToPoint(deg, 185);
      const pOut = degToPoint(deg, rNodes);
      spokes += `<line id="spoke-${i}" class="arc-spoke" x1="${pIn.x.toFixed(1)}" y1="${pIn.y.toFixed(1)}" x2="${pOut.x.toFixed(1)}" y2="${pOut.y.toFixed(1)}" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 5" opacity="0.22"/>`;
    });

    arcBackdrop.innerHTML = `
      <!-- Outer concentric geometric protractor rings -->
      <path d="M ${cx - 462} ${cy} A 462 462 0 0 1 ${cx + 462} ${cy}" fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.22"/>
      <path d="M ${cx - rNodes} ${cy} A ${rNodes} ${rNodes} 0 0 1 ${cx + rNodes} ${cy}" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.48"/>
      <path d="M ${cx - 332} ${cy} A 332 332 0 0 1 ${cx + 332} ${cy}" fill="none" stroke="currentColor" stroke-width="0.55" stroke-dasharray="4 6" opacity="0.24"/>
      <path d="M ${cx - 266} ${cy} A 266 266 0 0 1 ${cx + 266} ${cy}" fill="none" stroke="currentColor" stroke-width="0.7" opacity="0.32"/>
      <path d="M ${cx - 185} ${cy} A 185 185 0 0 1 ${cx + 185} ${cy}" fill="none" stroke="currentColor" stroke-width="0.85" opacity="0.38"/>

      <!-- Compass baseline & axis ticks -->
      <line x1="50" y1="${cy}" x2="1050" y2="${cy}" stroke="currentColor" stroke-width="1.1" opacity="0.35"/>
      <line x1="${cx}" y1="${cy - 492}" x2="${cx}" y2="${cy}" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3 6" opacity="0.2"/>
      ${ticks}
      ${spokes}

      <!-- Animated indicator compass needle (defaults pointing left 171° -> rotated smoothly) -->
      <g id="arcNeedle" class="arc-needle" transform="rotate(-90)">
        <line x1="${cx}" y1="${cy - 186}" x2="${cx}" y2="${cy - 392}" stroke="currentColor" stroke-width="1.4" opacity="0.92"/>
        <polygon points="${cx},${cy - 398} ${cx - 4.5},${cy - 384} ${cx + 4.5},${cy - 384}" fill="currentColor"/>
      </g>
    `;

    // Build clickable octagonal nodes & radial year labels
    arcNodesLayer.innerHTML = '';
    MONUMENTS.forEach((m, i) => {
      const deg = angleForIndex(i);
      const pNode = degToPoint(deg, rNodes);
      const pLabel = degToPoint(deg, ARC.rLabels);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arc-node';
      btn.dataset.index = i;
      btn.dataset.id = m.id;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-label', `${m.name}, ${m.year}, ${m.region}. Click to open details and play ${m.instrument.name}.`);
      btn.style.left = `${(pNode.x / ARC.vbW) * 100}%`;
      btn.style.top = `${(pNode.y / ARC.vbH) * 100}%`;
      btn.innerHTML = `
        ${ArchitecturalSVG.renderMonumentElevation(m.id)}
        <span class="node-idx">${m.index}</span>
      `;

      btn.addEventListener('mouseenter', () => onHoverNode(i));
      btn.addEventListener('mouseleave', () => onLeaveNode());
      btn.addEventListener('focus', () => onHoverNode(i));
      btn.addEventListener('click', () => selectMonument(i, { openDrawer: true, playAudio: true }));

      arcNodesLayer.appendChild(btn);

      const lbl = document.createElement('div');
      lbl.className = 'arc-node-label';
      lbl.dataset.index = i;
      lbl.style.left = `${(pLabel.x / ARC.vbW) * 100}%`;
      lbl.style.top = `${(pLabel.y / ARC.vbH) * 100}%`;
      lbl.textContent = `${m.yearNum} CE`;
      arcNodesLayer.appendChild(lbl);
    });
  }

  function pointNeedleTo(index) {
    const needle = $('#arcNeedle');
    if (!needle) return;
    if (index < 0) {
      needle.setAttribute('transform', 'rotate(0)');
      return;
    }
    const deg = angleForIndex(index);
    // Needle rests pointing straight UP (90° in math coords). Positive CSS/SVG rotate is clockwise.
    const rotateDeg = 90 - deg;
    needle.setAttribute('transform', `rotate(${rotateDeg.toFixed(2)})`);

    $$('.arc-spoke').forEach((line, i) => {
      line.setAttribute('opacity', i === index ? '0.9' : '0.18');
      line.setAttribute('stroke-width', i === index ? '1.3' : '0.6');
      line.setAttribute('stroke-dasharray', i === index ? 'none' : '3 5');
    });
  }

  function onHoverNode(index) {
    state.hoveredIndex = index;
    const m = MONUMENTS[index];
    pointNeedleTo(index);
    updateOculus(m, true);
    window.audioEngine.playHoverTick(index);
    $$('.arc-node').forEach((el, i) => el.classList.toggle('is-hovered', i === index));
  }

  function onLeaveNode() {
    state.hoveredIndex = -1;
    $$('.arc-node').forEach(el => el.classList.remove('is-hovered'));
    if (state.selectedIndex >= 0) {
      pointNeedleTo(state.selectedIndex);
      updateOculus(MONUMENTS[state.selectedIndex], false);
    } else {
      pointNeedleTo(5); // gentle rest pointing toward mid-arc
      oculusKicker.textContent = 'SELECT A NODE';
      oculusTitle.textContent = 'XII MONUMENTS';
      oculusMeta.textContent = '691 CE — 1653 CE · JERUSALEM TO AGRA';
      oculusInst.textContent = 'CLICK ANY ARCH TO INSPECT & LISTEN';
      oculusActions.hidden = true;
    }
  }

  function updateOculus(m, isPreview) {
    oculusKicker.textContent = `${m.index} · ${m.year} · ${m.region.toUpperCase()}`;
    oculusTitle.textContent = m.name;
    oculusMeta.textContent = m.domeLabel.toUpperCase();
    oculusInst.textContent = `♪ ${m.instrument.name} — ${m.instrument.mode}`;
    oculusActions.hidden = state.selectedIndex < 0 || isPreview && state.selectedIndex !== MONUMENTS.indexOf(m);
    if (!oculusActions.hidden) {
      const playingThis = window.audioEngine.isPlaying && window.audioEngine.currentMonument?.id === m.id;
      oculusPlayBtn.textContent = playingThis ? 'PAUSE' : 'PLAY';
    }
  }

  function selectMonument(index, { openDrawer = true, playAudio = true } = {}) {
    if (index < 0 || index >= MONUMENTS.length) return;
    state.selectedIndex = index;
    const m = MONUMENTS[index];

    $$('.arc-node').forEach((el, i) => el.classList.toggle('is-active', i === index));
    $$('.arc-node-label').forEach((el, i) => el.classList.toggle('is-active', i === index));
    $$('.strip-card').forEach((el, i) => el.classList.toggle('is-active', i === index));

    pointNeedleTo(index);
    updateOculus(m, false);
    renderMonographContent(m, index);

    if (playAudio) {
      window.audioEngine.playMonument(m);
    }
    if (openDrawer) {
      openMonograph();
    }
    updateDockUI();
  }

  function applyArcFilter(filter) {
    state.activeFilter = filter;
    $$('.filter-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === filter));
    MONUMENTS.forEach((m, i) => {
      const show = matchesFilter(m, filter);
      const node = $(`.arc-node[data-index="${i}"]`);
      const lbl = $(`.arc-node-label[data-index="${i}"]`);
      if (node) node.classList.toggle('is-dimmed', !show);
      if (lbl) lbl.classList.toggle('is-dimmed', !show);
    });
  }

  function stepMonument(dir) {
    const visibleIndices = MONUMENTS.map((m, i) => matchesFilter(m, state.activeFilter) ? i : -1).filter(i => i >= 0);
    if (!visibleIndices.length) return;
    if (state.selectedIndex < 0) {
      selectMonument(visibleIndices[0], { openDrawer: state.drawerOpen, playAudio: true });
      return;
    }
    const pos = visibleIndices.indexOf(state.selectedIndex);
    const nextPos = (pos + dir + visibleIndices.length) % visibleIndices.length;
    selectMonument(visibleIndices[nextPos], { openDrawer: state.drawerOpen, playAudio: true });
  }

  // =========================================================================
  // 2. MONOGRAPH DRAWER (WHO / WHEN / MATERIALS & ORIGIN / DOME / AUDIO)
  // =========================================================================
  function renderMonographContent(m, index) {
    monoCounter.textContent = `${m.index} / ${MONUMENTS.length}`;
    monoTopEra.textContent = m.era.toUpperCase();
    const isPlayingThis = window.audioEngine.isPlaying && window.audioEngine.currentMonument?.id === m.id;
    const domeObj = DOME_TYPES.find(d => d.id === m.domeTypeId) || DOME_TYPES[0];

    monoScroll.innerHTML = `
      <div class="mono-hero">
        <div class="mono-plate">
          ${ArchitecturalSVG.renderMonumentElevation(m.id)}
        </div>
        <div>
          <p class="eyebrow">${m.era.toUpperCase()} · ${m.region.toUpperCase()}</p>
          <h2 class="mono-title" id="monoTitle">${m.name}</h2>
          <p class="mono-native">${m.nativeName}</p>
          <p class="mono-desc">${m.shortDesc}</p>
          <div class="mono-stat-grid">
            <div class="mono-stat"><label>CONSTRUCTED</label><span>${m.year}</span></div>
            <div class="mono-stat"><label>DURATION</label><span>${m.duration}</span></div>
            <div class="mono-stat"><label>HEIGHT</label><span>${m.height}</span></div>
            <div class="mono-stat"><label>DOME SPAN</label><span>${m.diameter}</span></div>
            <div class="mono-stat" style="grid-column: 1 / -1;"><label>COORDINATES</label><span>${m.coordinates}</span></div>
          </div>
        </div>
      </div>

      <!-- Era Instrument Audio Card -->
      <div class="mono-audio-card">
        <button type="button" class="mono-play-circle" id="monoPlayBtn" aria-label="Play or pause ${m.instrument.name}">
          ${isPlayingThis ? '❚❚' : '▶'}
        </button>
        <div class="mono-audio-meta">
          <div class="mono-audio-head">
            <h4>${m.instrument.name} — ${m.instrument.subtitle}</h4>
            <span class="audio-source-badge" id="monoAudioBadge">${m.instrument.audioFile ? 'STUDIO INSTRUMENT' : 'SYNTH FALLBACK'}</span>
          </div>
          <p class="mode-line">${m.instrument.mode.toUpperCase()} · ${m.instrument.eraDeveloped.toUpperCase()}</p>
          <p>${m.instrument.culturalNote} <br /><em style="opacity:0.75;">Tuning: ${m.instrument.tuning}</em></p>
        </div>
      </div>

      ${Array.isArray(m.images) && m.images.length ? `
      <!-- Real-Life Photographic Archive -->
      <section class="mono-section-block mono-gallery-section">
        <div class="mono-gallery-head">
          <h3 class="mono-block-head" style="border-bottom:none; padding-bottom:0;">PHOTOGRAPHIC ARCHIVE · REAL-LIFE VIEWS (${m.images.length})</h3>
          <button type="button" class="mono-ctrl-btn gallery-tone-btn" id="galleryToneToggle">${state.photoMonochrome ? 'FULL COLOR' : 'ARCHIVAL B&W'}</button>
        </div>
        <div class="mono-gallery-grid ${state.photoMonochrome ? 'is-mono' : ''}" id="monoGalleryGrid">
          ${m.images.map((img, idx) => `
            <button type="button" class="gallery-card" data-photo-idx="${idx}" aria-label="Inspect photo ${idx + 1}: ${img.caption}">
              <div class="gallery-img-wrap">
                <img src="${img.src}" alt="${m.name} — ${img.caption}" loading="lazy" />
                <span class="gallery-view-tag">${img.view}</span>
              </div>
              <div class="gallery-meta">
                <span class="gallery-caption">${img.caption}</span>
              </div>
            </button>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <!-- Who Built It & Devotion Story -->
      <section class="mono-section-block">
        <h3 class="mono-block-head">I · PATRON, DEDICATION &amp; MASTER BUILDERS</h3>
        <div class="who-grid">
          <div class="who-card">
            <label>PATRON / COMMISSIONED BY</label>
            <p><strong>${m.patron}</strong></p>
            <p style="margin-top:8px;">${m.dedicatedTo}</p>
          </div>
          <div class="who-card">
            <label>ARCHITECTS, ENGINEERS &amp; ARTISANS</label>
            <ul>
              ${m.architects.map(a => `<li>${a}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Materials & Trade Origin Ledger -->
      <section class="mono-section-block">
        <h3 class="mono-block-head">II · MATERIALS &amp; PLACE QUARRIED / BOUGHT FROM</h3>
        <div style="overflow-x:auto;">
          <table class="materials-table">
            <thead>
              <tr>
                <th>MATERIAL</th>
                <th>ORIGIN / TRADE SOURCE</th>
                <th>ARCHITECTURAL ROLE</th>
              </tr>
            </thead>
            <tbody>
              ${m.materials.map(row => `
                <tr>
                  <td>${row.material}</td>
                  <td>${row.origin}</td>
                  <td>${row.role}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Paradise on Earth & Restriction → Innovation -->
      <section class="mono-section-block">
        <h3 class="mono-block-head">III · PARADISE SYMBOLISM &amp; CONSTRAINT GENIUS</h3>
        <div class="mono-essay-pair">
          <div class="essay-box">
            <h4>Paradise on Earth</h4>
            <p>${m.paradiseMeaning}</p>
          </div>
          <div class="essay-box">
            <h4>Restriction → Benefit</h4>
            <p>${m.restrictionToInnovation}</p>
          </div>
        </div>
      </section>

      <!-- Dome Cross-Section Engineering -->
      <section class="mono-section-block">
        <h3 class="mono-block-head">IV · DOME ENGINEERING — ${domeObj.name.toUpperCase()}</h3>
        <div class="mono-dome-box">
          ${ArchitecturalSVG.renderDomeBlueprint(m.domeTypeId, { showGrid: true, showCompass: true, showThrust: true, showCutaway: true })}
          <div>
            <p style="font-size:0.86rem; line-height:1.6; color:var(--ink-soft); margin:0 0 12px;">${m.geometryNote}</p>
            <p style="font-family:var(--font-mono); font-size:0.62rem; color:var(--muted); margin:0 0 14px;">PROPORTION: ${domeObj.ratio} · ${domeObj.transition}</p>
            <button type="button" class="pill-btn primary" id="jumpToDomeBtn">INSPECT IN DOME ATLAS →</button>
          </div>
        </div>
      </section>
    `;

    monoScroll.scrollTop = 0;

    $('#monoPlayBtn')?.addEventListener('click', () => {
      window.audioEngine.togglePlay(m);
    });

    $('#galleryToneToggle')?.addEventListener('click', togglePhotoTone);
    $$('.gallery-card', monoScroll).forEach(card => {
      card.addEventListener('click', () => {
        openLightbox(m, Number(card.dataset.photoIdx));
      });
    });

    $('#jumpToDomeBtn')?.addEventListener('click', () => {
      closeMonograph();
      selectDome(m.domeTypeId);
      document.getElementById('domes')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function openLightbox(monument, photoIdx = 0) {
    if (!monument?.images?.length) return;
    state.lightboxOpen = true;
    state.lightboxImages = monument.images;
    state.lightboxIndex = Math.max(0, Math.min(photoIdx, monument.images.length - 1));
    state.lightboxTitle = monument.name;
    const lb = $('#photoLightbox');
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    renderLightbox();
  }

  function renderLightbox() {
    const imgs = state.lightboxImages;
    if (!imgs.length) return;
    const img = imgs[state.lightboxIndex];
    const lbImg = $('#lbImg');
    $('#lbCounter').textContent = `${String(state.lightboxIndex + 1).padStart(2, '0')} / ${String(imgs.length).padStart(2, '0')}`;
    $('#lbTitle').textContent = state.lightboxTitle.toUpperCase();
    lbImg.src = img.src;
    lbImg.alt = `${state.lightboxTitle} — ${img.caption}`;
    lbImg.classList.toggle('is-mono', state.photoMonochrome);
    $('#lbViewTag').textContent = img.view;
    $('#lbCaption').textContent = img.caption;
    $('#lbCredit').textContent = img.credit || '';
    $('#lbColorToggle').textContent = state.photoMonochrome ? 'FULL COLOR' : 'ARCHIVAL B&W';
  }

  function stepLightbox(dir) {
    if (!state.lightboxOpen || !state.lightboxImages.length) return;
    const len = state.lightboxImages.length;
    state.lightboxIndex = (state.lightboxIndex + dir + len) % len;
    renderLightbox();
  }

  function closeLightbox() {
    state.lightboxOpen = false;
    const lb = $('#photoLightbox');
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
  }

  function togglePhotoTone() {
    state.photoMonochrome = !state.photoMonochrome;
    const label = state.photoMonochrome ? 'FULL COLOR' : 'ARCHIVAL B&W';
    $('#monoGalleryGrid')?.classList.toggle('is-mono', state.photoMonochrome);
    $('#lbImg')?.classList.toggle('is-mono', state.photoMonochrome);
    const gt = $('#galleryToneToggle');
    if (gt) gt.textContent = label;
    const lt = $('#lbColorToggle');
    if (lt) lt.textContent = label;
  }

  function openMonograph() {
    state.drawerOpen = true;
    monographBackdrop.classList.add('is-open');
    monographBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMonograph() {
    state.drawerOpen = false;
    monographBackdrop.classList.remove('is-open');
    monographBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // =========================================================================
  // 3. POPULATE STATIC EDITORIAL GRIDS & INDEX STRIP
  // =========================================================================
  function populateEditorialSections() {
    // Quick strip below semicircle
    const strip = $('#indexStrip');
    strip.innerHTML = MONUMENTS.map((m, i) => `
      <button type="button" class="strip-card" data-index="${i}">
        <span class="strip-num">${m.index}</span>
        <span class="strip-name">${m.name}</span>
        <span class="strip-year">${m.yearNum} CE</span>
      </button>
    `).join('');
    $$('.strip-card', strip).forEach(card => {
      card.addEventListener('click', () => {
        selectMonument(Number(card.dataset.index), { openDrawer: true, playAudio: true });
      });
    });

    // Era Pillars
    $('#eraGrid').innerHTML = ERA_PILLARS.map(e => `
      <article class="era-card">
        <span class="era-date">${e.era}</span>
        <h3>${e.title}</h3>
        <p>${e.summary}</p>
      </article>
    `).join('');

    // Restrictions -> Beauty
    $('#restrictionsGrid').innerHTML = RESTRICTIONS_ESSAYS.map(r => `
      <article class="restriction-card">
        <div class="res-head">
          <span class="res-roman">${r.num}</span>
          <h3>${r.title}</h3>
        </div>
        <div class="res-row">
          <span class="res-tag">CONSTRAINT</span>
          <span>${r.restriction}</span>
        </div>
        <div class="res-row">
          <span class="res-tag">BREAKTHROUGH</span>
          <span>${r.transformation}</span>
        </div>
        <p class="res-example">${r.example}</p>
      </article>
    `).join('');
  }

  // =========================================================================
  // 4. INTERACTIVE PARADISE PLAN (CHAHAR BAGH & HASHT-BIHISHT)
  // =========================================================================
  function initParadisePlan() {
    const activateZone = (zoneKey) => {
      const z = PARADISE_ZONES[zoneKey];
      if (!z) return;
      $$('.plan-zone').forEach(el => el.classList.toggle('active', el.dataset.zone === zoneKey));
      $$('.zone-tab').forEach(el => el.classList.toggle('active', el.dataset.zone === zoneKey));
      $('#zoneDetail').innerHTML = `
        <h3>${z.title}</h3>
        <p class="zone-sub">${z.sub}</p>
        <p>${z.body}</p>
      `;
    };

    $$('.plan-zone').forEach(el => el.addEventListener('click', () => activateZone(el.dataset.zone)));
    $$('.zone-tab').forEach(el => el.addEventListener('click', () => activateZone(el.dataset.zone)));
    activateZone('garden');
  }

  // =========================================================================
  // 5. DOME TYPOLOGY BLUEPRINT LAB
  // =========================================================================
  function selectDome(domeId) {
    state.activeDomeId = domeId;
    const d = DOME_TYPES.find(item => item.id === domeId) || DOME_TYPES[0];
    $$('.dome-sel-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.dome === domeId));

    $('#domeBlueprintView').innerHTML = ArchitecturalSVG.renderDomeBlueprint(d.id, state.domeLayers);
    $('#blueprintCaption').innerHTML = `
      <span>TYPOLOGY: ${d.name.toUpperCase()}</span>
      <span>${d.ratio.toUpperCase()}</span>
    `;

    const matchingMonumentIdx = MONUMENTS.findIndex(m => m.domeTypeId === d.id);
    $('#domeMetaCard').innerHTML = `
      <p class="eyebrow">${d.era.toUpperCase()}</p>
      <h3>${d.name}</h3>
      <p class="dome-arabic">${d.arabic}</p>
      <p style="font-size:0.9rem; line-height:1.62; color:var(--ink-soft); margin:0;">${d.description}</p>
      <div class="dome-spec-list">
        <div class="dome-spec-row"><span>SHELL SYSTEM</span><span>${d.shells}</span></div>
        <div class="dome-spec-row"><span>TRANSITION</span><span>${d.transition}</span></div>
        <div class="dome-spec-row"><span>ENGINEERING</span><span>${d.structuralNotes}</span></div>
        <div class="dome-spec-row"><span>EXEMPLAR</span><span>${d.example}</span></div>
      </div>
      ${matchingMonumentIdx >= 0 ? `<button type="button" class="pill-btn primary" id="openDomeExemplarBtn" style="align-self:flex-start;">OPEN ${MONUMENTS[matchingMonumentIdx].name.toUpperCase()} &amp; LISTEN →</button>` : ''}
    `;

    $('#openDomeExemplarBtn')?.addEventListener('click', () => {
      document.getElementById('rotunda')?.scrollIntoView({ behavior: 'smooth' });
      selectMonument(matchingMonumentIdx, { openDrawer: true, playAudio: true });
    });
  }

  function initDomeLab() {
    $('#domeSelector').innerHTML = DOME_TYPES.map(d => `
      <button type="button" class="dome-sel-btn" data-dome="${d.id}" role="tab">
        <span class="dome-sel-era">${d.era.split('(')[0].trim()}</span>
        <span class="dome-sel-name">${d.name}</span>
      </button>
    `).join('');

    $$('.dome-sel-btn').forEach(btn => {
      btn.addEventListener('click', () => selectDome(btn.dataset.dome));
    });

    $$('.layer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.layer;
        state.domeLayers[key] = !state.domeLayers[key];
        btn.classList.toggle('active', state.domeLayers[key]);
        selectDome(state.activeDomeId);
      });
    });

    selectDome(DOME_TYPES[0].id);
  }

  // =========================================================================
  // 6. REAL-TIME MONOCHROME GEOMETRIC VISUALIZERS (OCULUS + DOCK)
  // =========================================================================
  function startVisualizers() {
    const oculusCanvas = $('#oculusCanvas');
    const oCtx = oculusCanvas.getContext('2d');
    const dockCanvas = $('#dockVisualizer');
    const dCtx = dockCanvas.getContext('2d');
    let phase = 0;

    function getInkColor() {
      return getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#f3f3ef';
    }

    function frame() {
      phase += 0.004;
      const ink = getInkColor();
      const freq = window.audioEngine.isPlaying ? window.audioEngine.getFrequencyData() : null;

      // 1) Central Oculus Rotating Geometric Star + Audio Pulse Ring
      const ow = oculusCanvas.width;
      const oh = oculusCanvas.height;
      const cx = ow / 2;
      const cy = oh / 2;
      oCtx.clearRect(0, 0, ow, oh);
      oCtx.save();
      oCtx.translate(cx, cy);
      oCtx.strokeStyle = ink;

      // Rotating faint 12-point Islamic mandala halo
      oCtx.save();
      oCtx.rotate(phase);
      oCtx.globalAlpha = 0.14;
      oCtx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        oCtx.rotate(Math.PI / 6);
        oCtx.strokeRect(-92, -92, 184, 184);
      }
      oCtx.restore();

      // Radial frequency bars along circular crown when audio is playing
      const bars = 64;
      const baseR = 132;
      oCtx.globalAlpha = freq ? 0.55 : 0.16;
      oCtx.lineWidth = 1.6;
      for (let i = 0; i < bars; i++) {
        const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const amp = freq ? (freq[Math.floor((i / bars) * 48)] / 255) * 26 : 3 + Math.sin(phase * 8 + i * 0.4) * 2;
        const x1 = Math.cos(a) * baseR;
        const y1 = Math.sin(a) * baseR;
        const x2 = Math.cos(a) * (baseR + amp);
        const y2 = Math.sin(a) * (baseR + amp);
        oCtx.beginPath();
        oCtx.moveTo(x1, y1);
        oCtx.lineTo(x2, y2);
        oCtx.stroke();
      }
      oCtx.restore();

      // 2) Dock Geometric Bar Visualizer
      const dw = dockCanvas.width;
      const dh = dockCanvas.height;
      dCtx.clearRect(0, 0, dw, dh);
      dCtx.fillStyle = ink;
      const count = 32;
      const step = dw / count;
      for (let i = 0; i < count; i++) {
        const norm = freq ? freq[i * 2] / 255 : 0.08 + Math.abs(Math.sin(phase * 4 + i * 0.35)) * 0.08;
        const h = Math.max(2, norm * (dh - 6));
        dCtx.globalAlpha = freq ? 0.25 + norm * 0.72 : 0.2;
        dCtx.fillRect(i * step + 2, (dh - h) / 2, step - 4, h);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  // =========================================================================
  // 7. AUDIO DOCK & UI SYNCHRONIZATION
  // =========================================================================
  function updateDockUI() {
    const engine = window.audioEngine;
    const m = engine.currentMonument || (state.selectedIndex >= 0 ? MONUMENTS[state.selectedIndex] : null);
    dockPlayIcon.textContent = engine.isPlaying ? '❚❚' : '▶';

    if (m) {
      dockTrack.textContent = `${m.instrument.name} — ${m.instrument.trackTitle}`;
      dockSub.textContent = `${m.name} (${m.year}) · ${m.instrument.mode}`;
    } else {
      dockTrack.textContent = 'No Monument Selected';
      dockSub.textContent = 'Click any node along the semicircle arc to begin';
    }

    const monoPlay = $('#monoPlayBtn');
    if (monoPlay && m) {
      const sameOpen = state.selectedIndex >= 0 && MONUMENTS[state.selectedIndex].id === m.id;
      if (sameOpen) monoPlay.textContent = engine.isPlaying ? '❚❚' : '▶';
    }
    const monoBadge = $('#monoAudioBadge');
    if (monoBadge && state.selectedIndex >= 0) {
      const openM = MONUMENTS[state.selectedIndex];
      const usingStudio = engine.audioMode === 'studio' && !!openM.instrument.audioFile && engine.currentMonument?.id === openM.id;
      monoBadge.textContent = usingStudio || (openM.instrument.audioFile && engine.audioMode !== 'synth')
        ? 'STUDIO INSTRUMENT'
        : 'SYNTH FALLBACK';
    }

    if (state.selectedIndex >= 0 && !oculusActions.hidden) {
      const active = MONUMENTS[state.selectedIndex];
      const playingThis = engine.isPlaying && engine.currentMonument?.id === active.id;
      oculusPlayBtn.textContent = playingThis ? 'PAUSE' : 'PLAY';
    }

    $('#audioQuickLabel').textContent = engine.isMuted ? 'MUTED' : 'SOUND ON';
    const w1 = $('#soundWave1');
    const w2 = $('#soundWave2');
    if (w1) w1.style.opacity = engine.isMuted ? '0.15' : '1';
    if (w2) w2.style.opacity = engine.isMuted ? '0.15' : '1';
  }

  function toggleAutoTour() {
    const btn = $('#tourToggleBtn');
    const label = $('#tourBtnLabel');
    if (state.tourActive) {
      state.tourActive = false;
      clearInterval(state.tourTimer);
      state.tourTimer = null;
      btn.classList.remove('running');
      label.textContent = 'AUTO-TOUR ARC';
      return;
    }
    state.tourActive = true;
    btn.classList.add('running');
    label.textContent = 'STOP TOUR';
    if (state.selectedIndex < 0) {
      selectMonument(0, { openDrawer: false, playAudio: true });
    } else {
      stepMonument(1);
    }
    state.tourTimer = setInterval(() => {
      if (!state.drawerOpen) {
        stepMonument(1);
      }
    }, 9500);
  }

  // =========================================================================
  // 8. BOOTSTRAP & EVENT BINDINGS
  // =========================================================================
  function init() {
    // Brand star emblem
    $('#headerStar').innerHTML = ArchitecturalSVG.renderGeometricStar(28, 8);

    // Restore theme
    const savedTheme = localStorage.getItem('qubba-theme') || 'obsidian';
    document.documentElement.setAttribute('data-theme', savedTheme);
    $('#themeLabel').textContent = savedTheme === 'vellum' ? 'OBSIDIAN' : 'VELLUM';

    buildSemicircle();
    populateEditorialSections();
    initParadisePlan();
    initDomeLab();
    pointNeedleTo(5);

    // Hook audio engine state callback
    window.audioEngine.onStateChange = updateDockUI;

    // Header Controls
    $('#themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'obsidian' ? 'vellum' : 'obsidian';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('qubba-theme', next);
      $('#themeLabel').textContent = next === 'vellum' ? 'OBSIDIAN' : 'VELLUM';
    });

    $('#audioQuickToggle').addEventListener('click', () => {
      window.audioEngine.toggleMute();
    });

    // Filters & Auto Tour
    $$('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => applyArcFilter(btn.dataset.filter));
    });
    $('#tourToggleBtn').addEventListener('click', toggleAutoTour);

    // Oculus controls
    $('#oculusPrevBtn').addEventListener('click', () => stepMonument(-1));
    $('#oculusNextBtn').addEventListener('click', () => stepMonument(1));
    $('#oculusOpenBtn').addEventListener('click', () => {
      if (state.selectedIndex >= 0) openMonograph();
    });
    oculusPlayBtn.addEventListener('click', () => {
      if (state.selectedIndex >= 0) window.audioEngine.togglePlay(MONUMENTS[state.selectedIndex]);
    });

    // Monograph drawer controls
    $('#monoCloseBtn').addEventListener('click', closeMonograph);
    $('#monoPrevBtn').addEventListener('click', () => stepMonument(-1));
    $('#monoNextBtn').addEventListener('click', () => stepMonument(1));
    monographBackdrop.addEventListener('click', (e) => {
      if (e.target === monographBackdrop) closeMonograph();
    });

    // Bottom Dock controls
    dockPlayBtn.addEventListener('click', () => {
      const target = window.audioEngine.currentMonument || MONUMENTS[Math.max(0, state.selectedIndex)];
      if (state.selectedIndex < 0) selectMonument(0, { openDrawer: false, playAudio: true });
      else window.audioEngine.togglePlay(target);
    });

    $$('.style-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.style-btn').forEach(b => b.classList.toggle('active', b === btn));
        window.audioEngine.setPhraseStyle(btn.dataset.style);
      });
    });

    $('#dockVolume').addEventListener('input', (e) => {
      window.audioEngine.setVolume(parseFloat(e.target.value));
    });

    // Lightbox controls
    $('#lbCloseBtn')?.addEventListener('click', closeLightbox);
    $('#lbPrevBtn')?.addEventListener('click', () => stepLightbox(-1));
    $('#lbNextBtn')?.addEventListener('click', () => stepLightbox(1));
    $('#lbColorToggle')?.addEventListener('click', togglePhotoTone);
    $('#photoLightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'photoLightbox') closeLightbox();
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (state.lightboxOpen) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') stepLightbox(1);
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        return;
      }
      if (e.key === 'Escape' && state.drawerOpen) closeMonograph();
      else if (e.key === 'ArrowRight' && (state.drawerOpen || state.selectedIndex >= 0)) stepMonument(1);
      else if (e.key === 'ArrowLeft' && (state.drawerOpen || state.selectedIndex >= 0)) stepMonument(-1);
    });

    // Highlight active section nav link while scrolling
    const navLinks = $$('.nav-link');
    const sections = ['rotunda', 'origins', 'restrictions', 'paradise', 'domes'].map(id => document.getElementById(id));
    window.addEventListener('scroll', () => {
      const y = window.scrollY + 140;
      let cur = 'rotunda';
      sections.forEach(sec => {
        if (sec && sec.offsetTop <= y) cur = sec.id;
      });
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
    }, { passive: true });

    startVisualizers();
    updateDockUI();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
