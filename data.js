/**
 * QUBBA & GEOMETRY — Curated Historical Archive Data
 * 12 foundational monuments, 8 dome typologies, restriction-to-innovation essays,
 * and paradise-on-earth architectural cosmology.
 */

const MONUMENTS = [
  {
    id: 'dome-of-the-rock',
    index: '01',
    name: 'Dome of the Rock',
    nativeName: 'Qubbat al-Sakhra',
    year: '691–692 CE',
    yearNum: 691,
    era: 'Umayyad Caliphate',
    region: 'Jerusalem',
    coordinates: '31.7780° N, 35.2354° E',
    category: 'shrine',
    domeTypeId: 'wooden-double',
    domeLabel: 'Gilded Wooden Double Dome',
    height: '35.3 m',
    diameter: '20.4 m',
    shortDesc: 'The earliest surviving monumental Islamic building — a luminous octagonal reliquary uniting Byzantine geometry with early Islamic calligraphy.',
    patron: 'Caliph Abd al-Malik ibn Marwan',
    dedicatedTo: 'Commemorating the sacred Foundation Stone (al-Sakhra) and the Prophet’s Night Journey (Isra & Mi’raj).',
    architects: ['Raja ibn Haywa (Supervisor & Scholar)', 'Yazid ibn Salam (Master Builder & Engineer)'],
    duration: '~4 years (688–692 CE)',
    materials: [
      { material: 'Limestone & Ashlar Core', origin: 'Judean Hills / Jerusalem Quarries', role: 'Lower octagonal structural walls and piers' },
      { material: 'Polychrome Marble Columns & Slabs', origin: 'Syria, Egypt & Reused Roman-Byzantine Spolia', role: 'Inner circular colonnade and interior revetment' },
      { material: 'Glass & Gold-Leaf Mosaic Tesserae', origin: 'Constantinople & Levantine Glassworks', role: '240 m band of kufic inscription & paradise vines' },
      { material: 'Cedar & Timber Framing', origin: 'Mount Lebanon & Levant Forests', role: 'Lightweight double-shell dome structure' },
      { material: 'Copper Sheets & Gilding (lead originally)', origin: 'Cyprus & Anatolian Trade Mines', role: 'Weatherproof outer dome cladding' }
    ],
    paradiseMeaning: 'Its interior mosaics contain zero human or animal figures—instead depicting crowned jewels, soaring stylized trees, acanthus vines, and golden vessels from the gardens of Paradise (<em>Jannah</em>).',
    restrictionToInnovation: 'Rejecting figurative murals common in Byzantine shrines, artisans elevated Kufic calligraphy into a 240-meter architectural frieze—making written sacred word the dominant visual monument inside a building.',
    geometryNote: 'Constructed from two concentric rotated squares inscribed within a circle (generating the sacred 8-point star, <em>Rub el Hizb</em>), mathematically locking the octagon sides, inner piers, and dome drum.',
    instrument: {
      name: 'Oud',
      subtitle: 'Short-Necked Fretless Lute',
      eraDeveloped: '7th c. Umayyad Court (evolving from Persian Barbat)',
      mode: 'Maqam Rast',
      modeKey: 'rast',
      tempo: 88,
      culturalNote: 'Refined in the Umayyad courts of Damascus and early Islamic centers, the wooden pear-shaped Oud became the "King of Instruments." Music theorists like al-Kindi later mapped its four strings to cosmic proportions mirroring architectural ratios.',
      tuning: 'C – F – A – D – G – C (Microtonal neutral 3rd & 7th)',
      trackTitle: 'Taqsim over Stone — Maqam Rast',
      audioFile: 'assets/audio/dome-of-the-rock.mp3'
    },
    images: [
      { src: 'assets/images/dome-of-the-rock/01.jpg', view: 'EXTERIOR', caption: 'Octagonal Dome of the Rock exterior with golden dome and blue tiles', credit: 'Middle East Minorities · CC BY 4.0' },
      { src: 'assets/images/dome-of-the-rock/02.jpg', view: 'DOME', caption: 'Golden dome drum, geometric tilework, and Arabic calligraphy band', credit: 'Godot13 · CC BY-SA 4.0' },
      { src: 'assets/images/dome-of-the-rock/03.jpg', view: 'INTERIOR', caption: 'Interior marble columns, gilded arcade arches, mosaics, and inner dome', credit: 'Virtutepetens · CC BY-SA 4.0' },
      { src: 'assets/images/dome-of-the-rock/04.jpg', view: 'EXTERIOR', caption: 'Wide esplanade courtyard view across stone terrace toward Dome of the Rock', credit: 'Wikimedia Commons · CC0' }
    ]
  },
  {
    id: 'qubbat-al-sulaibiya',
    index: '02',
    name: 'Qubbat al-Sulaibiya',
    nativeName: 'The Cruciform Tomb',
    year: '862 CE',
    yearNum: 862,
    era: 'Abbasid Caliphate',
    region: 'Samarra, Iraq',
    coordinates: '34.1973° N, 43.8548° E',
    category: 'mausoleum',
    domeTypeId: 'squinch-hemi',
    domeLabel: 'Octagonal Pointed Brick Dome',
    height: '14.5 m',
    diameter: '6.2 m (inner chamber)',
    shortDesc: 'The oldest surviving monumental mausoleum in Islam — born from a mother’s grief, pioneering the octagon-dome funerary archetype.',
    patron: 'Hubshiya (Greek mother of Caliph al-Muntasir)',
    dedicatedTo: 'Abbasid Caliph al-Muntasir (d. 862 CE), later sheltering al-Mu’tazz and al-Muhtadi.',
    architects: ['Abbasid Imperial Samarra Builders (Guild unknown)'],
    duration: 'c. 1 year (862 CE)',
    materials: [
      { material: 'Sun-Dried & Baked Clay Bricks', origin: 'Tigris River Alluvial Plains, Iraq', role: 'Thick thermal piers, octagon ambulatory & dome' },
      { material: 'Gypsum Plaster (Juss)', origin: 'Northern Mesopotamia / Jazira Quarries', role: 'Mortar binding, interior smooth shell & carved relief' },
      { material: 'Artificially Molded Brick Dust', origin: 'Samarra Kiln Districts', role: 'Lightweight dome aggregate reducing outward thrust' },
      { material: 'Cedar Lintels & Palm Beams', origin: 'Southern Iraq Groves & Imported Timber', role: 'Temporary centering & tie bracing' }
    ],
    paradiseMeaning: 'Early Sunni tradition discouraged elaborate graves; by raising an open octagonal ambulatory echoing the Dome of the Rock, the patron created a serene circumambulation pavilion symbolizing eternal transition between earth and heaven.',
    restrictionToInnovation: 'Working solely with humble Mesopotamian mudbrick and scarce stone, Abbasid engineers perfected the pointed arch profile and gypsum mortar chemistry—making lightweight vaulted tombs structurally self-supporting in desert heat.',
    geometryNote: 'An outer octagonal arcade wraps an inner square tomb chamber via a continuous ambulatory corridor, bridging the square (earth) to the octagon (transition) to the circular dome (eternity).',
    instrument: {
      name: 'Ney',
      subtitle: 'End-Blown Reed Flute',
      eraDeveloped: 'Abbasid Baghdad Golden Age (9th c. Sufi & Court Traditions)',
      mode: 'Maqam Saba',
      modeKey: 'saba',
      tempo: 66,
      culturalNote: 'Carved from river cane with seven holes, the Ney’s breathy sorrow made it the timeless voice of longing, elegy, and remembrance—associated with separation from the reed bed (humanity’s longing for Paradise).',
      tuning: 'Natural modal scale with lowered 4th (diminished inflection)',
      trackTitle: 'Lament of the Reed — Maqam Saba',
      audioFile: 'assets/audio/qubbat-al-sulaibiya.mp3'
    },
    images: [
      { src: 'assets/images/qubbat-al-sulaibiya/01.jpg', view: 'EXTERIOR', caption: 'Brick octagonal exterior and pointed arches of Qubbat al-Sulaibiya in Samarra', credit: 'Dr. Marilyn Jenkins-Madina · Public domain' },
      { src: 'assets/images/qubbat-al-sulaibiya/02.jpg', view: 'EXTERIOR', caption: 'Distant wide exterior view of Qubbat al-Sulaibiya mausoleum on desert plain', credit: 'Dr. Marilyn Jenkins-Madina · Public domain' },
      { src: 'assets/images/qubbat-al-sulaibiya/03.jpg', view: 'INTERIOR', caption: 'View looking outward through pointed brick archway from the ambulatory', credit: 'Dr. Marilyn Jenkins-Madina · Public domain' }
    ]
  },
  {
    id: 'samanid-mausoleum',
    index: '03',
    name: 'Samanid Mausoleum',
    nativeName: 'Tomb of Ismail Samani',
    year: 'c. 900–943 CE',
    yearNum: 943,
    era: 'Samanid Dynasty',
    region: 'Bukhara, Uzbekistan',
    coordinates: '39.7769° N, 64.4008° E',
    category: 'mausoleum',
    domeTypeId: 'squinch-hemi',
    domeLabel: 'Hemispherical Brick Dome on Squinches',
    height: '10.8 m',
    diameter: '10.8 m (cube plan)',
    shortDesc: 'A perfect woven cube of baked terracotta brick where structure itself becomes delicate lacework—the cornerstone of Persian funerary design.',
    patron: 'Ismail Samani (for his father Ahmad ibn Asad, later family tomb)',
    dedicatedTo: 'Founder of the Samanid dynasty, Ismail Samani, his father, and his grandson.',
    architects: ['Master Masons of Bukhara (Guild signature lost)'],
    duration: 'c. 900–943 CE (early–mid 10th c.)',
    materials: [
      { material: 'Terracotta Baked Brick (Hazarbaf)', origin: 'Zarafshan Oasis Kilns, Bukhara', role: 'Both load-bearing masonry and woven geometric skin' },
      { material: 'Carved Brick Rosettes & Discs', origin: 'Local Bukhara Ceramic Workshops', role: 'Spandrel relief motifs & corner column capitals' },
      { material: 'Gypsum & Lime Mortar (Ganch)', origin: 'Central Asian Foothill Deposits', role: 'Structural joints & acoustic interior vault finish' },
      { material: 'Poplar & Mulberry Timber', origin: 'Silk Road Oasis Valleys', role: 'Scaffolding & subtle internal seismic tension ties' }
    ],
    paradiseMeaning: 'Its cube evokes the sacred stability of the Kaaba, crowned by a celestial hemisphere flanked by four smaller corner domes—a miniature cosmos honoring a beloved ruler inside a tranquil walled park.',
    restrictionToInnovation: 'With no figurative frescoes and zero expensive marble quarries nearby, masons laid ordinary bricks vertically, horizontally, and diagonally so raking sunlight turns monochrome clay into shimmering basketweave tapestry from dawn to dusk.',
    geometryNote: 'Walls batter gently inward (3°) for seismic stability. Four deeply recessed arched squinches bridge the square room into an octagonal collar, distributing the dome’s weight gracefully downward.',
    instrument: {
      name: 'Barbat / Tanbur',
      subtitle: 'Long-Necked Silk Road Lute',
      eraDeveloped: '9th–10th c. Khorasan & Transoxiana (Samanid Renaissance)',
      mode: 'Maqam Bayati',
      modeKey: 'bayati',
      tempo: 80,
      culturalNote: 'In Samanid Bukhara—home to Persian poets like Rudaki—the long-necked Tanbur and early Barbat accompanied contemplative recitations, weaving hypnotic rhythmic drones akin to woven brick geometry.',
      tuning: 'Modal fifth drone with neutral 2nd degree',
      trackTitle: 'Woven Clay & Light — Maqam Bayati',
      audioFile: 'assets/audio/samanid-mausoleum.mp3'
    },
    images: [
      { src: 'assets/images/samanid-mausoleum/01.jpg', view: 'EXTERIOR', caption: 'Full cube exterior of Samanid Mausoleum showing central dome and brick facade', credit: 'Jean Housen · CC BY-SA 4.0' },
      { src: 'assets/images/samanid-mausoleum/02.jpg', view: 'DETAIL', caption: 'Close-up of woven hazarbaf terracotta brickwork and blind arch arcade', credit: 'Ziegler175 · CC BY-SA 4.0' },
      { src: 'assets/images/samanid-mausoleum/03.jpg', view: 'DOME', caption: 'Upper gallery arcade, corner cupola, and central dome exterior detail', credit: 'Umid1108 · CC BY-SA 4.0' },
      { src: 'assets/images/samanid-mausoleum/04.jpg', view: 'INTERIOR', caption: 'Interior view of octagonal squinch zone supporting the brick dome', credit: 'Faqscl · CC BY-SA 3.0' }
    ]
  },
  {
    id: 'dome-of-soltaniyeh',
    index: '04',
    name: 'Dome of Soltaniyeh',
    nativeName: 'Mausoleum of Öljaitü',
    year: '1302–1312 CE',
    yearNum: 1312,
    era: 'Ilkhanid Dynasty',
    region: 'Zanjan, Iran',
    coordinates: '36.4344° N, 48.7945° E',
    category: 'mausoleum',
    domeTypeId: 'pointed-double',
    domeLabel: 'Pointed Double-Shell Egg Dome',
    height: '49.0 m',
    diameter: '25.5 m',
    shortDesc: 'One of the largest brick domes ever built—its pioneering hollow double shell inspired both Brunelleschi in Florence and Timurid masterpieces.',
    patron: 'Ilkhan Öljaitü (Sultan Mohammad Khodabandeh)',
    dedicatedTo: 'Designed originally as a shrine for Ali & Husayn, ultimately completed as Öljaitü’s own royal mausoleum.',
    architects: ['Khawaja Ali-Shah Tabrizi (Patron/Vizier & Master Coordinator)', 'Master Brick Guilds of Tabriz & Kashan'],
    duration: '10 years (1302–1312 CE)',
    materials: [
      { material: 'Structural Fired Brick', origin: 'Zanjan & Abhar Valley Kilns, Iran', role: 'Monolithic 7-meter-thick octagon walls & double dome' },
      { material: 'Turquoise & Ultramarine Glazed Tiles', origin: 'Kashan Ceramic Workshops', role: 'Outer weather-resistant dome skin & Kufic epigraphy' },
      { material: 'Painted Stucco & Carved Plaster', origin: 'Tabriz & Hamadan Plaster Quarries', role: 'Interior geometric vault coffers & inscriptions' },
      { material: 'Forged Iron Ties & Clamps', origin: 'Alborz Mountain Iron Mines', role: 'Hoop tension resistance at the base of the massive dome' }
    ],
    paradiseMeaning: 'Eight slender minarets surround the sky-colored vault like eternal sentinels framing a floating celestial sphere—translating the imperial memory of a sovereign into an unmistakable beacon of heaven visible from miles across the plain.',
    restrictionToInnovation: 'To achieve soaring vertical height without crushing its own brick piers, builders pioneered a cellular double-shell egg profile connected by internal stiffening ribs—cutting weight drastically while insulating against harsh Persian winters and scorching summers.',
    geometryNote: 'The pointed elliptical section directs gravitational thrust far more vertically than a Roman hemisphere, allowing a 25.5-meter span solely from unreinforced masonry bricks weighing ~1,600 tons.',
    instrument: {
      name: 'Qanun',
      subtitle: '78-String Trapezoidal Zither',
      eraDeveloped: '10th–14th c. Persian–Mesopotamian Courts (formalized by al-Farabi)',
      mode: 'Dastgah Shur / Hijaz',
      modeKey: 'hijaz',
      tempo: 94,
      culturalNote: 'Plucked with shimmering horn plectra, the Qanun’s cascading microtonal arpeggios evoke cascading light inside Soltaniyeh’s vast echoing octagonal chamber—its acoustic reverb lasts nearly eight seconds.',
      tuning: 'Augmented 2nd modal intervals (D – Eb – F# – G – A – Bb – C)',
      trackTitle: 'Eight Minarets Resonance — Hijaz',
      audioFile: 'assets/audio/dome-of-soltaniyeh.mp3'
    },
    images: [
      { src: 'assets/images/dome-of-soltaniyeh/01.jpg', view: 'EXTERIOR', caption: 'Full exterior of Mausoleum of Öljaitü with turquoise dome and minarets', credit: 'Ninara · CC BY 2.0' },
      { src: 'assets/images/dome-of-soltaniyeh/02.jpg', view: 'EXTERIOR', caption: 'Upper exterior gallery pointed brick arches and decorated vaulted ceilings', credit: 'Andrehmarouti · CC BY-SA 4.0' },
      { src: 'assets/images/dome-of-soltaniyeh/03.jpg', view: 'INTERIOR', caption: 'Interior star-polygon geometric vault and calligraphic stucco medallion', credit: 'Kaveh1359 · CC BY-SA 4.0' },
      { src: 'assets/images/dome-of-soltaniyeh/04.jpg', view: 'DETAIL', caption: 'Glazed cobalt and turquoise geometric tilework with raised Kufic inscription', credit: 'Andrehmarouti · CC BY-SA 4.0' }
    ]
  },
  {
    id: 'shah-rukn-e-alam',
    index: '05',
    name: 'Shah Rukn-e-Alam',
    nativeName: 'Glory of the World',
    year: '1320–1324 CE',
    yearNum: 1324,
    era: 'Tughlaq Sultanate',
    region: 'Multan, Pakistan',
    coordinates: '30.1978° N, 71.4775° E',
    category: 'mausoleum',
    domeTypeId: 'lotus-tier',
    domeLabel: 'Hemispherical Octagonal-Drum Dome',
    height: '35.0 m',
    diameter: '15.0 m (dome)',
    shortDesc: 'A monumental three-tier fortress of devotion—fusing Central Asian glazed brick geometry with carved timber craft of the Indus plain.',
    patron: 'Sultan Ghiyas-ud-Din Tughlaq (for himself, gifted to the Sufi saint)',
    dedicatedTo: 'Sheikh Rukn-ud-Din Abul Fateh (Rukn-e-Alam), revered Suhrawardi Sufi master.',
    architects: ['Multani & Central Asian Master Masons (commissioned by Tughlaq court)'],
    duration: '4 years (1320–1324 CE)',
    materials: [
      { material: 'Red Pressed Mud Brick', origin: 'Chenab & Ravi Riverbank Kilns, Punjab', role: 'Battered sloping defensive walls & tiered octagon drums' },
      { material: 'Cobalt, Turquoise & White Faience Tile', origin: 'Multan & Uch Sharif Glaze Guilds', role: 'Geometric star bands & calligraphic friezes' },
      { material: 'Sheesham & Deodar Cedar Wood', origin: 'Himalayan Foothills & Punjab Forests', role: 'Seismic timber bond beams, mihrab & carved crenellations' },
      { material: 'Chiseled Plaster & Lime Mortar', origin: 'Indus Basin Lime Kilns', role: 'Whitewashed dome shell reflecting intense Multan heat' }
    ],
    paradiseMeaning: 'Built like a lighthouse over the mound of Multan, its soaring white dome radiates serenity above the dusty plains—embodying a Sufi sanctuary of eternal peace, open hospitality, and spiritual enlightenment.',
    restrictionToInnovation: 'Confronted with scorching 48°C summers, earthquakes, and soft river soil lacking marble or granite, builders battered the thick brick walls inward like pyramid bastions, inserted hidden wooden ring-beams to flex during tremors, and topped it with a heat-reflecting lime dome.',
    geometryNote: 'Three concentric diminishing tiers: massive battered octagonal base → recessed arched clerestory octagon → wide hemispherical dome crowned by an inverted lotus & finial.',
    instrument: {
      name: 'Rabab',
      subtitle: 'Carved Mulberry-Wood Plucking Lute',
      eraDeveloped: 'Medieval Central & South Asia (Sufi Qawwali & Court Precursor)',
      mode: 'Raga Bhairav-Hijaz',
      modeKey: 'bhairav',
      tempo: 84,
      culturalNote: 'Deep, resonant, and slightly haunting, the skin-faced Rabab traveled down the Indus valley with Sufi saints and caravan builders—accompanying devotional poetry sung in the cool brick courtyards of Multan.',
      tuning: 'Deep sympathetic drone strings tuned to fundamental + 5th',
      trackTitle: 'Indus Sanctuary — Bhairav Mode',
      audioFile: 'assets/audio/shah-rukn-e-alam.mp3'
    },
    images: [
      { src: 'assets/images/shah-rukn-e-alam/01.jpg', view: 'EXTERIOR', caption: 'Three-tier battered brick octagon and corner turrets of the mausoleum', credit: 'Muhammad Faizullah Khan · CC BY-SA 3.0' },
      { src: 'assets/images/shah-rukn-e-alam/02.jpg', view: 'DETAIL', caption: 'Glazed blue-and-white tilework bands and carved shisham timber facade detail', credit: 'Crazydirectioner1234 · CC BY-SA 4.0' },
      { src: 'assets/images/shah-rukn-e-alam/03.jpg', view: 'DOME', caption: 'Upper octagonal drum, brick merlon crenellations, and whitewashed dome closeup', credit: 'Ahmad4992 · CC BY-SA 3.0' },
      { src: 'assets/images/shah-rukn-e-alam/04.jpg', view: 'EXTERIOR', caption: 'Wide courtyard view of Shah Rukn-e-Alam mausoleum and adjacent mosque', credit: 'Muhammad Faizullah Khan · CC BY-SA 3.0' }
    ]
  },
  {
    id: 'sultan-hassan',
    index: '06',
    name: 'Sultan Hassan Complex',
    nativeName: 'Madrasa & Mausoleum of Sultan Hassan',
    year: '1356–1363 CE',
    yearNum: 1363,
    era: 'Bahri Mamluk Sultanate',
    region: 'Cairo, Egypt',
    coordinates: '30.0320° N, 31.2565° E',
    category: 'mausoleum',
    domeTypeId: 'mamluk-pointed',
    domeLabel: 'High Pointed Mamluk Dome',
    height: '68.0 m (minaret)',
    diameter: '21.0 m (mausoleum cube)',
    shortDesc: 'Cairo’s awe-inspiring stone canyon—where monumental austerity gives way to a soaring muqarnas portal and luminous marble sanctuary tomb.',
    patron: 'Sultan al-Nasir Hassan ibn Muhammad Qalawun',
    dedicatedTo: 'Intended as the Sultan’s royal tomb (his body was never recovered) & four-school madrasa.',
    architects: ['Muhammad ibn Bilik al-Muhsini (Master Overseer / Amir al-Shadd)'],
    duration: '7 years (1356–1363 CE)',
    materials: [
      { material: 'Fine Golden & Buff Limestone', origin: 'Muqattam Hills Quarries, Cairo', role: 'Towering exterior walls, deep portal & vertical flutes' },
      { material: 'Multi-Colored Marble (Black, White, Ochre)', origin: 'Great Pyramid casing spolia, Syria & Anatolia', role: 'Sanctuary dadoes, mihrab inlays & geometric floors' },
      { material: 'Cast Bronze & Silver Inlay', origin: 'Cairo Khan al-Khalili Metalworkers', role: 'Monumental geometric star doors (5 m tall)' },
      { material: 'Blown Enameled Glass', origin: 'Damascus & Fustat Glass Guilds', role: 'Suspended sanctuary mosque lamps casting sacred glow' },
      { material: 'Timber Framing (original dome) / Later Masonry', origin: 'Imported Mediterranean Cedar & Cypress', role: 'High pointed funerary vault over the cenotaph' }
    ],
    paradiseMeaning: 'Passing through a compressed dark twisting corridor from Cairo’s dusty noise, the visitor bursts into a sunlit open courtyard flanked by four towering vaulted iwans—an orchestrated rebirth mirroring passage into celestial order.',
    restrictionToInnovation: 'Instead of sculpted statues, Mamluk masons turned pure light and shadow into ornament: carving deep recessed vertical niches, honeycomb muqarnas stalactites over the 26-meter portal, and inlaid marble geometric stars that guide the eye heavenward toward Quranic calligraphy.',
    geometryNote: 'The grand mausoleum sits directly behind the qibla wall so every prayer simultaneously faces Mecca and invokes blessings across the tomb—its massive square cube rising cleanly into a soaring pointed profile.',
    instrument: {
      name: 'Qanun & Daf',
      subtitle: 'Plucked Zither & Frame Drum',
      eraDeveloped: '14th c. Mamluk Cairo Ceremonial & Chamber Ensembles',
      mode: 'Maqam Nahawand',
      modeKey: 'nahawand',
      tempo: 96,
      culturalNote: 'Paired with the deep resonant pulse of the Daf (ringed frame drum), Mamluk chamber musicians balanced geometric rhythmic cycles (<em>iqa’at</em>)—much like stone mason guilds balanced ablaq alternating light and dark courses.',
      tuning: 'Minor-tinged expressive scale with dramatic 7th resolution',
      trackTitle: 'Muqattam Echoes — Maqam Nahawand',
      audioFile: 'assets/audio/sultan-hassan.mp3'
    },
    images: [
      { src: 'assets/images/sultan-hassan/01.jpg', view: 'EXTERIOR', caption: 'Monumental Mamluk stone facade, minaret, and mausoleum dome in Cairo', credit: 'Güldem Üstün · CC BY 2.0' },
      { src: 'assets/images/sultan-hassan/02.jpg', view: 'DETAIL', caption: 'Towering carved stone muqarnas hood over the main entrance portal', credit: 'Ovedc · CC BY-SA 4.0' },
      { src: 'assets/images/sultan-hassan/03.jpg', view: 'INTERIOR', caption: 'Sunlit central sahn courtyard with ablution pavilion and surrounding iwans', credit: 'Ovedc · CC BY-SA 4.0' },
      { src: 'assets/images/sultan-hassan/04.jpg', view: 'INTERIOR', caption: 'Polychrome marble dado, wooden pendentives, and mihrab in the mausoleum chamber', credit: 'Ovedc · CC BY-SA 4.0' }
    ]
  },
  {
    id: 'gur-e-amir',
    index: '07',
    name: 'Gur-e-Amir',
    nativeName: 'Tomb of the King (Timur)',
    year: '1403–1404 CE',
    yearNum: 1404,
    era: 'Timurid Empire',
    region: 'Samarkand, Uzbekistan',
    coordinates: '39.6484° N, 66.9689° E',
    category: 'mausoleum',
    domeTypeId: 'ribbed-bulbous',
    domeLabel: 'Ribbed Bulbous Fluted Dome',
    height: '34.0 m',
    diameter: '15.0 m (64 ribs)',
    shortDesc: 'The crowning jewel of Timurid grief and grandeur—a 64-ribbed celestial melon dome that became the direct ancestor of Humayun’s Tomb and the Taj Mahal.',
    patron: 'Timur (Tamerlane) & later grandson Ulugh Beg',
    dedicatedTo: 'Originally built for Timur’s beloved fallen grandson Muhammad Sultan; later Timur’s own tomb.',
    architects: ['Muhammad ibn Mahmud al-Banna al-Isfahani (Master Architect from Isfahan)'],
    duration: 'c. 2 years (main tomb 1403–1404 CE; expanded 1424)',
    materials: [
      { material: 'Kiln-Fired Brick & Structural Plaster', origin: 'Samarkand Oasis Kilns', role: 'Tall cylindrical drum & massive double-dome core' },
      { material: 'Cobalt, Turquoise & White Glazed Tile', origin: 'Samarkand, Kashan & Master Artisans of Shiraz', role: 'Banna’i square-Kufic facade & ribbed dome skin' },
      { material: 'Dark Nephrite Jade (single monolithic slab)', origin: 'Khotan & Kashgar Mountains (Inner Asia / Xinjiang)', role: 'Timur’s famous dark-green carved cenotaph stone' },
      { material: 'Translucent White Onyx & Jasper', origin: 'Tabriz & Anatolian Quarries', role: 'Interior dado wall panels & mihrab screens' },
      { material: 'Gold Leaf & Lapis Lazuli Pigment', origin: 'Badakhshan Mines (Afghanistan)', role: 'Papier-mâché interior gilded muqarnas vault' }
    ],
    paradiseMeaning: 'Timur wept inconsolably for his 27-year-old grandson Muhammad Sultan. Inside the hushed octagonal chamber, pierced marble screens glow softly beneath a gold-and-lapis dome suspended like a starry night sky over dark jade cenotaphs—where actual graves rest unseen below in a subterranean crypt.',
    restrictionToInnovation: 'Confronted with seismic tremors and heavy masonry spans, Isfahani engineers decoupled the low interior dome from the soaring 64-ribbed exterior shell—creating dramatic vertical silhouette ridges that stiffen the thin masonry curve like pleated origami while casting rhythmic shadow ribs.',
    geometryNote: 'The 64 deep semicircular vertical lobes (<em>melons/flutes</em>) act as structural ribs resisting wind and buckling loads while multiplying sunlight reflections across every angle of the day.',
    instrument: {
      name: 'Setar',
      subtitle: 'Delicate Four-String Long-Neck Lute',
      eraDeveloped: '14th–15th c. Timurid Samarkand & Herat Renaissance',
      mode: 'Maqam Hijaz',
      modeKey: 'hijaz',
      tempo: 78,
      culturalNote: 'Played with the bare index fingernail rather than a plectrum, the intimate Setar flourished in the quiet gardens and astronomical observatories of Timurid Samarkand—favored for contemplation and elegiac poetry.',
      tuning: 'C – G – C – F (intimate crystalline overtone shimmer)',
      trackTitle: 'Sixty-Four Ribs — Setar Taqsim',
      audioFile: 'assets/audio/gur-e-amir.mp3'
    },
    images: [
      { src: 'assets/images/gur-e-amir/01.jpg', view: 'EXTERIOR', caption: 'Ribbed turquoise dome, inscribed drum, and flanking minaret of Gur-e-Amir', credit: 'Bgag · CC0' },
      { src: 'assets/images/gur-e-amir/02.jpg', view: 'DOME', caption: 'Close-up of the 64-ribbed turquoise dome and Kufic tilework drum', credit: 'Екатерина Борисова · CC BY-SA 4.0' },
      { src: 'assets/images/gur-e-amir/03.jpg', view: 'INTERIOR', caption: 'Gilded papier-mâché muqarnas and arabesque vault inside the dome ceiling', credit: 'Arina Pan · CC BY-SA 4.0' },
      { src: 'assets/images/gur-e-amir/04.jpg', view: 'INTERIOR', caption: 'Dark green nephrite jade cenotaph of Timur inside the burial chamber', credit: 'Faqscl · CC BY-SA 3.0' }
    ]
  },
  {
    id: 'sultan-qaitbay',
    index: '08',
    name: 'Complex of Sultan Qaitbay',
    nativeName: 'Funerary Madrasa & Mausoleum',
    year: '1472–1474 CE',
    yearNum: 1474,
    era: 'Burji Mamluk Sultanate',
    region: 'Cairo, Egypt',
    coordinates: '30.0439° N, 31.2750° E',
    category: 'mausoleum',
    domeTypeId: 'carved-mamluk',
    domeLabel: 'Carved Star-Arabesque Stone Dome',
    height: '40.0 m (minaret)',
    diameter: '9.5 m (dome)',
    shortDesc: 'The pinnacle of stone-carving perfection—a single monolithic limestone dome draped in intersecting 16-pointed geometric stars and floral lace.',
    patron: 'Sultan al-Ashraf Sayf al-Din Qaitbay',
    dedicatedTo: 'Royal funerary complex in Cairo’s Northern Cemetery alongside madrasa, sabil (water fountain), and kuttab (school).',
    architects: ['Master Stone Carvers of Cairo (under Royal Builder/Mu’allim Guilds)'],
    duration: '2 years (1472–1474 CE)',
    materials: [
      { material: 'Carved Fine-Grain Limestone', origin: 'Muqattam Quarries, Cairo', role: 'Self-supporting dome carved directly from stone blocks' },
      { material: 'Red, White & Black Marble (Ablaq)', origin: 'Levantine & Egyptian Mediterranean Trade', role: 'Alternating horizontal courses & geometric portal' },
      { material: 'Gilded Stained Glass & Stucco Grilles', origin: 'Cairo Master Glass & Plaster Workshops', role: 'Clerestory windows washing tomb interior in jewel light' },
      { material: 'Carved Cedarwood & Ivory Inlay', origin: 'Lebanon Cedars & East African Trade Routes', role: 'Minbar geometric star panels & ceiling coffers' },
      { material: 'Cast Bronze & Brass Hardware', origin: 'Mamluk Cairo Foundries', role: 'Perforated lanterns & crescent dome finial' }
    ],
    paradiseMeaning: 'Integrating a public water fountain (<em>sabil</em>) directly into his tomb ensured every thirsty traveler who drank offered a silent blessing for the Sultan’s soul—turning funerary remembrance into living charity and continuous mercy.',
    restrictionToInnovation: 'Forbidden idols, masons solved an extraordinary spherical geometry problem: projecting two completely distinct layered networks—an angular interlocking star strapwork AND a flowing botanical arabesque—seamlessly onto a shrinking double-curved stone dome without distorting a single angle.',
    geometryNote: 'Over 400 hand-dressed wedge-shaped limestone blocks interlock purely by compression, each block pre-carved so its curves align cleanly across the rising spiral ribs toward the brass crescent finial.',
    instrument: {
      name: 'Oud & Riqq',
      subtitle: 'Classical Lute & Brass-Jingle Frame Drum',
      eraDeveloped: '15th c. Late Mamluk Courts of Cairo',
      mode: 'Maqam Segah',
      modeKey: 'segah',
      tempo: 102,
      culturalNote: 'The crisp shimmer of the Riqq (brass cymbals inlaid into wooden frame) mirrors the crisp geometric shadows carved into Qaitbay’s stone dome, driving ornate interlocking rhythms beneath the melodic arcs of the Oud.',
      tuning: 'Contemplative neutral 3rd axis (E half-flat center)',
      trackTitle: 'Starlight in Limestone — Maqam Segah',
      audioFile: 'assets/audio/sultan-qaitbay.mp3'
    },
    images: [
      { src: 'assets/images/sultan-qaitbay/01.jpg', view: 'EXTERIOR', caption: 'Exterior view with carved stone dome, minaret, and corner sabil-kuttab', credit: 'Omar A Ragab · CC BY-SA 4.0' },
      { src: 'assets/images/sultan-qaitbay/02.jpg', view: 'DOME', caption: 'Close-up of interlocking carved geometric star and floral arabesque dome', credit: 'Robert Prazeres · CC BY-SA 3.0' },
      { src: 'assets/images/sultan-qaitbay/03.jpg', view: 'DETAIL', caption: 'Ablaq striped masonry facade, entrance portal, and corner sabil-kuttab loggia', credit: 'Casual Builder · CC BY-SA 3.0' },
      { src: 'assets/images/sultan-qaitbay/04.jpg', view: 'INTERIOR', caption: 'Qibla sanctuary featuring inlaid marble mihrab and carved wooden minbar', credit: 'R Prazeres · CC BY-SA 4.0' }
    ]
  },
  {
    id: 'turbe-hurrem-sultan',
    index: '09',
    name: 'Türbe of Hürrem Sultan',
    nativeName: 'Garden Mausoleum at Süleymaniye',
    year: '1558 CE',
    yearNum: 1558,
    era: 'Ottoman Empire',
    region: 'Istanbul, Turkey',
    coordinates: '41.0161° N, 28.9642° E',
    category: 'mausoleum',
    domeTypeId: 'ottoman-pendentive',
    domeLabel: 'Low Spherical Pendentive Dome',
    height: '16.5 m',
    diameter: '11.8 m',
    shortDesc: 'Commissioned by Sultan Süleyman the Magnificent for his beloved wife—a serene marble octagon blooming inside with eternal spring garden tiles.',
    patron: 'Sultan Süleyman I ("The Magnificent")',
    dedicatedTo: 'His beloved wife Haseki Hürrem Sultan (Roxelana, d. 1558 CE).',
    architects: ['Mimar Sinan (Chief Imperial Architect of the Ottoman Empire)'],
    duration: 'Less than 1 year (1558 CE)',
    materials: [
      { material: 'Küfeki Ashlar Limestone', origin: 'Bakırköy Quarries, Istanbul', role: 'Refined classical octagonal facade & fluted cornice' },
      { material: 'Marmara & Verd Antique Marble', origin: 'Marmara Island & Thessaly Quarries', role: 'Entrance portico columns, arch voussoirs & window frames' },
      { material: 'Iznik Underglaze Quartz Tiles', origin: 'Iznik (Nicaea) Royal Kilns, Anatolia', role: 'Interior walls blooming with tulips, carnations & blossoms' },
      { material: 'Sheet Lead Cladding', origin: 'Balkan & Anatolian Mines (Serbia/Bosnia)', role: 'Weatherproof coating across the serene hemispherical dome' },
      { material: 'Stained Crown Glass & Plaster', origin: 'Istanbul Royal Workshops', role: 'Radiant colored clerestory light filtering over the tomb' },
      { material: 'Ebony, Walnut & Mother-of-Pearl', origin: 'Black Sea Forests & Red Sea / Persian Gulf Trade', role: 'Inlaid geometric window shutters & entrance doors' }
    ],
    paradiseMeaning: 'Hürrem died in the spring of 1558; heartbroken, Süleyman asked the great Mimar Sinan to keep her surrounded by paradise forever. Inside, Iznik tiles depict an everlasting garden of blooming plum trees, tulips, and wild roses—an eternal spring untouched by winter.',
    restrictionToInnovation: 'Rather than depicting portraits of the Empress, Sinan paired crystalline architectural proportion with delicate poetic floral ceramics and calligraphy plaques celebrating eternal mercy—achieving emotional intimacy entirely through light, stone poise, and botanical abstraction.',
    geometryNote: 'An exterior octagon masks an inner 16-sided drum transitioning gracefully via spherical pendentives beneath a perfectly balanced low hemispherical lead dome—minimizing outward mass while maximizing calm interior volume.',
    instrument: {
      name: 'Turkish Ney & Kudüm',
      subtitle: 'Breath Reed Flute & Paired Kettledrums',
      eraDeveloped: '16th c. Classical Ottoman Mevlevi & Imperial Era',
      mode: 'Makam Hijaz',
      modeKey: 'hijaz',
      tempo: 72,
      culturalNote: 'Mimar Sinan designed domes and embedded hollow clay acoustic jars inside the walls to soften echoes for Quran recitation and Sufi music. The gentle pulse of Kudüm kettledrums under the Turkish Ney evokes serene Ottoman garden reflection.',
      tuning: 'A4 = 440Hz adapted classical Turkish Makam Hijaz intervals',
      trackTitle: 'Eternal Spring Garden — Makam Hijaz',
      audioFile: 'assets/audio/turbe-hurrem-sultan.mp3'
    },
    images: [
      { src: 'assets/images/turbe-hurrem-sultan/01.jpg', view: 'EXTERIOR', caption: 'Octagonal marble exterior of Hürrem Sultan’s mausoleum framed by cypress trees', credit: 'Aziz Akbiyik · CC BY-SA 3.0' },
      { src: 'assets/images/turbe-hurrem-sultan/02.jpg', view: 'DOME', caption: 'Columned entrance portico and lead-covered dome of Hürrem Sultan’s türbe', credit: 'Mostafameraji · CC BY 4.0' },
      { src: 'assets/images/turbe-hurrem-sultan/03.jpg', view: 'DETAIL', caption: 'Underglaze Iznik floral and rosette tile panels inside Hürrem Sultan’s türbe', credit: 'Dosseman · CC BY-SA 4.0' },
      { src: 'assets/images/turbe-hurrem-sultan/04.jpg', view: 'INTERIOR', caption: 'Brocade-draped cenotaphs framed by Iznik tile niches inside Hürrem Sultan’s tomb', credit: 'Interfase · CC BY-SA 4.0' }
    ]
  },
  {
    id: 'humayuns-tomb',
    index: '10',
    name: 'Humayun’s Tomb',
    nativeName: 'Garden-Tomb of the Second Mughal',
    year: '1569–1572 CE',
    yearNum: 1572,
    era: 'Early Mughal Empire',
    region: 'New Delhi, India',
    coordinates: '28.5933° N, 77.2507° E',
    category: 'mausoleum',
    domeTypeId: 'pointed-double',
    domeLabel: 'Double-Shelled Persian Pointed Dome',
    height: '47.0 m',
    diameter: '18.0 m (outer marble)',
    shortDesc: 'Commissioned by a grieving empress for her late husband—the very first great Chahar Bagh paradise garden-tomb on the Indian subcontinent.',
    patron: 'Empress Bega Begum (Haji Begum), chief consort of Humayun',
    dedicatedTo: 'Emperor Nasir-ud-Din Muhammad Humayun (d. 1556 CE).',
    architects: ['Mirak Mirza Ghiyas (Lead Persian Architect from Herat)', 'Sayyid Muhammad ibn Mirak Ghiyas (completed project)'],
    duration: 'c. 3–8 years (site 1562; tomb completed 1569–1572 CE)',
    materials: [
      { material: 'Red Sandstone', origin: 'Agra, Fatehpur Sikri & Rajasthan Quarries', role: 'Monumental plinth, deep iwans, rhythmic arcade facades' },
      { material: 'White Makrana Marble', origin: 'Makrana, Nagaur District, Rajasthan', role: 'Radiant outer double-dome skin & geometric outline inlays' },
      { material: 'Local Grey Quartzite (Rubble Core)', origin: 'Aravalli Ridge Quarries, Delhi', role: 'Massive structural core & retaining terrace foundations' },
      { material: 'Black Slate & Yellow Sandstone', origin: 'Central Indian & Rajasthan Quarries', role: 'Geometric 6-point star medallions & crisp border outlines' },
      { material: 'Lime Mortar & Crushed Brick (Surkhi)', origin: 'Yamuna Riverbank Kilns, Delhi', role: 'Hydraulic waterproof binding inside water channels & domes' }
    ],
    paradiseMeaning: 'Humayun’s Tomb crystallized the Quranic <em>Chahar Bagh</em> (Four-Fold Paradise Garden) divided by flowing water channels into 36 geometric parterres—with the central mausoleum rising like a celestial island pavilion at the exact crossroad of the Four Rivers of Paradise.',
    restrictionToInnovation: 'Instead of copying Persian blue tiles poorly in India’s harsh monsoon climate, builders invented a crisp high-contrast architectural language: stark local red sandstone outlined with gleaming white marble ribbons and perforated geometric <em>jali</em> lattice screens that turn fierce sun into cool patterned lace.',
    geometryNote: 'Uses the <em>Hasht-Bihisht</em> ("Eight Paradises") plan: a central octagonal domed chamber encircled by eight symmetrical smaller rooms—mathematically fusing Persian vaulting with Indian <em>chhatri</em> rooftop pavilions.',
    instrument: {
      name: 'Persian Rabab',
      subtitle: 'Six-String Resonant Court Lute',
      eraDeveloped: '16th c. Indo-Persian Mughal Synthesis (Court of Humayun & Akbar)',
      mode: 'Raga Yaman-inspired',
      modeKey: 'yaman',
      tempo: 86,
      culturalNote: 'Bridging Herat and Delhi—just like the architects Mirak Mirza Ghiyas and Sayyid Muhammad—the rich, woody Rabab laid the direct foundation for the later Indian Sarod and flourished in early Mughal garden gatherings.',
      tuning: 'Lydian-bright evening mode (Lydian sharp 4th serenity)',
      trackTitle: 'Four Rivers at Dusk — Yaman Mode',
      audioFile: 'assets/audio/humayuns-tomb.mp3'
    },
    images: [
      { src: 'assets/images/humayuns-tomb/01.jpg', view: 'GARDEN', caption: 'Chahar Bagh garden reflection pool framing Humayun’s Tomb in New Delhi', credit: 'UPAL KUMAR BHATTACHARYA · CC BY-SA 4.0' },
      { src: 'assets/images/humayuns-tomb/02.jpg', view: 'EXTERIOR', caption: 'Red sandstone and white marble pishtaq facade of Humayun’s Tomb', credit: 'Rahultalreja11 · CC BY-SA 3.0' },
      { src: 'assets/images/humayuns-tomb/03.jpg', view: 'DOME', caption: 'White marble double dome flanked by sandstone-pillared rooftop chhatris', credit: 'posk · CC BY 2.0' },
      { src: 'assets/images/humayuns-tomb/04.jpg', view: 'INTERIOR', caption: 'Octagonal marble cenotaph and carved jali lattice screens inside Humayun’s Tomb', credit: 'Yadoo mehta · CC BY-SA 4.0' }
    ]
  },
  {
    id: 'itimad-ud-daulah',
    index: '11',
    name: 'I’timad-ud-Daulah',
    nativeName: 'The Jewel-Box Tomb ("Baby Taj")',
    year: '1622–1628 CE',
    yearNum: 1628,
    era: 'Classical Mughal Empire',
    region: 'Agra, India',
    coordinates: '27.1929° N, 78.0309° E',
    category: 'mausoleum',
    domeTypeId: 'lotus-tier',
    domeLabel: 'Curved Vaulted Canopy Pavilion',
    height: '12.5 m (central pavilion)',
    diameter: '21.0 m (square base)',
    shortDesc: 'Built by the brilliant Empress Nur Jahan in white marble inlaid with semi-precious gems—the intimate bridge between red sandstone forts and the Taj Mahal.',
    patron: 'Empress Nur Jahan (Mihr-un-Nisa)',
    dedicatedTo: 'Her father Mirza Ghiyas Beg (I’timad-ud-Daulah) & mother Asmat Begum.',
    architects: ['Imperial Mughal Master Designers (supervised directly by Empress Nur Jahan)'],
    duration: '6 years (1622–1628 CE)',
    materials: [
      { material: 'White Makrana Marble', origin: 'Makrana, Rajasthan (transported ~400 km)', role: 'Entire exterior jewel-box skin & interior screens' },
      { material: 'Carnelian & Agate', origin: 'Cambay / Gujarat & Arabian Trade Routes', role: 'Pietra dura floral stems, wine vessels & cypress motifs' },
      { material: 'Lapis Lazuli', origin: 'Badakhshan Mines, Afghanistan', role: 'Deep midnight-blue botanical accents & borders' },
      { material: 'Jasper & Porphyry', origin: 'Punjab & Egyptian/Mediterranean Trade', role: 'Crimson & ochre mosaic flower petals' },
      { material: 'Yellow Limestone / Jaisalmer Stone', origin: 'Jaisalmer, Western Rajasthan', role: 'Warm honey geometric honeycomb panels & inlays' },
      { material: 'Red Sandstone', origin: 'Fatehpur Sikri & Agra Quarries', role: 'Garden walkway paving & Yamuna riverfront gateway' }
    ],
    paradiseMeaning: 'Instead of an intimidating monumental dome, Nur Jahan crafted an intimate silver-white dream pavilion nestled beside the river—depicting swaying cypress trees (eternal life), flowering fruit vases, and geometric paradise latticework (<em>jali</em>) through which cool breezes carry river scent inside.',
    restrictionToInnovation: 'Avoiding figural sculptures, Mughal lapidaries perfected <em>parchin kari</em> (pietra dura)—sawing razor-thin slivers of imported gemstones and sinking them flush into carved marble hollows so tightly that even a magnifying glass struggles to find the seam.',
    geometryNote: 'Four low octagonal corner towers crowned with delicate domed <em>chhatris</em> balance a flat roof crowned by a curved <em>bangla</em>-inspired vaulted pavilion rather than a bulbous dome—perfectly framed in a quiet square river garden.',
    instrument: {
      name: 'Sarangi / Kamancheh',
      subtitle: 'Bowed Intimate String Instrument',
      eraDeveloped: '17th c. Mughal Court & Persian Chamber Music',
      mode: 'Raga Bhairav',
      modeKey: 'bhairav',
      tempo: 68,
      culturalNote: 'Known for sounding astonishingly close to the human voice, bowed spike fiddles like the Kamancheh and early Sarangi accompanied intimate royal poetry inside delicate marble pavilions glowing through pierced <em>jali</em> stone screens.',
      tuning: 'Microtonal sustained bowing with shimmering sympathetic shimmer',
      trackTitle: 'Marble Latticework — Bowed Elegy',
      audioFile: 'assets/audio/itimad-ud-daulah.mp3'
    },
    images: [
      { src: 'assets/images/itimad-ud-daulah/01.jpg', view: 'EXTERIOR', caption: 'Yamuna riverfront sandstone terrace and white marble mausoleum of I’timad-ud-Daulah', credit: 'A.Savin · FAL' },
      { src: 'assets/images/itimad-ud-daulah/02.jpg', view: 'DOME', caption: 'Central curved bangla canopy pavilion and corner octagonal chhatri towers', credit: 'LBM1948 · CC BY-SA 4.0' },
      { src: 'assets/images/itimad-ud-daulah/03.jpg', view: 'DETAIL', caption: 'Pietra dura semi-precious stone floral and geometric marble inlay detail', credit: 'David Castor · Public domain' },
      { src: 'assets/images/itimad-ud-daulah/04.jpg', view: 'INTERIOR', caption: 'Yellow porphyry cenotaphs framed by marble jali screens in tomb chamber', credit: 'Daniel Villafruela · CC BY-SA 3.0' }
    ]
  },
  {
    id: 'taj-mahal',
    index: '12',
    name: 'Taj Mahal',
    nativeName: 'Rawda-i-Munawwara (The Illuminated Tomb)',
    year: '1632–1653 CE',
    yearNum: 1653,
    era: 'High Mughal Empire',
    region: 'Agra, India',
    coordinates: '27.1751° N, 78.0421° E',
    category: 'mausoleum',
    domeTypeId: 'onion-amrud',
    domeLabel: 'Lotus-Crowned Onion (Amrud) Dome',
    height: '73.0 m (finial tip)',
    diameter: '17.7 m (outer dome)',
    shortDesc: 'The ultimate architectural poem of Paradise on Earth—a luminous white marble mirror forged from sorrow and devotion, uniting centuries of geometry into weightless perfection.',
    patron: 'Emperor Shah Jahan',
    dedicatedTo: 'His beloved Empress Mumtaz Mahal (Arjumand Banu Begum, d. 1631 CE).',
    architects: [
      'Ustad Ahmad Lahori (Chief Architect)',
      'Amanat Khan al-Shirazi (Master Calligrapher — only artisan permitted to sign his name)',
      'Ismail Khan (Dome Engineer from Ottoman Empire / Rum)',
      'Chiranji Lal (Chief Mosaic Inlay Artisan)',
      '20,000+ Masons, Stonecutters & Calligraphers'
    ],
    duration: '22 years (1632–1653 CE; main tomb ~1648 CE)',
    materials: [
      { material: 'Translucent White Marble', origin: 'Makrana, Rajasthan (hauled by ~1,000 elephants)', role: 'Entire mausoleum cladding, minarets & luminous onion dome' },
      { material: 'Red Sandstone', origin: 'Fatehpur Sikri & Dholpur, Rajasthan', role: 'Flanking mosque, jawab guest house & grand entry gate' },
      { material: 'Lapis Lazuli', origin: 'Badakhshan Mines, Afghanistan (via Silk Road)', role: 'Deep celestial blue accents in botanical pietra dura' },
      { material: 'Jade & Rock Crystal', origin: 'Khotan & Imperial China', role: 'Translucent green leafwork and subtle floral inlays' },
      { material: 'Turquoise', origin: 'Tibet & Nishapur (Persia)', role: 'Delicate stone blooms on cenotaph screens' },
      { material: 'Jasper & Black Marble/Slate', origin: 'Punjab & Charkoh (Northern India)', role: 'Optical-illusion Quranic calligraphy rising around pishtaq' },
      { material: 'Carnelian & Onyx', origin: 'Arabia, Gujarat & Baghdad Trade', role: 'Warm crimson blossoms & geometric chevron borders' },
      { material: 'Sapphire, Coral & Mother-of-Pearl', origin: 'Sri Lanka, Arabian Sea & Indian Ocean', role: 'Luminous highlights on royal marble cenotaphs' },
      { material: 'Malachite & Amber', origin: 'Urals / Russia & Baltic Trade Routes', role: 'Vibrant botanical accents inside inner tomb screen' }
    ],
    paradiseMeaning: 'Shah Jahan designed the entire site as a literal three-dimensional map of the <em>Garden of Eden</em> (<em>Rawda</em>) described in Surah Ya-Sin and Surah al-Fajr. As you enter through the shadowed Great Gate, the marble mausoleum hovers mirage-like above a mirror pool symbolizing <em>al-Kawthar</em>—the celestial river of Paradise—flanked by four leaning minarets engineered to fall outward in an earthquake so they never strike the beloved’s tomb.',
    restrictionToInnovation: 'Calligrapher Amanat Khan turned a strict optical challenge into magic: carving black jasper Quranic letters progressively LARGER the higher they rise up the 30-meter arch so that from the human eye below, every single verse appears identical in proportion—floating effortlessly beside infinite symmetrical flowers that never wilt or age.',
    geometryNote: 'Perfect bilateral symmetry rooted in the <em>Hasht-Bihisht</em> octagon inside a chamfered square. Its iconic outer onion dome hides a lower acoustic inner dome (echo duration ~28 seconds!) resting atop a soaring double drum. All four minarets tilt subtly outward (~2°).',
    instrument: {
      name: 'Sitar & Tabla',
      subtitle: 'Resonant Long-Neck Lute & Paired Drums',
      eraDeveloped: '17th c. High Mughal Courts (descended from Indo-Persian Sehtar & Pakhawaj)',
      mode: 'Raga Darbari Kanada / Yaman',
      modeKey: 'darbari',
      tempo: 76,
      culturalNote: 'Descending from Amir Khusrau’s Indo-Persian experiments and flourishing in the court of Shah Jahan, the resonant sympathetic strings of the Sitar echo the 28-second acoustic chamber beneath the Taj Mahal’s inner marble vault.',
      tuning: 'Deep meditative evening ragas with gliding <em>meend</em> microtones',
      trackTitle: 'Al-Kawthar Mirror — Evening Raga',
      audioFile: 'assets/audio/taj-mahal.mp3'
    },
    images: [
      { src: 'assets/images/taj-mahal/01.jpg', view: 'GARDEN', caption: 'Classic symmetrical Chahar Bagh reflection pool view of the Taj Mahal', credit: 'Jakub Hałun · CC BY-SA 4.0' },
      { src: 'assets/images/taj-mahal/02.jpg', view: 'DOME', caption: 'Makrana marble lotus onion dome, chhatris, and flanking corner minarets', credit: 'Jakub Hałun · CC BY-SA 4.0' },
      { src: 'assets/images/taj-mahal/03.jpg', view: 'DETAIL', caption: 'Pietra dura floral arabesques and black jasper Quranic calligraphy arch framing', credit: 'Yann · CC BY-SA 4.0' },
      { src: 'assets/images/taj-mahal/04.jpg', view: 'EXTERIOR', caption: 'Taj Mahal reflected in the Yamuna River at soft morning light', credit: 'Antrix3 · CC BY-SA 4.0' }
    ]
  }
];

