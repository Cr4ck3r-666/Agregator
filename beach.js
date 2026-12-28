const cameraFeeds = [
  {
    id: 'CAM-01',
    name: 'TELEPORT CAMERA',
    location: 'HOUSE OF SANSKARA ,KOH PHANGAN ,THAILAND',
    videoId: 'MW3fisTCXRQ'
  },
  {
    id: 'CAM-02',
    name: 'WEBCAMERA',
    location: 'POLAND',
    videoId: 'uxC7Gf0_MwM'
  },
  {
    id: 'CAM-03',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'Fw9hgttWzIg' 
  },
  {
    id: 'CAM-04',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'CSp55hSd_6A'
  },
  {
    id: 'CAM-05',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'Tpj0cmMVOd0'
  },
  {
    id: 'CAM-06',
    name: 'STREETS OF THAILAND',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'VQingzSE56U'
  },
  {
    id: 'CAM-07',
    name: 'STREETS OF THAILAND',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'NwnRppDlkX8'
  },
  {
    id: 'CAM-08',
    name: 'BEACH BAR LAZARONTE',
    location: 'COSTA TENGUISE ,SPAIN',
    videoId: 'UUS0o7n2T5U'
  },
  {
    id: 'CAM-09',
    name: 'SA WEBCAMS',
    location: 'JBAY ,SOUTH AFRICA',
    videoId: '7rdk79WCsQs'
  },
  {
    id: 'CAM-10',
    name: 'MALAGA LIVE CAM',
    location: 'MALAGA ,SPAIN',
    videoId: 'EuJ4pxIwluY'
  },
  {
    id: 'CAM-11',
    name: 'WAHOO BAY',
    location: 'TOSSA DE MAR ,SPAIN',
    videoId: 'nWFcWooDAxI'
  },
  {
    id: 'CAM-12',
    name: 'EARTH CAM',
    location: 'TAMARIU ,SPAIN',
    videoId: 'wiVzU1mcCTA'
  },
  {
    id: 'CAM-13',
    name: 'REAL CLUB NAUTICO DE SALINAS',
    location: 'SALINAS ,SPAIN',
    videoId: 'UMWur82iiVI'
  },
  {
    id: 'CAM-14',
    name: 'WEBCAMS ONLINE',
    location: 'LA CONCHA ,SPAIN',
    videoId: 'N1leboi8ePI'
  },
  {
    id: 'CAM-15',
    name: 'SPAIN LIVE CAMS',
    location: 'LA CONCHA ,SPAIN',
    videoId: '6Pk_8BViotw'
  },
  {
    id: 'CAM-16',
    name: 'SPAIN LIVE CAMS',
    location: 'ZURRIOLA BEACH ,SAN SEBASTIAN ,SPAIN',
    videoId: 'TSPxixZUmPA'
  },
  {
    id: 'CAM-17',
    name: 'WEBCAMS ONLINE',
    location: 'CANYAMEL BEACH ,MAYORCA ,SPAIN',
    videoId: 'KzCLTPAFvs0'
  },
  {
    id: 'CAM-18',
    name: 'WEBCAMS ONLINE',
    location: 'SANTA MARGALIDA BEACH ,MAYORCA ,SPAIN',
    videoId: 'DTnvu6o3ZoM'
  },
  {
    id: 'CAM-19',
    name: 'WEBCAMS ONLINE',
    location: 'CAN PASTILLA ,MAYORCA ,SPAIN',
    videoId: 'VsQekhPeUKs'
  },
  {
    id: 'CAM-20',
    name: 'WEBCAMS ONLINE',
    location: 'PALMIRA BEACH ,MAYORCA ,SPAIN',
    videoId: 'ObdmI2qpJ-s'
  },
  {
    id: 'CAM-21',
    name: 'MALLORCA WEBCAM',
    location: 'SANTELMO ,MAYORCA ,SPAIN',
    videoId: 'ovYQ26GqWRQ'
  },
  {
    id: 'CAM-22',
    name: 'MALLORCA WEBCAM 2',
    location: 'MAYORCA ,SPAIN',
    videoId: 'zNyiX12NcrQ'
  },
  {
    id: 'CAM-23',
    name: 'MALLORCA WEBCAM ',
    location: 'MAR BEACH ,MAYORCA ,SPAIN',
    videoId: 'dmDXTcHZSf8'
  },
  {
    id: 'CAM-24',
    name: 'MALLORCA WEBCAM ',
    location: 'TORA BEACH ,MAYORCA ,SPAIN',
    videoId: 'Pgjsoeq7iGM'
  },
  {
    id: 'CAM-25',
    name: 'MALLORCA WEBCAM ',
    location: 'CALA FORNELLS BEACH ,MAYORCA ,SPAIN',
    videoId: '4VAvvsBeV9Y'
  },
  {
    id: 'CAM-26',
    name: 'TUXRUNNER',
    location: 'GRAN CANARIA',
    videoId: 'U8DVkGC2RaM'
  },
  {
    id: 'CAM-27',
    name: 'TUXRUNNER',
    location: 'LANZAROTE ,SPAIN',
    videoId: 'MKVagiqhwXs'
  },
  {
    id: 'CAM-28',
    name: 'SHOWME CARIBBEAN',
    location: 'MERMAID BEACH ,SPAIN',
    videoId: '0ImA9IcyQwA'
  },
  {
    id: 'CAM-29',
    name: 'WORLD CAMS',
    location: 'PIA BEACH ,SARDYNIA ,ITALY',
    videoId: 'kGO2F0KogFQ'
  },
  {
    id: 'CAM-30',
    name: 'WORLD LIVE CAMS',
    location: 'LUCICA BEACH ,CROATIA',
    videoId: '_bL57lP8Gq8'
  },
  {
    id: 'CAM-31',
    name: 'WORLD CAMS',
    location: 'MURTER ,CROATIA',
    videoId: 'KNFJTgYbGlc'
  },
  {
    id: 'CAM-32',
    name: 'WORLD CAMS',
    location: 'SAN VINCENZO ,ITALY',
    videoId: 'iOpt4jD5CCI'
  },
  {
    id: 'CAM-33',
    name: 'WORLD CAMS',
    location: 'CALA LIBEROTTO ,ITALY',
    videoId: '7b-UCNBtMBM'
  },
  {
    id: 'CAM-34',
    name: 'WORLD CAMS',
    location: 'VENEZIA ,ITALY',
    videoId: 'qVBeoaEl6HQ'
  },
  {
    id: 'CAM-35',
    name: 'WORLD LIVE CAMS',
    location: 'MIAMI ,FLORIDA ,USA',
    videoId: 'S6-nUA639zE'
  },
  {
    id: 'CAM-36',
    name: 'CITY OF DANIA BEACH PIER',
    location: 'DANIA BEACH ,FLORIDA ,USA',
    videoId: 'o1eTLR7Degs'
  },
  {
    id: 'CAM-37',
    name: 'I LOVE YOU VENICE',
    location: 'CHIOGIA ,ITALY',
    videoId: 'IByOruhl2ik'
  },
  {
    id: 'CAM-38',
    name: 'I LOVE YOU VENICE',
    location: 'VEEZIA ,ITALY',
    videoId: '3LGl860wEaY'
  },
  {
    id: 'CAM-39',
    name: 'WEBCAM DI T&T',
    location: 'ORO BEACH ,HURGADA ,EGIPT',
    videoId: 'zE_yzuxFiMo'
  },
  {
    id: 'CAM-40',
    name: 'WEBCAM DI T&T',
    location: 'GREEN BEACH ,BRASIL',
    videoId: '1-6FHrCJKtA'
  },
  {
    id: 'CAM-41',
    name: 'WEBCAM DI T&T',
    location: 'PARK HOTEL ,BRASIL',
    videoId: 'vK6AtkTojz0'
  },
  {
    id: 'CAM-42',
    name: 'LOSNIJ HOTEL & VILLAS',
    location: 'MALI LOSINJ ,CROATIA',
    videoId: 'r3AJVH8GT1E'
  },
  {
    id: 'CAM-43',
    name: 'ODOS PALLADIUM LEISURE & WELLNESS',
    location: 'RODOS PALLADIUM BEACH ,GREECE',
    videoId: 'kpyEOpLmXUk'
  },
  {
    id: 'CAM-44',
    name: 'ARILLAS CORFU LIVE STREAMING',
    location: 'CORFU ,GREECE',
    videoId: 'CcnlJI_UXyM'
  },
  {
    id: 'CAM-45',
    name: 'CANNES WEBCAMS: QUAI LAUBEUF',
    location: 'CANNES ,FRANCE',
    videoId: 'asO_10T0k2k'
  },
  {
    id: 'CAM-46',
    name: 'BCANNES WEBCAMS: QUAI LAUBEUF',
    location: 'MIDI ,FRANCE',
    videoId: 'z6BNMoj9Pyo'
  },
  {
    id: 'CAM-47',
    name: 'CANNES WEBCAMS: PALM BEACH',
    location: 'PALM BEACH CANNE ,FRANCE',
    videoId: '8cff6yAO9bw'
  },
  {
    id: 'CAM-48',
    name: 'VISION-ENVIRONNEMENT - WEBCAMS LIVE',
    location: 'PONTIE DU RAZ ,FRANCE',
    videoId: 'StsPFQng1Bk'
  },
  {
    id: 'CAM-49',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'KOH SAMUI ,THAILAND',
    videoId: '3N3ZwIB_X4Y' 
  },
  {
    id: 'CAM-50',
    name: 'BEACH LIVE CAMS',
    location: 'WEYMOUTH ,UNITED KINGDOM',
    videoId: '2eQlFsurl-s'
  }
];

