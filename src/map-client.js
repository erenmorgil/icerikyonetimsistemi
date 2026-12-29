import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

/* global __GOOGLE_MAPS_API_KEY__, __GOOGLE_MAPS_MAP_ID__ */

const OFFICE_COORDS = { lat: 41.0782, lng: 29.0114 };

function showMapAlert(container, message) {
  container.innerHTML = '';
  const banner = document.createElement('div');
  banner.setAttribute('role', 'alert');
  banner.className = 'map-alert';
  banner.textContent = message;
  container.appendChild(banner);
}

async function initContactMap() {
  const el = document.getElementById('aurenisMap');
  if (!el) return;

  const lang = el.dataset.lang === 'en' ? 'en' : 'tr';
  const title = el.dataset.title || 'Aurenis Danışmanlık';
  const address = el.dataset.address || 'Levent Mah. Cömert Sok. No: 53, Beşiktaş / İstanbul';
  const apiKey = (typeof __GOOGLE_MAPS_API_KEY__ === 'string' && __GOOGLE_MAPS_API_KEY__) || '';
  const mapId = (typeof __GOOGLE_MAPS_MAP_ID__ === 'string' && __GOOGLE_MAPS_MAP_ID__) || 'DEMO_MAP_ID';

  const errorText =
    lang === 'en'
      ? 'Unable to load the interactive Google Map right now. Please use the "Open in Google Maps" link below.'
      : 'Etkileşimli Google Haritası şu anda yüklenemedi. Aşağıdaki "Google Haritalar\'da Aç" bağlantısını kullanabilirsiniz.';

  if (!apiKey) {
    showMapAlert(el, errorText);
    return;
  }

  window.gm_authFailure = () => {
    showMapAlert(el, errorText);
  };

  try {
    setOptions({ key: apiKey, v: 'weekly', language: lang });
    const { Map, InfoWindow } = await importLibrary('maps');
    const { AdvancedMarkerElement, PinElement } = await importLibrary('marker');

    const map = new Map(el, {
      center: OFFICE_COORDS,
      zoom: 15,
      mapId,
      internalUsageAttributionIds: ['gmp_git_agentskills_v1'],
      gestureHandling: 'cooperative',
      mapTypeControl: false,
      streetViewControl: false,
    });

    const pin = new PinElement({
      background: '#2B1F24',
      borderColor: '#B8915A',
      glyphColor: '#DFC089',
      glyphText: 'A',
    });

    const marker = new AdvancedMarkerElement({
      map,
      position: OFFICE_COORDS,
      title,
      content: pin,
    });

    const infoCard = document.createElement('div');
    infoCard.style.cssText = 'font-family: "Plus Jakarta Sans", sans-serif; color: #2B1F24; padding: 4px 2px; max-width: 240px;';
    const heading = document.createElement('strong');
    heading.style.cssText = 'display: block; font-size: 14px; margin-bottom: 4px;';
    heading.textContent = title;
    const addr = document.createElement('span');
    addr.style.cssText = 'font-size: 12.5px; color: #5D4D53; line-height: 1.45; white-space: pre-line;';
    addr.textContent = address;
    infoCard.appendChild(heading);
    infoCard.appendChild(addr);

    const infoWindow = new InfoWindow({ content: infoCard });
    infoWindow.open({ anchor: marker, map });

    marker.addListener('click', () => {
      infoWindow.open({ anchor: marker, map });
    });
  } catch (err) {
    console.error('Google Maps load error:', err);
    showMapAlert(el, errorText);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactMap);
} else {
  initContactMap();
}