/**
 * 8 DOME TYPOLOGIES — Interactive Blueprint Cross-Section Explorer
 */
const DOME_TYPES = [
  {
    id: 'wooden-double',
    name: 'Wooden Double Dome',
    arabic: 'Qubba Muzdawija',
    era: '7th–8th Century (Umayyad)',
    example: 'Dome of the Rock, Jerusalem (691 CE)',
    ratio: '1 : 1.05 (Inner height to span)',
    shells: 'Double timber shell (inner ceiling + outer weather dome)',
    transition: 'Circular Arcade Drum + Pier Ring',
    description: 'The earliest surviving double dome in Islam. Lightweight cedar ribs allowed a vast span without crushing lower marble columns—setting the dual-shell principle that separates dramatic exterior height from intimate interior acoustics.',
    structuralNotes: 'Outer shell sheds rain & heat; inner gilded shell harmonizes interior human scale. Timber tension rings absorb lateral thrust.'
  },
  {
    id: 'squinch-hemi',
    name: 'Brick Squinch Hemispherical',
    arabic: 'Qubba bi-l-Maqarnas al-Bina’i',
    era: '9th–11th Century (Abbasid / Samanid)',
    example: 'Samanid Mausoleum, Bukhara (943 CE)',
    ratio: '1 : 0.55 (Low earth-hugging vault)',
    shells: 'Single load-bearing fired clay brick shell',
    transition: 'Four Arched Corner Squinches → Octagon Collar',
    description: 'Born where timber and marble were scarce. Four recessed diagonal arches ("squinches") smoothly convert a square base (earth) into an octagonal ring, allowing a pure circular brick dome (heaven) to rise above it.',
    structuralNotes: 'Inwardly battered outer walls (3°) counter outward horizontal thrust without external buttresses.'
  },
  {
    id: 'pointed-double',
    name: 'Pointed Double-Shell Egg Dome',
    arabic: 'Qubba Baydiya Mudabba’a',
    era: '14th–16th Century (Ilkhanid / Safavid / Early Mughal)',
    example: 'Dome of Soltaniyeh (1312 CE) & Humayun’s Tomb (1572 CE)',
    ratio: '1 : 1.45 (Tall catenary rise)',
    shells: 'Two masonry shells linked by radial brick stiffening walls',
    transition: 'High Octagonal Zone + Clerestory Drum',
    description: 'By pointing the curve steeply upward (inspired by the inverted catenary curve), builders dramatically reduced sideways outward force—allowing monumental height using pure unreinforced brick masonry.',
    structuralNotes: 'Hollow air cavity between inner and outer shells cuts dead weight by ~40% and naturally insulates against extreme desert temperatures.'
  },
  {
    id: 'mamluk-pointed',
    name: 'High Pointed Mamluk Dome',
    arabic: 'Qubba Mamlukiyya',
    era: '13th–14th Century (Bahri Mamluk)',
    example: 'Sultan Hassan Complex, Cairo (1363 CE)',
    ratio: '1 : 1.38 (Vertical silhouette)',
    shells: 'Thick tall pointed masonry profile on stepped drum',
    transition: 'Stepped Exterior Chamfers + Corner Muqarnas Pendentives',
    description: 'Soaring vertically above tight medieval Cairo streets so passersby could spot royal tomb silhouettes across the skyline. Deep vertical ribs or smooth pointed curves maximize grandeur above dense stone cubes.',
    structuralNotes: 'Massive cube masonry walls anchor vertical load cleanly straight into bedrock quarries beneath Cairo.'
  },
  {
    id: 'ribbed-bulbous',
    name: 'Ribbed Bulbous (Fluted) Dome',
    arabic: 'Qubba Mudalla’a',
    era: '14th–15th Century (Timurid Empire)',
    example: 'Gur-e-Amir, Samarkand (1404 CE)',
    ratio: '1 : 1.52 (Bulbous over drum)',
    shells: 'Separated low inner vault + soaring 64-fluted outer shell',
    transition: 'Tall Cylindrical Tile Drum + Radial Wooden Braces',
    description: 'Expanding slightly wider than its drum before pinching gracefully to a point, this fluted melon silhouette radiates dynamic shadow lines across all daylight angles—turning structural stiffening ribs into pure rhythm.',
    structuralNotes: '64 vertical hollow masonry lobes act like corrugated sheet metal, preventing thin-shell buckling while resisting seismic shockwaves.'
  },
  {
    id: 'carved-mamluk',
    name: 'Carved Stone Star-Arabesque',
    arabic: 'Qubba Manquta bi-l-Hajar',
    era: '15th Century (Burji Mamluk)',
    example: 'Sultan Qaitbay, Cairo (1474 CE)',
    ratio: '1 : 1.32 (Taut ogival curve)',
    shells: 'Solid monolithic wedge-cut limestone blocks',
    transition: 'Triangular Stepped Chamfers ("Shoulders")',
    description: 'Unique to Cairo: hundreds of pre-dressed limestone wedges interlock by pure compression while displaying intersecting geometric stars AND flowing botanical arabesques carved seamlessly over double-curved geometry.',
    structuralNotes: 'No plaster mask or tile veneer—the structural stone itself is the ornament, requiring mathematical projection accuracy before cutting a single block.'
  },
  {
    id: 'ottoman-pendentive',
    name: 'Low Spherical Pendentive Dome',
    arabic: 'Kubbe (Ottoman Classical)',
    era: '16th Century (Ottoman Imperial)',
    example: 'Türbe of Hürrem Sultan & Süleymaniye, Istanbul (1558 CE)',
    ratio: '1 : 0.62 (Serene luminous hemisphere)',
    shells: 'Single lead-clad brick & lime-mortar dome with hidden acoustic jars',
    transition: 'Four Spherical Pendentives + Half-Dome Cascades',
    description: 'Perfected by Mimar Sinan: crisp classical restraint where wide lead-covered hemispheres float effortlessly above rings of luminous windows—often embedding hollow terracotta jars inside masonry to refine sacred acoustics.',
    structuralNotes: 'External ring buttresses and weight towers channel lateral thrust directly downward around perimeter clerestory openings.'
  },
  {
    id: 'onion-amrud',
    name: 'Lotus-Crowned Onion (Amrud)',
    arabic: 'Qubba Basaliya / Amrud',
    era: '17th Century (High Mughal)',
    example: 'Taj Mahal, Agra (1653 CE)',
    ratio: '1 : 1.48 (High swelling curve + lotus)',
    shells: 'High cylindrical drum + towering double shell (28s echo)',
    transition: 'Octagonal Inner Chamber → Chamfered Drum → Padma-Kosha Lotus',
    description: 'The poetic climax of Islamic tomb architecture. Swelling gently beyond its drum like a pearl or lotus bud (<em>amrud</em>), crowned by an inverted lotus carving and towering bronze finial piercing the sky.',
    structuralNotes: 'Hidden lower interior dome keeps human intimacy inside while the monumental outer marble vault commands skyline dominance from miles away.'
  },
  {
    id: 'lotus-tier',
    name: 'Muqarnas & Tiered Synthesis',
    arabic: 'Qubba Muqarnas / Bangla',
    era: '11th–17th Century (Cross-Regional)',
    example: 'Alhambra Hall of Two Sisters, Shah Rukn-e-Alam, I’timad-ud-Daulah',
    ratio: '1 : 0.90 (Tiered sculptural)',
    shells: 'Cellular honeycomb tiers or curved canopy vaulting',
    transition: 'Nested Recursive Prismatic Niches / Tiered Drums',
    description: 'Transforms the stark structural transition from square earth to round sky into thousands of tiny light-catching facets—shattering a single ray of sunlight into an infinite constellation of shadow stars.',
    structuralNotes: 'Each tiny hanging prism transfers compressive load diagonally upward into the structural outer shell behind it.'
  }
];

