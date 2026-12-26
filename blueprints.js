/**
 * QUBBA & GEOMETRY — Bespoke Monochrome Architectural SVG Plates & Dome Blueprints
 * Precision drafting-style architectural elevations (zero external images needed),
 * crisp at any resolution and seamlessly adaptive between Obsidian Dark & Vellum Light modes.
 */

const ArchitecturalSVG = {
  /**
   * Reusable fine geometric star lattice helper
   */
  starPath(cx, cy, rOuter, rInner, points) {
    let d = '';
    for (let i = 0; i < points * 2; i++) {
      const a = (i * Math.PI) / points - Math.PI / 2;
      const r = i % 2 === 0 ? rOuter : rInner;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d + 'Z';
  },

  /**
   * Generates a bespoke 320x240 architectural elevation plate for any of the 12 monuments
   */
  renderMonumentElevation(id) {
    const plates = {
      'dome-of-the-rock': `
        <path d="M96 140 L96 105 C96 62 128 38 160 28 C192 38 224 62 224 105 L224 140 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <path d="M160 12 L160 28 M154 16 C157 10 163 10 166 16" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="160" cy="21" r="2.2" fill="currentColor"/>
        <!-- Dome vertical meridian lines -->
        <path d="M160 28 L160 140 M132 45 C120 75 118 110 118 140 M188 45 C200 75 202 110 202 140" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.45"/>
        <!-- Drum with clerestory arches -->
        <rect x="92" y="122" width="136" height="22" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        ${[102,118,134,150,166,182,198,214].map(x => `<path d="M${x} 144 L${x} 131 Q${x+4} 125 ${x+8} 131 L${x+8} 144" fill="none" stroke="currentColor" stroke-width="0.9"/>`).join('')}
        <!-- Octagonal body -->
        <rect x="38" y="144" width="244" height="58" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="94" y1="144" x2="94" y2="202" stroke="currentColor" stroke-width="1"/>
        <line x1="226" y1="144" x2="226" y2="202" stroke="currentColor" stroke-width="1"/>
        <!-- Blind arcades -->
        ${[46,62,78,104,124,144,164,184,204,234,250,266].map(x => `<path d="M${x} 184 L${x} 160 Q${x+5} 152 ${x+10} 160 L${x+10} 184" fill="none" stroke="currentColor" stroke-width="0.85" opacity="0.8"/>`).join('')}
        <!-- Lower marble dado -->
        <line x1="38" y1="184" x2="282" y2="184" stroke="currentColor" stroke-width="1"/>
        <!-- Calligraphic frieze band -->
        <rect x="38" y="144" width="244" height="7" fill="none" stroke="currentColor" stroke-width="0.8"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
        <path d="M55 202 L55 210 M265 202 L265 210 M20 210 L300 210" stroke="currentColor" stroke-width="0.8" opacity="0.6"/>
      `,

      'qubbat-al-sulaibiya': `
        <!-- Central pointed brick dome -->
        <path d="M126 112 L126 88 C126 62 145 45 160 36 C175 45 194 62 194 88 L194 112 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="160" y1="22" x2="160" y2="36" stroke="currentColor" stroke-width="1.3"/>
        <rect x="118" y="112" width="84" height="20" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <!-- Octagonal stepped ambulatory -->
        <polygon points="56,196 56,138 96,132 224,132 264,138 264,196" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="96" y1="132" x2="96" y2="196" stroke="currentColor" stroke-width="0.9"/>
        <line x1="224" y1="132" x2="224" y2="196" stroke="currentColor" stroke-width="0.9"/>
        <!-- Pointed Abbasid arcade -->
        ${[68,108,132,156,180,204,236].map(x => `<path d="M${x} 196 L${x} 158 Q${x+8} 142 ${x+16} 158 L${x+16} 196" fill="var(--bg)" stroke="currentColor" stroke-width="1.05"/>`).join('')}
        <!-- Desert plateau horizon & subtle step shadow -->
        <line x1="16" y1="196" x2="304" y2="196" stroke="currentColor" stroke-width="1.6"/>
        <line x1="36" y1="205" x2="284" y2="205" stroke="currentColor" stroke-width="0.6" stroke-dasharray="4 4" opacity="0.6"/>
        <!-- Subtle mudbrick texture courses -->
        ${[138,144,150].map(y => `<line x1="96" y1="${y}" x2="224" y2="${y}" stroke="currentColor" stroke-width="0.4" opacity="0.35"/>`).join('')}
      `,

      'samanid-mausoleum': `
        <!-- Central hemispherical brick dome -->
        <path d="M108 102 A52 46 0 0 1 212 102 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="160" y1="44" x2="160" y2="56" stroke="currentColor" stroke-width="1.2"/>
        <!-- Small corner domes -->
        <path d="M78 104 A14 14 0 0 1 106 104 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.2"/>
        <path d="M214 104 A14 14 0 0 1 242 104 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Woven brick cube (3° battered walls) -->
        <polygon points="74,200 84,104 236,104 246,200" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <!-- Upper perforated gallery arcade -->
        <rect x="85" y="109" width="150" height="16" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        ${[92,106,120,134,148,162,176,190,204,218].map(x => `<path d="M${x} 125 L${x} 116 Q${x+4} 111 ${x+8} 116 L${x+8} 125" fill="none" stroke="currentColor" stroke-width="0.8"/>`).join('')}
        <!-- Deep central arched portal -->
        <rect x="128" y="132" width="64" height="68" fill="none" stroke="currentColor" stroke-width="1.2"/>
        <path d="M138 200 L138 156 Q160 132 182 156 L182 200 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <path d="M148 200 L148 164 Q160 148 172 164 L172 200" fill="none" stroke="currentColor" stroke-width="0.85"/>
        <!-- Engaged corner columns -->
        <path d="M74 200 L84 104 L92 104 L84 200 M246 200 L236 104 L228 104 L236 200" fill="none" stroke="currentColor" stroke-width="0.9"/>
        <!-- Basketweave geometric brick diamonds -->
        ${[100,114,198,212].map(x => [140,156,172,188].map(y => `<polygon points="${x},${y-5} ${x+5},${y} ${x},${y+5} ${x-5},${y}" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.6"/>`).join('')).join('')}
        <line x1="28" y1="200" x2="292" y2="200" stroke="currentColor" stroke-width="1.6"/>
      `,

      'dome-of-soltaniyeh': `
        <!-- Monumental pointed double-shell egg dome -->
        <path d="M110 124 C108 72 128 36 160 18 C192 36 212 72 210 124 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <path d="M126 124 C126 82 140 52 160 36 C180 52 194 82 194 124" fill="none" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.55"/>
        <line x1="160" y1="6" x2="160" y2="18" stroke="currentColor" stroke-width="1.2"/>
        <!-- Ring of slender minarets (4 visible elevations) -->
        ${[84,104,210,230].map(x => `<rect x="${x}" y="82" width="6" height="46" fill="var(--bg)" stroke="currentColor" stroke-width="1"/><path d="M${x-1} 82 L${x+3} 74 L${x+7} 82 Z" fill="currentColor"/>`).join('')}
        <!-- High octagonal body & gallery -->
        <rect x="78" y="124" width="164" height="78" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="120" y1="124" x2="120" y2="202" stroke="currentColor" stroke-width="1"/>
        <line x1="200" y1="124" x2="200" y2="202" stroke="currentColor" stroke-width="1"/>
        <!-- Clerestory arched gallery -->
        <rect x="78" y="124" width="164" height="22" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        ${[86,98,110,126,138,150,162,174,186,206,218,230].map(x => `<path d="M${x} 146 L${x} 133 Q${x+3} 127 ${x+6} 133 L${x+6} 146" fill="none" stroke="currentColor" stroke-width="0.75"/>`).join('')}
        <!-- Monumental pointed niches -->
        ${[86,128,162,208].map((x, i) => `<path d="M${x} 202 L${x} 166 Q${x+(i===0||i===3?12:14)} 150 ${x+(i===0||i===3?24:28)} 166 L${x+(i===0||i===3?24:28)} 202" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>`).join('')}
        <line x1="24" y1="202" x2="296" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'shah-rukn-e-alam': `
        <!-- Top hemispherical white dome + lotus finial -->
        <path d="M114 96 A46 42 0 0 1 206 96 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="160" y1="36" x2="160" y2="54" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="160" cy="48" r="3" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        <!-- Middle octagonal drum tier with crenellations -->
        <rect x="102" y="96" width="116" height="36" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
        ${[108,124,140,156,172,188,204].map(x => `<path d="M${x} 128 L${x} 109 Q${x+4} 102 ${x+8} 109 L${x+8} 128" fill="none" stroke="currentColor" stroke-width="0.9"/>`).join('')}
        <!-- Massive battered lower octagonal base -->
        <polygon points="62,202 82,132 238,132 258,202" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <!-- Corner tapered defensive buttress towers -->
        <polygon points="56,202 74,126 84,126 70,202" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <polygon points="264,202 246,126 236,126 250,202" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <path d="M73 126 L79 116 L85 126 Z M235 126 L241 116 L247 126 Z" fill="currentColor"/>
        <!-- Recessed arched entrance & wood band -->
        <path d="M138 202 L138 158 Q160 138 182 158 L182 202 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
        <line x1="80" y1="145" x2="240" y2="145" stroke="currentColor" stroke-width="0.8" stroke-dasharray="5 3"/>
        <line x1="72" y1="172" x2="138" y2="172" stroke="currentColor" stroke-width="0.7" opacity="0.6"/>
        <line x1="182" y1="172" x2="248" y2="172" stroke="currentColor" stroke-width="0.7" opacity="0.6"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'sultan-hassan': `
        <!-- Towering soaring Mamluk minaret (right) -->
        <rect x="228" y="34" width="22" height="168" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
        <rect x="232" y="16" width="14" height="18" fill="var(--bg)" stroke="currentColor" stroke-width="1.1"/>
        <path d="M232 16 Q239 2 246 16 Z" fill="currentColor"/>
        <line x1="224" y1="82" x2="254" y2="82" stroke="currentColor" stroke-width="1.5"/>
        <line x1="225" y1="130" x2="253" y2="130" stroke="currentColor" stroke-width="1.3"/>
        <!-- High pointed Mamluk mausoleum dome -->
        <path d="M116 116 C116 66 138 40 160 28 C182 40 204 66 204 116 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="160" y1="14" x2="160" y2="28" stroke="currentColor" stroke-width="1.2"/>
        <!-- Massive stone canyon walls -->
        <rect x="52" y="116" width="176" height="86" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <!-- Trefoil crenellations along parapet -->
        ${[58,72,86,100,114,128,142,156,170,184,198,212].map(x => `<path d="M${x} 116 L${x} 109 Q${x+5} 104 ${x+10} 109 L${x+10} 116" fill="var(--bg)" stroke="currentColor" stroke-width="0.9"/>`).join('')}
        <!-- Deep recessed vertical niches & portal -->
        ${[64,84,104,196].map(x => `<rect x="${x}" y="128" width="12" height="62" fill="var(--bg)" stroke="currentColor" stroke-width="0.85"/>`).join('')}
        <path d="M134 202 L134 142 Q160 120 186 142 L186 202 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <!-- Muqarnas portal hint -->
        <path d="M144 148 L160 132 L176 148 M148 156 L160 144 L172 156" fill="none" stroke="currentColor" stroke-width="0.8"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'gur-e-amir': `
        <!-- Iconic 64-ribbed bulbous fluted dome -->
        <path d="M116 106 C100 84 106 48 160 22 C214 48 220 84 204 106 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <!-- Deep fluted vertical ribs -->
        ${[-38,-28,-18,-9,0,9,18,28,38].map(dx => `<path d="M${160+dx*0.95} 106 C${160+dx*1.35} 82 ${160+dx*1.15} 52 160 22" fill="none" stroke="currentColor" stroke-width="${dx===0?'1':'0.75'}" opacity="0.78"/>`).join('')}
        <line x1="160" y1="8" x2="160" y2="22" stroke="currentColor" stroke-width="1.3"/>
        <!-- Tall cylindrical drum with calligraphic Kufic band -->
        <rect x="116" y="106" width="88" height="36" fill="var(--bg)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="116" y1="117" x2="204" y2="117" stroke="currentColor" stroke-width="0.8"/>
        <line x1="116" y1="131" x2="204" y2="131" stroke="currentColor" stroke-width="0.8"/>
        ${[124,136,148,160,172,184,196].map(x => `<rect x="${x-2}" y="120" width="4" height="8" fill="none" stroke="currentColor" stroke-width="0.65"/>`).join('')}
        <!-- Flanking minarets -->
        <rect x="52" y="92" width="12" height="110" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <rect x="256" y="92" width="12" height="110" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <!-- Octagonal mausoleum chamber behind iwan -->
        <rect x="78" y="142" width="164" height="60" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <!-- Pointed central pishtaq portal -->
        <rect x="128" y="138" width="64" height="64" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
        <path d="M138 202 L138 164 Q160 144 182 164 L182 202 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.2"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'sultan-qaitbay': `
        <!-- Carved star-arabesque stone dome -->
        <path d="M98 122 C98 76 124 46 154 26 C184 46 210 76 210 122 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <line x1="154" y1="12" x2="154" y2="26" stroke="currentColor" stroke-width="1.2"/>
        <circle cx="154" cy="14" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
        <!-- Interlaced geometric star strapwork directly across stone dome -->
        <path d="M154 26 L124 72 L154 122 L184 72 Z" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.75"/>
        <path d="M154 44 L106 94 L154 114 L202 94 Z" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.65"/>
        <path d="${this.starPath(154, 78, 18, 8, 8)}" fill="none" stroke="currentColor" stroke-width="0.8"/>
        <path d="${this.starPath(126, 98, 10, 4.5, 6)}" fill="none" stroke="currentColor" stroke-width="0.7" opacity="0.75"/>
        <path d="${this.starPath(182, 98, 10, 4.5, 6)}" fill="none" stroke="currentColor" stroke-width="0.7" opacity="0.75"/>
        <!-- Tiered delicate Mamluk minaret -->
        <rect x="234" y="42" width="16" height="160" fill="var(--bg)" stroke="currentColor" stroke-width="1.3"/>
        <rect x="230" y="96" width="24" height="5" fill="currentColor"/>
        <path d="M235 42 L242 22 L249 42 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.1"/>
        <!-- Ablaq striped mausoleum cube -->
        <rect x="74" y="122" width="160" height="80" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        ${[138,154,170,186].map(y => `<line x1="74" y1="${y}" x2="234" y2="${y}" stroke="currentColor" stroke-width="0.75" opacity="0.45"/>`).join('')}
        <!-- Deep corner stepped transitions -->
        <polygon points="88,122 104,106 104,122" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        <polygon points="220,122 204,106 204,122" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        <!-- Triple clerestory windows -->
        <circle cx="154" cy="144" r="6" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        <path d="M136 174 L136 156 Q142 148 148 156 L148 174 Z M160 174 L160 156 Q166 148 172 156 L172 174 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'turbe-hurrem-sultan': `
        <!-- Serene low hemispherical Ottoman lead dome -->
        <path d="M98 112 A62 48 0 0 1 222 112 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <line x1="160" y1="48" x2="160" y2="64" stroke="currentColor" stroke-width="1.3"/>
        <path d="M156 51 A4 4 0 1 1 164 51" fill="none" stroke="currentColor" stroke-width="1"/>
        <!-- Thin lead sheet seam ribs -->
        ${[-42,-28,-14,0,14,28,42].map(dx => `<path d="M${160+dx} 112 Q${160+dx*0.55} 78 160 64" fill="none" stroke="currentColor" stroke-width="0.45" opacity="0.45"/>`).join('')}
        <!-- Clean ashlar cornice -->
        <rect x="74" y="112" width="172" height="8" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Classical octagonal stone facade -->
        <rect x="78" y="120" width="164" height="82" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="126" y1="120" x2="126" y2="202" stroke="currentColor" stroke-width="0.9"/>
        <line x1="194" y1="120" x2="194" y2="202" stroke="currentColor" stroke-width="0.9"/>
        <!-- Double-tier symmetrical Ottoman windows -->
        ${[92,140,164,208].map(x => `<rect x="${x}" y="162" width="16" height="24" fill="var(--bg)" stroke="currentColor" stroke-width="1"/><path d="M${x} 152 Q${x+8} 138 ${x+16} 152 Z" fill="var(--bg)" stroke="currentColor" stroke-width="0.9"/>`).join('')}
        <!-- Entrance portico roof overhang -->
        <path d="M114 148 L122 136 L198 136 L206 148 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.1"/>
        <line x1="20" y1="202" x2="300" y2="202" stroke="currentColor" stroke-width="1.6"/>
      `,

      'humayuns-tomb': `
        <!-- Double-shelled pointed Persian dome -->
        <path d="M126 102 C122 68 138 44 160 32 C182 44 198 68 194 102 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.6"/>
        <line x1="160" y1="18" x2="160" y2="32" stroke="currentColor" stroke-width="1.2"/>
        <rect x="126" y="102" width="68" height="16" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Chhatri rooftop pavilions -->
        ${[88,216].map(x => `<path d="M${x} 118 A10 8 0 0 1 ${x+20} 118 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1"/><line x1="${x+2}" y1="118" x2="${x+2}" y2="128" stroke="currentColor" stroke-width="0.9"/><line x1="${x+18}" y1="118" x2="${x+18}" y2="128" stroke="currentColor" stroke-width="0.9"/>`).join('')}
        <!-- Main octagonal-cornered tomb facade -->
        <rect x="64" y="128" width="192" height="52" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <!-- High central pishtaq -->
        <rect x="128" y="114" width="64" height="66" fill="var(--bg)" stroke="currentColor" stroke-width="1.5"/>
        <path d="M140 180 L140 144 Q160 124 180 144 L180 180 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.2"/>
        <!-- Flanking arched iwans -->
        ${[74,98,204,228].map(x => `<path d="M${x} 180 L${x} 152 Q${x+8} 140 ${x+16} 152 L${x+16} 180" fill="var(--bg)" stroke="currentColor" stroke-width="1"/>`).join('')}
        <!-- Monumental arched plinth -->
        <rect x="34" y="180" width="252" height="22" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
        ${[42,64,86,108,130,152,174,196,218,240,262].map(x => `<path d="M${x} 202 L${x} 190 Q${x+6} 184 ${x+12} 190 L${x+12} 202" fill="none" stroke="currentColor" stroke-width="0.8"/>`).join('')}
        <!-- Chahar Bagh reflecting water channel -->
        <line x1="16" y1="202" x2="304" y2="202" stroke="currentColor" stroke-width="1.6"/>
        <polygon points="146,202 174,202 192,226 128,226" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.65"/>
        <line x1="160" y1="202" x2="160" y2="226" stroke="currentColor" stroke-width="0.5" stroke-dasharray="2 3" opacity="0.55"/>
      `,

      'itimad-ud-daulah': `
        <!-- Curved Bangla-style vaulted canopy pavilion (top) -->
        <path d="M126 112 Q160 88 194 112 L190 128 L130 128 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="142" y1="102" x2="142" y2="92" stroke="currentColor" stroke-width="1"/>
        <line x1="178" y1="102" x2="178" y2="92" stroke="currentColor" stroke-width="1"/>
        <!-- Corner squat octagonal towers crowned by delicate chhatris -->
        ${[76,220].map(x => `
          <rect x="${x}" y="128" width="24" height="72" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.4"/>
          <path d="M${x-2} 112 A14 11 0 0 1 ${x+26} 112 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
          <line x1="${x+2}" y1="112" x2="${x+2}" y2="128" stroke="currentColor" stroke-width="0.9"/>
          <line x1="${x+22}" y1="112" x2="${x+22}" y2="128" stroke="currentColor" stroke-width="0.9"/>
          <line x1="${x+12}" y1="95" x2="${x+12}" y2="101" stroke="currentColor" stroke-width="1"/>
        `).join('')}
        <!-- Delicate square white marble pavilion -->
        <rect x="100" y="132" width="120" height="68" fill="var(--bg)" stroke="currentColor" stroke-width="1.5"/>
        <!-- Perforated jali latticework arches -->
        ${[108,142,184].map((x, i) => `
          <path d="M${x} 200 L${x} 162 Q${x+(i===1?18:14)} 144 ${x+(i===1?36:28)} 162 L${x+(i===1?36:28)} 200 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1"/>
          <line x1="${x+4}" y1="172" x2="${x+(i===1?32:24)}" y2="172" stroke="currentColor" stroke-width="0.45" opacity="0.5"/>
          <line x1="${x+4}" y1="184" x2="${x+(i===1?32:24)}" y2="184" stroke="currentColor" stroke-width="0.45" opacity="0.5"/>
          <line x1="${x+(i===1?18:14)}" y1="156" x2="${x+(i===1?18:14)}" y2="200" stroke="currentColor" stroke-width="0.45" opacity="0.5"/>
        `).join('')}
        <!-- Crisp reflection pool -->
        <line x1="20" y1="200" x2="300" y2="200" stroke="currentColor" stroke-width="1.6"/>
        <line x1="92" y1="210" x2="228" y2="210" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 4" opacity="0.55"/>
        <line x1="112" y1="219" x2="208" y2="219" stroke="currentColor" stroke-width="0.45" stroke-dasharray="2 5" opacity="0.4"/>
      `,

      'taj-mahal': `
        <!-- Towering Lotus-Crowned Onion (Amrud) Dome -->
        <path d="M132 104 C118 84 124 52 160 32 C196 52 202 84 188 104 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.7"/>
        <!-- Inverted lotus finial & spire -->
        <path d="M150 38 Q160 28 170 38" fill="none" stroke="currentColor" stroke-width="1"/>
        <line x1="160" y1="10" x2="160" y2="32" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="160" cy="24" r="2.2" fill="currentColor"/>
        <circle cx="160" cy="17" r="1.6" fill="currentColor"/>
        <!-- High cylindrical drum -->
        <rect x="132" y="104" width="56" height="20" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
        <!-- Corner chhatris -->
        ${[102,196].map(x => `<path d="M${x} 118 A11 9 0 0 1 ${x+22} 118 Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.1"/><line x1="${x+2}" y1="118" x2="${x+2}" y2="128" stroke="currentColor" stroke-width="0.8"/><line x1="${x+20}" y1="118" x2="${x+20}" y2="128" stroke="currentColor" stroke-width="0.8"/>`).join('')}
        <!-- Bilateral symmetric marble tomb -->
        <rect x="82" y="128" width="156" height="58" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.5"/>
        <!-- Monumental central pishtaq arch -->
        <rect x="132" y="114" width="56" height="72" fill="var(--bg)" stroke="currentColor" stroke-width="1.5"/>
        <path d="M142 186 L142 146 Q160 124 178 146 L178 186 Z" fill="var(--plate-fill)" stroke="currentColor" stroke-width="1.25"/>
        <!-- Stacked double side niches -->
        ${[90,110,194,214].map(x => `
          <path d="M${x} 156 L${x} 140 Q${x+6} 132 ${x+12} 140 L${x+12} 156 Z" fill="var(--bg)" stroke="currentColor" stroke-width="0.85"/>
          <path d="M${x} 184 L${x} 166 Q${x+6} 158 ${x+12} 166 L${x+12} 184 Z" fill="var(--bg)" stroke="currentColor" stroke-width="0.85"/>
        `).join('')}
        <!-- Four slender outward-tilted minarets (front pair + subtle rear pair) -->
        <polygon points="36,196 42,88 48,88 46,196" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
        <line x1="36" y1="158" x2="50" y2="158" stroke="currentColor" stroke-width="1"/><line x1="38" y1="122" x2="50" y2="122" stroke="currentColor" stroke-width="1"/>
        <path d="M39 88 A5.5 5 0 0 1 50 88 Z" fill="var(--bg)" stroke="currentColor" stroke-width="0.9"/>
        <polygon points="284,196 278,88 272,88 274,196" fill="var(--bg)" stroke="currentColor" stroke-width="1.2"/>
        <line x1="270" y1="158" x2="284" y2="158" stroke="currentColor" stroke-width="1"/><line x1="270" y1="122" x2="282" y2="122" stroke="currentColor" stroke-width="1"/>
        <path d="M270 88 A5.5 5 0 0 1 281 88 Z" fill="var(--bg)" stroke="currentColor" stroke-width="0.9"/>
        <!-- Marble plinth -->
        <rect x="30" y="186" width="260" height="14" fill="var(--bg)" stroke="currentColor" stroke-width="1.5"/>
        <!-- Mirror reflection pool (Al-Kawthar) -->
        <polygon points="146,200 174,200 198,232 122,232" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.65"/>
        <!-- Delicate mirrored silhouette -->
        <path d="M148 206 C142 214 148 224 160 229 C172 224 178 214 172 206" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.45" stroke-dasharray="2 2"/>
      `
    };

    const body = plates[id] || plates['taj-mahal'];
    return `
      <svg viewBox="0 0 320 240" class="elevation-svg" aria-hidden="true">
        <!-- Subtle architectural drafting registration marks -->
        <line x1="160" y1="6" x2="160" y2="234" stroke="currentColor" stroke-width="0.35" stroke-dasharray="3 5" opacity="0.32"/>
        <line x1="16" y1="140" x2="304" y2="140" stroke="currentColor" stroke-width="0.25" stroke-dasharray="2 6" opacity="0.22"/>
        <path d="M12 20 L12 12 L20 12 M300 12 L308 12 L308 20 M12 220 L12 228 L20 228 M300 228 L308 228 L308 220" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.5"/>
        ${body}
      </svg>
    `;
  },

  /**
   * Interactive CAD Blueprint Cross-Section for Dome Typologies
   * Layers toggleable via options: { showGrid, showCompass, showThrust, showCutaway }
   */
  renderDomeBlueprint(domeId, opts = { showGrid: true, showCompass: true, showThrust: true, showCutaway: true }) {
    const shapes = {
      'wooden-double': {
        outer: 'M95 162 L95 130 C95 82 128 52 160 40 C192 52 225 82 225 130 L225 162',
        inner: 'M108 162 L108 134 C108 98 134 74 160 66 C186 74 212 98 212 134 L212 162',
        ribs: 'M102 128 L114 128 M112 98 L124 104 M134 70 L142 80 M186 70 L178 80 M208 98 L196 104 M218 128 L206 128',
        base: `<rect x="86" y="162" width="148" height="44" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="108" y="162" width="104" height="44" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3"/>`
      },
      'squinch-hemi': {
        outer: 'M88 156 A72 68 0 0 1 232 156',
        inner: 'M102 156 A58 54 0 0 1 218 156',
        ribs: 'M88 156 L112 178 M232 156 L208 178',
        base: `<polygon points="74,208 82,156 238,156 246,208" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M102 176 Q116 158 128 176 M192 176 Q204 158 218 176" fill="none" stroke="currentColor" stroke-width="0.9"/>`
      },
      'pointed-double': {
        outer: 'M102 158 C96 98 122 54 160 28 C198 54 224 98 218 158',
        inner: 'M118 158 C118 112 134 80 160 62 C186 80 202 112 202 158',
        ribs: 'M108 128 L124 128 M118 98 L134 102 M136 68 L148 78 M184 68 L172 78 M202 98 L186 102 M212 128 L196 128',
        base: `<rect x="82" y="158" width="156" height="48" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="118" y="158" width="84" height="48" fill="none" stroke="currentColor" stroke-width="0.9"/>`
      },
      'mamluk-pointed': {
        outer: 'M108 156 C106 94 128 52 160 26 C192 52 214 94 212 156',
        inner: 'M122 156 C122 104 138 68 160 46 C182 68 198 104 198 156',
        ribs: 'M108 156 L92 168 M212 156 L228 168',
        base: `<rect x="76" y="156" width="168" height="50" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M122 206 L122 168 Q160 138 198 168 L198 206" fill="none" stroke="currentColor" stroke-width="0.9"/>`
      },
      'ribbed-bulbous': {
        outer: 'M116 144 C88 116 98 62 160 28 C222 62 232 116 204 144',
        inner: 'M122 168 A38 36 0 0 1 198 168',
        ribs: 'M160 28 L160 132 M132 144 C112 112 118 68 160 28 M188 144 C208 112 202 68 160 28 M146 144 C138 108 140 66 160 28 M174 144 C182 108 180 66 160 28',
        base: `<rect x="116" y="144" width="88" height="62" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="116" y1="168" x2="204" y2="168" stroke="currentColor" stroke-width="0.8"/>`
      },
      'carved-mamluk': {
        outer: 'M104 156 C100 100 124 58 160 32 C196 58 220 100 216 156',
        inner: 'M118 156 C116 108 134 72 160 50 C186 72 204 108 202 156',
        ribs: `${this.starPath(160, 96, 22, 10, 8)}`,
        base: `<rect x="84" y="156" width="152" height="50" fill="none" stroke="currentColor" stroke-width="1.3"/><polygon points="84,156 104,136 104,156" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="236,156 216,136 216,156" fill="none" stroke="currentColor" stroke-width="1"/>`
      },
      'ottoman-pendentive': {
        outer: 'M82 152 A78 60 0 0 1 238 152',
        inner: 'M96 152 A64 48 0 0 1 224 152',
        ribs: 'M66 204 Q82 156 96 152 M254 204 Q238 156 224 152',
        base: `<rect x="74" y="152" width="172" height="54" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M96 152 Q160 202 224 152" fill="none" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3"/>`
      },
      'onion-amrud': {
        outer: 'M122 140 C92 114 98 66 160 30 C222 66 228 114 198 140',
        inner: 'M128 172 A32 30 0 0 1 192 172',
        ribs: 'M148 40 Q160 28 172 40 M160 12 L160 30',
        base: `<rect x="122" y="140" width="76" height="66" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="86" y="172" width="148" height="34" fill="none" stroke="currentColor" stroke-width="1"/><line x1="122" y1="140" x2="122" y2="126" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2 2"/>`
      },
      'lotus-tier': {
        outer: 'M92 148 Q126 112 160 54 Q194 112 228 148',
        inner: 'M108 148 Q134 124 160 88 Q186 124 212 148',
        ribs: 'M116 142 L130 124 L144 134 L160 108 L176 134 L190 124 L204 142',
        base: `<rect x="78" y="148" width="164" height="58" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="96" y="148" width="128" height="18" fill="none" stroke="currentColor" stroke-width="0.9"/>`
      }
    };

    const s = shapes[domeId] || shapes['onion-amrud'];
    return `
      <svg viewBox="0 0 320 226" class="blueprint-svg" aria-label="Dome architectural cross-section">
        ${opts.showGrid ? `
          <g stroke="currentColor" stroke-width="0.25" opacity="0.2">
            ${[40,80,120,160,200,240,280].map(x => `<line x1="${x}" y1="8" x2="${x}" y2="218"/>`).join('')}
            ${[36,72,108,144,180,216].map(y => `<line x1="16" y1="${y}" x2="304" y2="${y}"/>`).join('')}
          </g>
        ` : ''}
        <!-- Axis of symmetry -->
        <line x1="160" y1="8" x2="160" y2="218" stroke="currentColor" stroke-width="0.55" stroke-dasharray="4 4" opacity="0.45"/>

        ${opts.showCompass ? `
          <g stroke="currentColor" stroke-width="0.5" stroke-dasharray="2 3" opacity="0.38" fill="none">
            <circle cx="160" cy="140" r="82"/>
            <circle cx="160" cy="140" r="110"/>
            <path d="M160 28 L78 140 M160 28 L242 140"/>
            <circle cx="160" cy="140" r="2.2" fill="currentColor"/>
          </g>
        ` : ''}

        <!-- Base masonry drum & transition -->
        ${s.base}

        <!-- Outer Structural Shell -->
        <path d="${s.outer}" fill="var(--plate-fill)" stroke="currentColor" stroke-width="2"/>

        ${opts.showCutaway ? `
          <!-- Inner Acoustic / Intimate Shell Cutaway -->
          <path d="${s.inner}" fill="var(--bg)" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 2"/>
          <path d="${s.ribs}" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.72"/>
          <text x="160" y="138" text-anchor="middle" font-size="6.5" font-family="IBM Plex Mono, monospace" fill="currentColor" opacity="0.65" letter-spacing="1">INNER SHELL</text>
          <text x="160" y="21" text-anchor="middle" font-size="6.5" font-family="IBM Plex Mono, monospace" fill="currentColor" opacity="0.55" letter-spacing="1">FINIAL AXIS</text>
        ` : ''}

        ${opts.showThrust ? `
          <!-- Compressive Load / Structural Thrust Vectors -->
          <g stroke="currentColor" stroke-width="1.1" opacity="0.88" fill="none">
            <path d="M160 36 Q116 74 96 156 L84 198"/>
            <path d="M160 36 Q204 74 224 156 L236 198"/>
            <polygon points="84,202 80,192 89,193" fill="currentColor"/>
            <polygon points="236,202 231,193 240,192" fill="currentColor"/>
            <line x1="94" y1="156" x2="64" y2="156" stroke-dasharray="2 2"/>
            <line x1="226" y1="156" x2="256" y2="156" stroke-dasharray="2 2"/>
          </g>
        ` : ''}

        <!-- Ground datum line -->
        <line x1="24" y1="206" x2="296" y2="206" stroke="currentColor" stroke-width="1.6"/>
      </svg>
    `;
  },

  /**
   * Generates a delicate geometric 8- or 12-point Islamic mandala emblem (for semicircle oculus & loaders)
   */
  renderGeometricStar(size = 120, points = 8) {
    const c = size / 2;
    const r1 = size * 0.44;
    const r2 = size * 0.30;
    const r3 = size * 0.18;
    return `
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="${c}" cy="${c}" r="${r1}" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.45"/>
        <path d="${this.starPath(c, c, r1, r2, points)}" fill="none" stroke="currentColor" stroke-width="1"/>
        <path d="${this.starPath(c, c, r2, r3, points)}" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.7"/>
        <circle cx="${c}" cy="${c}" r="${r3 * 0.45}" fill="currentColor" opacity="0.8"/>
      </svg>
    `;
  }
};

window.ArchitecturalSVG = ArchitecturalSVG;
