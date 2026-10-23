// The spinnable 3D globe. It is created once and reused, so the picture doesn't reload each visit.
import { continents, oceans, countries, flag } from './geo.js';
import { progress } from './progress.js';

let globe = null;
let holder = null;
let onPick = () => {};

function pinsFor(layer) {
  if (layer === 'oceans') {
    return oceans.map(o => ({ kind: 'ocean', id: o.id, name: o.name, emoji: o.emoji, color: '#007aff', lat: o.lat, lng: o.lon }));
  }
  if (layer === 'countries') {
    return countries.filter(c => progress.isUnlocked(c))
      .map(c => ({ kind: 'country', id: c.id, name: c.name, emoji: flag(c.id), lat: c.lat, lng: c.lon }));
  }
  return continents.map(c => ({ kind: 'continent', id: c.id, name: c.name, emoji: c.emoji, color: c.color, lat: c.lat, lng: c.lon }));
}

function pinElement(pin) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = pin.kind === 'country' ? 'globe-pin globe-flag' : 'globe-pin';
  el.setAttribute('aria-label', pin.name);
  if (pin.kind === 'country') {
    el.textContent = pin.emoji;
  } else {
    el.style.background = pin.color;
    el.innerHTML = `<span class="pin-emoji">${pin.emoji}</span><span class="pin-name"></span>`;
    el.querySelector('.pin-name').textContent = pin.name;
  }
  el.style.pointerEvents = 'auto';
  el.addEventListener('click', e => {
    e.stopPropagation();
    onPick(pin);
  });
  return el;
}

// Phones are narrow, so the globe sits further away to fit across the screen.
const homeView = () => ({ lat: 20, lng: 10, altitude: holder && holder.clientWidth < 600 ? 3.1 : 1.8 });

function resize() {
  if (globe && holder) globe.width(holder.clientWidth).height(holder.clientHeight);
}

export function globeAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.Globe && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Puts the globe into `container` and shows the pins for `layer`. */
export function showGlobe(container, layer, pick) {
  onPick = pick;
  if (!holder) {
    holder = document.createElement('div');
    holder.className = 'globe-holder';
  }
  container.appendChild(holder);

  if (!globe) {
    globe = new window.Globe(holder, { animateIn: true })
      .globeImageUrl('img/earth.jpg')
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor('#9fd8ff')
      .htmlLat('lat')
      .htmlLng('lng')
      .htmlAltitude(0.02)
      .htmlElement(pinElement);
    if (globe.htmlElementVisibilityModifier) {
      // Hide pins on the far side of the globe.
      globe.htmlElementVisibilityModifier((el, visible) => {
        el.style.opacity = visible ? 1 : 0;
        el.style.pointerEvents = visible ? 'auto' : 'none';
      });
    }
    const controls = globe.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    holder.addEventListener('pointerdown', () => { controls.autoRotate = false; });
    globe.pointOfView(homeView());
    window.addEventListener('resize', resize);
  }
  globe.htmlElementsData(pinsFor(layer));
  requestAnimationFrame(resize);
}

export function resetGlobeView() {
  globe?.pointOfView(homeView(), 1200);
}