/**
 * RESTRICTIONS TURNED INTO ARCHITECTURAL MASTERPIECES
 */
const RESTRICTIONS_ESSAYS = [
  {
    num: 'I',
    title: 'Aniconism → Sacred Geometry',
    restriction: 'Avoidance of human & animal figures inside sacred spaces and tombs.',
    transformation: 'Mastery of compass-and-straightedge tessellation (<em>girih</em>) capable of infinite non-repeating star patterns (5-, 6-, 8-, 10-, 12-, and 16-fold symmetry) centuries before Western quasi-crystal mathematics.',
    example: 'Interlocking star polygons across Sultan Qaitbay’s dome and Darb-e Imam shrine.'
  },
  {
    num: 'II',
    title: 'No Frescoes → Living Calligraphy',
    restriction: 'Sacred truth expressed through word rather than painted portrait.',
    transformation: 'Monumental epigraphy became the primary structural ornament: Kufic, Square Kufic, Thuluth, and Nasta’liq carved into marble or inlaid in optically scaled jasper—turning every wall into an illuminated manuscript.',
    example: 'The 240 m golden frieze of Dome of the Rock & perspective-adjusted arches of the Taj Mahal.'
  },
  {
    num: 'III',
    title: 'Desert Heat & Glare → Light as Material',
    restriction: 'Intense equatorial sunlight, thermal extremes, and scarcity of glass.',
    transformation: 'Perforated geometric screens (<em>mashrabiya</em> and <em>jali</em>) shatter harsh glare into cool lacy shadow patterns that slide across stone floors like celestial sundials while accelerating natural breeze cooling via the Venturi effect.',
    example: 'Carved marble <em>jali</em> screens inside I’timad-ud-Daulah and humbling light cascades in Süleymaniye.'
  },
  {
    num: 'IV',
    title: 'Scarce Marble & Timber → Structural Brick Lace',
    restriction: 'Vast alluvial plains lacking granite quarries or tall forest timber.',
    transformation: 'Humble sun-dried and baked clay bricks were rotated, stepped, and recessed into sculptural woven textures (<em>hazarbaf</em>) and double-shell egg domes—achieving soaring spans purely through compression geometry.',
    example: 'The Samanid Mausoleum’s woven brick skin & Soltaniyeh’s 25.5 m brick double shell.'
  },
  {
    num: 'V',
    title: 'Hidden Graves → Paradise Gardens',
    restriction: 'Religious modesty discouraging ostentatious subterranean burials.',
    transformation: 'Placing the actual humble earth grave below ground inside a silent crypt, architects lifted serene symbolic cenotaphs inside <em>Chahar Bagh</em> (four-river paradise gardens) so grief blossomed into tranquil beauty for all visitors.',
    example: 'Humayun’s Tomb, Türbe of Hürrem Sultan, and the mirror pools of the Taj Mahal.'
  },
  {
    num: 'VI',
    title: 'Structural Corners → Muqarnas Constellations',
    restriction: 'Awkward triangular geometry where a square base meets a circular dome.',
    transformation: 'Rather than hiding the squinch corner, builders multiplied it recursively into crystalline stalactite vaults (<em>muqarnas</em>)—diffusing both harsh directional light and echoing sacred voice smoothly across the sanctuary.',
    example: 'Sultan Hassan’s 26 m portal, Gur-e-Amir’s gold-and-lapis dome, and Alhambra vaults.'
  }
];

