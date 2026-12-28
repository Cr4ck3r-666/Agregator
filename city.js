const cameraFeeds = [
  {
    id: 'CAM-01',
    name: 'EARTH CAM',
    location: 'CUBLIN ,IRELAND',
    videoId: '3nyPER2kzqk'
  },
  {
    id: 'CAM-02',
    name: 'SEE JACKSON HOLE',
    location: 'LEAVENWORTH ,WASHINKON ,USA',
    videoId: 'TmtVbezZaqg' 
  },
  {
    id: 'CAM-03',
    name: 'FERATEL - YOU WINDOW TO THE WORLD',
    location: 'AUSTRIA',
    videoId: 'NIuO6hrFTrg' 
  },
  {
    id: 'CAM-04',
    name: 'TELE 1 ZENTRALSCHWEIZER FERNSCHEN',
    location: 'LUZENE ,SWITZERLAND',
    videoId: 'QIt1FaDMnQc'
  },
  {
    id: 'CAM-05',
    name: 'CANMOREALBERTA.COM',
    location: 'Canmore Main Street ,Alberta ,USA',
    videoId: '_0wPODlF9wU'
  },
  {
    id: 'CAM-06',
    name: 'DELTATECH CALGARY',
    location: 'CALGARY ,CANADA',
    videoId: 'MwcqP3ta6RI'
  },
  {
    id: 'CAM-07',
    name: 'DELTATECH CALGARY',
    location: 'CALGARY CENTRAL MEMORIAL PARK ,CANADA',
    videoId: 'xsRDTfuksyI'
  },
  {
    id: 'CAM-08',
    name: 'COWHITEROCK',
    location: 'WHITEROCK ,CANADA',
    videoId: '4MK3E9EWDSY'
  },
  {
    id: 'CAM-09',
    name: 'KABUKICHO LIVE CHANEL',
    location: 'SHINJUKU ,TOKIO ,JAPAN',
    videoId: 'DjdUEyjx8GM'
  },
  {
    id: 'CAM-10',
    name: '東京ドームシティ',
    location: 'DOMECITY ,TOKIO ,JAPAN',
    videoId: '7XzfKy8CzdY'
  },
  {
    id: 'CAM-11',
    name: 'EBOUWEBCAM.NL',
    location: 'GROTEMARKT ,GRONINGEN ,NETHERLANDS',
    videoId: 'ZjfFGJlkjmE'
  },
  {
    id: 'CAM-12',
    name: 'EARTHCAM',
    location: 'NEW ORLEAN ,LUISIANA ,USA',
    videoId: 'xqdukYhcGEU'
  },
  {
    id: 'CAM-13',
    name: 'EARTHCAM',
    location: 'NEW ORLEAN ,LUISIANA ,USA',
    videoId: 'QxFFjXu_zqs'
  },
  {
    id: 'CAM-14',
    name: 'EARTHCAM',
    location: 'TIMES SQUARE ,NEW YORK ,USA',
    videoId: 'KHy_n-EMWY8'
  },
  {
    id: 'CAM-15',
    name: 'EARTHCAM',
    location: 'TIMES SQUARE ,NEW YORK ,USA',
    videoId: 'ZxCeWQ3Lcig'
  },
  {
    id: 'CAM-16',
    name: 'BRYANT PARK NYC',
    location: 'BANK OF AMERICA ,NEW YORK ,USA',
    videoId: 'huYIgYbYQgM'
  },
  {
    id: 'CAM-17',
    name: 'EARTH NOW',
    location: 'ALL IN ,SWEDEN',
    videoId: 'YlMYlOjhF9U'
  },
  {
    id: 'CAM-18',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'SUKHUMVIT ROAD ,BANGKOK ,THAILAND',
    videoId: 'UemFRPrl1hk'
  },
  {
    id: 'CAM-19',
    name: 'JAZBAZ PHILIPPINES',
    location: 'FISH SELLER SERVERY ,DAVAO CITY ,PHILIPPINES',
    videoId: 'xOGUzy6CMAg'
  },
  {
    id: 'CAM-20',
    name: 'RONDO BLACHARZY SUWAŁKI | CAMTECH',
    location: 'RONDO BLACHARZY ,SUWAŁKI ,POLAND',
    videoId: 'qVFjcZGxF_I'
  },
  {
    id: 'CAM-21',
    name: 'TELEPORT.CAMERA',
    location: 'VENICE BEACH ,LOS ANGELES ,USA',
    videoId: 'EO_1LWqsCNE'
  },
  {
    id: 'CAM-22',
    name: 'Алёна Юнусова',
    location: 'ST. PETERSBURG ,RUSSIA',
    videoId: 'RDchI1SLh4Q'
  },
  {
    id: 'CAM-23',
    name: 'LARRYROS',
    location: 'LENSK ,RUSSIA',
    videoId: '_bOusXFeu84'
  },
  {
    id: 'CAM-24',
    name: 'EARTH TV',
    location: 'ALL WORLD',
    videoId: 'HfgIFGbdGJ0'
  },
  {
    id: 'CAM-25',
    name: 'NOW4RENT',
    location: 'AMSTERDAM ,NETHERLANDS',
    videoId: 'Gd9d4q6WvUY'
  },
  {
    id: 'CAM-26',
    name: 'Bouwwebcam - live stream & timelapse video',
    location: 'STATIONSEILAND ,AMSTERDAM ,NETHERLANDS',
    videoId: '1phWWCgzXgM'
  },
  {
    id: 'CAM-27',
    name: 'CHRISTIAN HUTTENMOSER',
    location: 'BASEL ,SWITZERLAND',
    videoId: 'jtLh8BdmHUU'
  },
  {
    id: 'CAM-28',
    name: 'ABIKUS STREAMING',
    location: 'CZĘSTOCHOWA ,POLAND',
    videoId: 'eb51ISty9AI'
  },
  {
    id: 'CAM-29',
    name: 'VATICAN NEWS',
    location: 'SANTA PETRUS PLEACE ,VATICAN',
    videoId: 'x4F6qn3VCTs'
  },
  {
    id: 'CAM-30',
    name: 'TORONTOLIVE4K',
    location: 'TORONTO ,CANADA',
    videoId: 'bbjwotvAvDM'
  },
  {
    id: 'CAM-31',
    name: 'TERRA-HD.DE',
    location: 'MARKPLATZ ,HILDESHEIM ,DETUSHLAND',
    videoId: '671yJ4jELFg'
  },
  {
    id: 'CAM-32',
    name: 'SHOWME CARIBBEAN',
    location: 'BRION CITY HOTEL ,WILLEMSTAD ,Curaçao',
    videoId: '28U-t3fA9ks'
  },
  {
    id: 'CAM-33',
    name: 'THE REAL SAMUI WEBCAM',
    location: 'KOH SAMUI ,THAILAND',
    videoId: 'Jv_2vPCbZUo'
  },
  {
    id: 'CAM-34',
    name: 'CAMPING CAP-BLANCH',
    location: 'ALBIR ,SPAIN',
    videoId: 'mdOqWWUxIJw'
  },
  {
    id: 'CAM-35',
    name: 'MADEIRA-WEB',
    location: 'MADEIRA',
    videoId: 'sf8BtlhCHo4'
  },
  {
    id: 'CAM-36',
    name: 'AXIS EXPERIENCE CENTER',
    location: 'CAPELLE ,NETHERLANDS',
    videoId: 'Jy1Y9f8NEY0'
  },
  {
    id: 'CAM-37',
    name: '【LIVE】新宿 大ガード交差点 Tokyo Shinjuku Live Ch',
    location: 'SHINJUKU ,TOKIO ,JAPAN',
    videoId: '6dp-bvQ7RWo'
  },
  {
    id: 'CAM-38',
    name: 'テイケイ公式チャンネル',
    location: 'SHINJUKU ,TOKIO ,JAPAN',
    videoId: 'ErHJBXTmm2Q'
  },
  {
    id: 'CAM-39',
    name: 'SAIMA TELECOM',
    location: 'ALA-TOO SQUARE, BISKHEK, KYRGYSTAN',
    videoId: 'GQRnp3GLx1U'
  },
  {
    id: 'CAM-40',
    name: 'MELBOURNE LUXURY ACCOMODATION',
    location: 'MELBOURNE ,USA',
    videoId: 'l_8DrACHpwY'
  },
  {
    id: 'CAM-41',
    name: 'CITYSCAPE LIVE',
    location: 'MELBOURNE ,USA',
    videoId: 'gEbrHdFRgpQ'
  },
  {
    id: 'CAM-42',
    name: 'CITY OF RENO',
    location: 'RENO ,NEVADA ,USA',
    videoId: 'laopqyiYlxg'
  },
  {
    id: 'CAM-43',
    name: 'USE-IP LTD',
    location: 'DOVER ,UK',
    videoId: 'AQMaw6OAeHY'
  },
  {
    id: 'CAM-44',
    name: 'PHRIPERIQUE NORD',
    location: 'PORTE DE LA PAPE',
    videoId: 'z545k7Tcb5o'
  },
  {
    id: 'CAM-45',
    name: 'SKIVIEWCA',
    location: 'OTTAWA ,CANADA',
    videoId: 'ygedW8Q-pOc'
  },
  {
    id: 'CAM-46',
    name: 'DESTC',
    location: 'OTTAWA ,CANADA',
    videoId: 'lLYosWv_AwQ'
  },
  {
    id: 'CAM-47',
    name: 'UMBRIA WEBCAM 2',
    location: 'ASSIS ,ITALIA',
    videoId: 'S6v-8dHcd04'
  },
  {
    id: 'CAM-48',
    name: 'Winter Garden Heritage Foundation',
    location: 'WINTER GARDEN ,FLORIDA ,USA',
    videoId: 'sKcmQQqzQcM'
  },
  {
    id: 'CAM-49',
    name: 'FAIREFILM',
    location: 'LOS ANGELES ,USA',
    videoId: '5OQkDgsIhHk'
  },
  {
    id: 'CAM-50',
    name: 'I LOVE YOUVENICE',
    location: 'VENICE ,ITALY',
    videoId: 'nviU2HYj-Jc'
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
  close("City.html");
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