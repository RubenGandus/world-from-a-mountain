/* ========================================================================
   ANCIENT MAPS ARCHIVE: 7 HISTORICAL MAPS
   - Exactly 4 location points per map, found in order
   - Each location reveals a big area of the map around it, placed at random
     for every game (the location is never at the area's center)
   - 'quarter' is no longer used by the game; it is kept as a note of where
     each location sits ('TL', 'TR', 'BL', 'BR')
   - When all 4 pins are discovered, the entire map is complete and unlocks the next map.
   - Hint object format: { city, xpos, ypos, cost }
   - Optional width/height: the map's coordinate space. Set it for any image
     without a fixed size (such as an SVG with width="100%"); otherwise the
     image's own pixel size is used.
   ======================================================================== */

// Vector SVG Parchment Fallbacks (Offline & Network Resilient)
function generateAncientWorldFallback() {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <rect width="1920" height="1080" fill="#201a14"/>
    <rect x="30" y="30" width="1860" height="1020" fill="#30261e" stroke="#d4af37" stroke-width="4"/>
    <g stroke="rgba(212,175,55,0.15)" stroke-width="1.5">
      <line x1="960" y1="30" x2="960" y2="1050"/>
      <line x1="30" y1="540" x2="1890" y2="540"/>
    </g>
    <path d="M 400 300 Q 750 250 850 480 Q 700 700 500 650 Z" fill="#423429" stroke="#d4af37" stroke-width="2"/>
    <path d="M 900 300 Q 1400 200 1600 500 Q 1300 750 1050 500 Z" fill="#423429" stroke="#d4af37" stroke-width="2"/>
    <text x="960" y="980" fill="#d4af37" font-family="Georgia, serif" font-size="28" font-weight="bold" text-anchor="middle" letter-spacing="3">UNIVERSALIS COSMOGRAPHIA (1507)</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateCircularMappaMundiFallback() {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1600" viewBox="0 0 1600 1600">
    <rect width="1600" height="1600" fill="#1b1612"/>
    <circle cx="800" cy="800" r="700" fill="#362a20" stroke="#d4af37" stroke-width="6"/>
    <line x1="800" y1="100" x2="800" y2="1500" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <line x1="100" y1="800" x2="1500" y2="800" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <text x="800" y="810" fill="#f7df94" font-family="Georgia, serif" font-size="32" font-weight="bold" text-anchor="middle">FRA MAURO MAPPA MUNDI (1450)</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateTabulaFallback() {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1000" viewBox="0 0 1800 1000">
    <rect width="1800" height="1000" fill="#241d16"/>
    <rect x="40" y="40" width="1720" height="920" fill="#382d22" stroke="#d4af37" stroke-width="3"/>
    <line x1="900" y1="40" x2="900" y2="960" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <line x1="40" y1="500" x2="1760" y2="500" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <text x="900" y="520" fill="#f7df94" font-family="Georgia, serif" font-size="34" font-weight="bold" text-anchor="middle">TABULA ROGERIANA (1154)</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateParchmentFallback(title) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 1800 1200">
    <rect width="1800" height="1200" fill="#201a14"/>
    <rect x="30" y="30" width="1740" height="1140" fill="#382d22" stroke="#d4af37" stroke-width="3"/>
    <line x1="900" y1="30" x2="900" y2="1170" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <line x1="30" y1="600" x2="1770" y2="600" stroke="rgba(212,175,55,0.2)" stroke-dasharray="6,6" stroke-width="2"/>
    <text x="900" y="610" fill="#f7df94" font-family="Georgia, serif" font-size="34" font-weight="bold" text-anchor="middle">${title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const ancientMaps = [
  {
    index: 1,
    id: "ptolemy",
    title: "Geōgraphikē hyphēgēsis",
    era: "2nd-century CE ",
    author: "Kláudios Ptolemàios",
    image: "./images/ptolemy.svg",
    // Map coordinate space: pins are placed in this space and the image is drawn
    // at exactly this size. The SVG itself has no fixed size, so without this
    // its size would depend on the browser and the screen.
    width: 274,
    height: 150,
    unlocked: true, // Starts unlocked
    locations: [
      {
        quarter: "TL", // Top-Left quarter (0 <= x <= 960, 0 <= y <= 540)
        name: "Egypt",
        lore: "",
        xpos: 115,
        ypos: 72,
        asset: "images/babylon.svg"
      },
      {
        quarter: "TR", // Top-Right quarter (960 <= x <= 1920, 0 <= y <= 540)
        name: "China",
        lore: "Fra Mauro drew his great circular planisphere of the known world in the Camaldolese monastery of San Michele, Venice.",
        xpos: 252,
        ypos: 42,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BR", // Bottom-Right quarter (960 <= x <= 1920, 540 <= y <= 1080)
        name: "Ceylon",
        lore: "",
        xpos: 206,
        ypos: 105,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BL", // Bottom-Left quarter (0 <= x <= 960, 540 <= y <= 1080)
        name: "Ethiopia",
        lore: "",
        xpos: 93,
        ypos: 112,
        asset: "images/map_home.svg",
        unlocksMapId: "framauro" // 4th pin unlocks Map 2
      }
    ],
    hint: {
      city: "Saint-Dié-des-Vosges",
      xpos: 880,
      ypos: 320,
      cost: 150
    },
    fallbackSvg: generateAncientWorldFallback()
  },
  {
    index: 2,
    id: "framauro",
    title: "Fra Mauro Mappa Mundi",
    era: "1450 AD",
    author: "Fra Mauro",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/FraMauroDetailedMap.jpg/1920px-FraMauroDetailedMap.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 800, 0 <= y <= 800)
        name: "Cabo de Boa Esperança (Southern Ocean Passage)",
        lore: "Fra Mauro drew his map with South at top, charting the tip of Africa ('Capo de Diab') decades before Bartolomeu Dias rounded it.",
        xpos: 420,
        ypos: 380,
        asset: "images/map_home.svg"
      },
      {
        quarter: "TR", // Top-Right (800 <= x <= 1600, 0 <= y <= 800)
        name: "Palermo, Sicily (Court of King Roger II)",
        lore: "Commissioned by King Roger II of Sicily, Muhammad al-Idrisi spent eighteen years creating the Tabula Rogeriana in Palermo in 1154.",
        xpos: 980,
        ypos: 740,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BR", // Bottom-Right (800 <= x <= 1600, 800 <= y <= 1600)
        name: "Venice, San Michele Monastery (Scriptorium)",
        lore: "Fra Mauro and sailor-cartographer Andrea Bianco worked side by side in their monastic cell overlooking the Venetian lagoon.",
        xpos: 860,
        ypos: 920,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 800, 800 <= y <= 1600)
        name: "Alexandria, Egypt (The Mediterranean Gate)",
        lore: "Alexandria was the vibrant crossroads where Arab sea pilots and Venetian spice traders exchanged portolan charts.",
        xpos: 680,
        ypos: 890,
        asset: "images/babylon.svg",
        unlocksMapId: "tabula" // 4th pin unlocks Map 3
      }
    ],
    hint: {
      city: "Cabo de Boa Esperança",
      xpos: 420,
      ypos: 380,
      cost: 150
    },
    fallbackSvg: generateCircularMappaMundiFallback()
  },
  {
    index: 3,
    id: "tabula",
    title: "Tabula Rogeriana",
    era: "1154 AD",
    author: "Muhammad al-Idrisi",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/TabulaRogeriana.jpg/1920px-TabulaRogeriana.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 900, 0 <= y <= 500)
        name: "Mecca, Hejaz (Spiritual Axis of Islam)",
        lore: "Al-Idrisi drew the Tabula Rogeriana with south at top, placing the holy cities of Arabia in a venerated position.",
        xpos: 680,
        ypos: 320,
        asset: "images/babylon.svg"
      },
      {
        quarter: "TR", // Top-Right (900 <= x <= 1800, 0 <= y <= 500)
        name: "Baghdad, House of Wisdom (Bayt al-Hikma)",
        lore: "Al-Idrisi drew upon the astronomical coordinates of Ptolemy and Al-Khwarizmi preserved in the Abbasid capital.",
        xpos: 1240,
        ypos: 360,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 900, 500 <= y <= 1000)
        name: "Ceuta (Birthplace of Muhammad al-Idrisi)",
        lore: "Al-Idrisi was born in Ceuta in 1100, traveling throughout North Africa and Al-Andalus before his arrival in Sicily.",
        xpos: 380,
        ypos: 620,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BR", // Bottom-Right (900 <= x <= 1800, 500 <= y <= 1000)
        name: "Lisbon, Portugal (Tagus Estuary)",
        lore: "The Atlantic coast where Portuguese and Andalusian seafaring legends of the Sea of Darkness originated.",
        xpos: 1050,
        ypos: 640,
        asset: "images/map_home.svg",
        unlocksMapId: "cantino" // 4th pin unlocks Map 4
      }
    ],
    hint: {
      city: "Mecca, Hejaz",
      xpos: 680,
      ypos: 320,
      cost: 150
    },
    fallbackSvg: generateTabulaFallback()
  },
  {
    index: 4,
    id: "cantino",
    title: "Cantino Planisphere",
    era: "1502 AD",
    author: "Unknown Portuguese Master",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Cantino_planisphere_%281502%29.jpg/1920px-Cantino_planisphere_%281502%29.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 960, 0 <= y <= 540)
        name: "Cabo da Roca, Sintra (Edge of the Continent)",
        lore: "The westernmost headland of Europe, departure point for Portuguese caravels exploring uncharted oceans.",
        xpos: 410,
        ypos: 480,
        asset: "images/map_home.svg"
      },
      {
        quarter: "TR", // Top-Right (960 <= x <= 1920, 0 <= y <= 540)
        name: "Genoa, Liguria (Naval Hub)",
        lore: "The Republic of Genoa supplied master navigators, magnetic compasses, and engravers across the Mediterranean.",
        xpos: 1040,
        ypos: 380,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 960, 540 <= y <= 1080)
        name: "Terra de Santa Cruz (Brazil / Porto Seguro)",
        lore: "The earliest surviving Portuguese nautical chart showing Pedro Álvares Cabral's discovery of Brazil in 1500.",
        xpos: 360,
        ypos: 780,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BR", // Bottom-Right (960 <= x <= 1920, 540 <= y <= 1080)
        name: "Calicut / Malabar Coast (Spice Haven of India)",
        lore: "Vasco da Gama's arrival in Calicut in 1498 broke the Venetian monopoly on Indian Ocean spice routes.",
        xpos: 1520,
        ypos: 720,
        asset: "images/babylon.svg",
        unlocksMapId: "hereford" // 4th pin unlocks Map 5
      }
    ],
    hint: {
      city: "Cabo da Roca, Sintra",
      xpos: 410,
      ypos: 480,
      cost: 150
    },
    fallbackSvg: generateParchmentFallback("CANTINO PLANISPHERE (1502)")
  },
  {
    index: 5,
    id: "hereford",
    title: "Hereford Mappa Mundi",
    era: "1300 AD",
    author: "Richard of Holdingham",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Hereford-Karte.jpg/1920px-Hereford-Karte.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 900, 0 <= y <= 600)
        name: "Hereford Cathedral, England (Chained Library)",
        lore: "The Hereford Mappa Mundi was created around 1300 by Richard of Holdingham on a single sheet of calf vellum.",
        xpos: 480,
        ypos: 360,
        asset: "images/babylon.svg"
      },
      {
        quarter: "TR", // Top-Right (900 <= x <= 1800, 0 <= y <= 600)
        name: "Jerusalem (Navel of the Medieval World)",
        lore: "Medieval T-O maps placed Jerusalem at the physical and theological center of the terrestrial world.",
        xpos: 1120,
        ypos: 460,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 900, 600 <= y <= 1200)
        name: "Rome, Italy (Caput Mundi)",
        lore: "Rome is depicted as the imperial beacon and destination of pilgrims from across Christendom.",
        xpos: 720,
        ypos: 760,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BR", // Bottom-Right (900 <= x <= 1800, 600 <= y <= 1200)
        name: "Gallipoli / Dardanelles (Gateway to the Marmara)",
        lore: "The straits dividing Europe and Asia, where Mediterranean admirals compiled their portolans.",
        xpos: 1260,
        ypos: 810,
        asset: "images/map_home.svg",
        unlocksMapId: "pirireis" // 4th pin unlocks Map 6
      }
    ],
    hint: {
      city: "Hereford Cathedral, England",
      xpos: 480,
      ypos: 360,
      cost: 150
    },
    fallbackSvg: generateParchmentFallback("HEREFORD MAPPA MUNDI (1300)")
  },
  {
    index: 6,
    id: "pirireis",
    title: "Piri Reis Map",
    era: "1513 AD",
    author: "Piri Reis",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Piri_reis_world_map_01.jpg/1600px-Piri_reis_world_map_01.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 800, 0 <= y <= 800)
        name: "Azores & Madeira (Atlantic Navigation Rose)",
        lore: "Piri Reis aligned his Atlantic rhumb lines to the Portuguese navigational stations in the Atlantic islands.",
        xpos: 460,
        ypos: 340,
        asset: "images/map_home.svg"
      },
      {
        quarter: "TR", // Top-Right (800 <= x <= 1600, 0 <= y <= 800)
        name: "Milan, Lombardy (Workshop of Urbano Monte)",
        lore: "The northern Italian workshops synthesized Islamic, Ottoman, and Western navigational treatises.",
        xpos: 1180,
        ypos: 360,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 800, 800 <= y <= 1600)
        name: "South American / Antarctic Coastline",
        lore: "The enigmatic southern landmass on Piri Reis's chart has captivated historians and cartographers for centuries.",
        xpos: 390,
        ypos: 1200,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BR", // Bottom-Right (800 <= x <= 1600, 800 <= y <= 1600)
        name: "Alexandria, Egypt (Ottoman Admiralty Port)",
        lore: "Piri Reis commanded fleet actions along the Levantine coast, penning his masterwork Kitab-ı Bahriye.",
        xpos: 1220,
        ypos: 980,
        asset: "images/babylon.svg",
        unlocksMapId: "urbanomonte" // 4th pin unlocks Map 7
      }
    ],
    hint: {
      city: "Azores & Madeira",
      xpos: 460,
      ypos: 340,
      cost: 150
    },
    fallbackSvg: generateParchmentFallback("PIRI REIS MAP (1513)")
  },
  {
    index: 7,
    id: "urbanomonte",
    title: "Urbano Monte Planisphere",
    era: "1587 AD",
    author: "Urbano Monte",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Urbano_Monte_Planisphere_%281587%29.jpg/1600px-Urbano_Monte_Planisphere_%281587%29.jpg",
    unlocked: false,
    locations: [
      {
        quarter: "TL", // Top-Left (0 <= x <= 800, 0 <= y <= 800)
        name: "North Pole (Arctic Polar Projection)",
        lore: "Urbano Monte's 60-sheet manuscript was designed around a groundbreaking north polar projection.",
        xpos: 580,
        ypos: 520,
        asset: "images/babylon.svg"
      },
      {
        quarter: "TR", // Top-Right (800 <= x <= 1600, 0 <= y <= 800)
        name: "Venice Lagoon (Fra Mauro & Monastic Cosmography)",
        lore: "Venice exchanged cosmographic treatises and astronomical clock designs with scholars in Milan.",
        xpos: 1040,
        ypos: 540,
        asset: "images/map_home.svg"
      },
      {
        quarter: "BR", // Bottom-Right (800 <= x <= 1600, 800 <= y <= 1600)
        name: "Japan / Cipangu (East Asian Exploration)",
        lore: "Monte met the Tenshō embassy from Japan in Milan in 1585, enriching his chart with rare Far Eastern data.",
        xpos: 1280,
        ypos: 1150,
        asset: "images/babylon.svg"
      },
      {
        quarter: "BL", // Bottom-Left (0 <= x <= 800, 800 <= y <= 1600)
        name: "Milan, Lombardy (Palazzo Monte Scriptorium)",
        lore: "In his Milanese estate, nobleman Urbano Monte dedicated his life to uniting all world cartography into one grand sphere.",
        xpos: 520,
        ypos: 1080,
        asset: "images/map_home.svg",
        unlocksMapId: null // Grand Finale
      }
    ],
    hint: {
      city: "North Pole",
      xpos: 580,
      ypos: 520,
      cost: 150
    },
    fallbackSvg: generateParchmentFallback("URBANO MONTE PLANISPHERE (1587)")
  }
];

// Attach globally
if (typeof window !== 'undefined') {
  window.ancientMaps = ancientMaps;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ancientMaps };
}