/**
 * ERA TIMELINE SUMMARY (Origins → Zenith)
 */
const ERA_PILLARS = [
  { era: '622–750 CE', title: 'Origins & Umayyad', summary: 'Hypostyle palm-trunk serenity of Medina blossoms into stone octagons, golden mosaics, and monumental calligraphy.' },
  { era: '750–1000 CE', title: 'Abbasid & Samanid', summary: 'Brick vaulting, pointed arches, early funerary mausoleums (Qubbat al-Sulaibiya), and woven terracotta cubes.' },
  { era: '1250–1517 CE', title: 'Ilkhanid & Mamluk', summary: 'Massive double-shell domes (Soltaniyeh), soaring stone portals, and Cairo’s carved star-stone domes.' },
  { era: '1370–1507 CE', title: 'Timurid Renaissance', summary: 'Fluted 64-ribbed bulbous domes, towering pishtaq gateways, and deep lapis/turquoise glazed harmony.' },
  { era: '1453–1600 CE', title: 'Ottoman Classicism', summary: 'Mimar Sinan’s harmonious spherical pendentive domes, serene garden türbes, and Iznik eternal spring tiles.' },
  { era: '1556–1658 CE', title: 'Mughal Zenith', summary: 'Chahar Bagh paradise gardens, Hasht-Bihisht plans, pietra dura gemstones, and the luminous Taj Mahal.' }
];