let currentIndex = 0;

// DOM Element References
const playerIframe = document.getElementById('cctv-player');
const staticOverlay = document.getElementById('static-overlay');
const hudCamId = document.getElementById('hud-cam-id');
const hudCamName = document.getElementById('hud-cam-name');
const hudCamLocation = document.getElementById('hud-cam-location');
const hudStreamId = document.getElementById('hud-stream-id');
const channelStrip = document.getElementById('channel-strip');
const channelCounter = document.getElementById('channel-counter');
const btnPrev = document.getElementById('btn-prev-cam');
const btnNext = document.getElementById('btn-next-cam');

function turn_back()
{
  open("index.html");
  close("Beach.html");
}

/**
 * Trigger brief CRT static flash when switching channels
 */
function triggerStaticFlash() {
  staticOverlay.classList.remove('static-flash');
  void staticOverlay.offsetWidth; // Force CSS reflow
  staticOverlay.classList.add('static-flash');
}

/**
 * Load a specific camera channel by index
 */
function loadCamera(index) {
  if (index < 0) {
    currentIndex = cameraFeeds.length - 1;
  } else if (index >= cameraFeeds.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  const cam = cameraFeeds[currentIndex];
  triggerStaticFlash();

  // Build clean muted autoplay YouTube embed URL
  const embedUrl = `https://www.youtube.com/embed/${cam.videoId}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1&accelerometer=1&gyroscope=1`;
  playerIframe.src = embedUrl;

  // Update HUD text overlays
  hudCamId.textContent = cam.id;
  hudCamName.textContent = cam.name;
  hudCamLocation.textContent = `LOC: ${cam.location}`;
  hudStreamId.textContent = `ID: ${cam.videoId}`;
  channelCounter.textContent = `${currentIndex + 1} / ${cameraFeeds.length} ONLINE`;
  renderChannelButtons();
}

/**
 * Render bottom channel selector buttons
 */
function renderChannelButtons() {
  channelStrip.innerHTML = '';
  cameraFeeds.forEach((cam, idx) => {
    const isActive = idx === currentIndex;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isActive
      ? 'px-3 py-2 rounded-lg bg-emerald-950/80 border border-emerald-400 text-emerald-300 text-xs font-bold shrink-0 flex items-center gap-2 shadow-sm cursor-pointer transition-all'
      : 'px-3 py-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-400 hover:text-slate-200 text-xs font-medium shrink-0 flex items-center gap-2 cursor-pointer transition-all';

    btn.innerHTML = `
          <span class="w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}"></span>
          <span>${cam.id}</span>
        `;
    const container = document.getElementById('channel-strip');

    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(13, 1fr)';
    container.style.gap = '8px'; 

    btn.addEventListener('click', () => loadCamera(idx));
    channelStrip.appendChild(btn);
  });
}

/**
 * Extract an 11-character YouTube video ID from various URL formats or raw IDs
 */
function extractYouTubeId(input) {
  const trimmed = input.trim();
  // Direct 11-character ID check
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  // Match standard watch?v=, youtu.be/, embed/, or live/ URLs
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = trimmed.match(regExp);
  return match ? match[1] : null;
}

// Pinned Left & Right Button Click Events
btnPrev.addEventListener('click', () => loadCamera(currentIndex - 1));
btnNext.addEventListener('click', () => loadCamera(currentIndex + 1));

// Keyboard Left / Right Arrow Key Support (ignored while typing in input)
document.addEventListener('keydown', (e) => {
  if (document.activeElement === customInput) return;
  if (e.key === 'ArrowLeft') {
    loadCamera(currentIndex - 1);
  } else if (e.key === 'ArrowRight') {
    loadCamera(currentIndex + 1);
  }
});

/**
 * Live Digital Clock & Date Updater (UTC Readout)
 */
function updateClock() {
  const now = new Date();
  const hours = String(now.getUTCHours()).padStart(2, '0');
  const minutes = String(now.getUTCMinutes()).padStart(2, '0');
  const seconds = String(now.getUTCSeconds()).padStart(2, '0');
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');

  document.getElementById('live-clock').textContent = `${hours}:${minutes}:${seconds} UTC`;
  document.getElementById('live-date').textContent = `${year}-${month}-${day}`;
}

// Initialize system on page load
window.addEventListener('DOMContentLoaded', () => {
  updateClock();
  setInterval(updateClock, 1000);
  loadCamera(0);
});