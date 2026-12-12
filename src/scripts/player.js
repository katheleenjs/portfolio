import { playlist } from '../data/playlist.js';
import { nowStatus } from '../data/now.js';
import { getLang, t } from './i18n.js';

const DEFAULT_VOLUME = 0.35;
const FADE_DURATION = 650;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initLofiPlayer() {
  const root = document.querySelector('.lofi-player');
  if (!root) return;

  const audio = root.querySelector('[data-lofi-audio]');
  const toggle = root.querySelector('[data-player-toggle]');
  const previous = root.querySelector('[data-player-prev]');
  const next = root.querySelector('[data-player-next]');
  const track = root.querySelector('[data-player-track]');
  const position = root.querySelector('[data-player-position]');
  const status = root.querySelector('[data-player-status]');
  const icon = root.querySelector('[data-player-play-icon]');
  const volume = root.querySelector('[data-player-volume]');
  const progress = root.querySelector('[data-player-progress]');
  if (!audio || !toggle || !previous || !next || !track || !status || !icon) return;

  let index = 0;
  let playing = false;
  let targetVolume = Number(volume?.value ?? DEFAULT_VOLUME);
  let fadeFrame = 0;
  const hasTracks = Array.isArray(playlist) && playlist.length > 0;

  const announce = (key) => {
    status.dataset.i18n = key;
    status.textContent = t(key);
  };
  const trackTitle = (item) => typeof item.title === 'string'
    ? item.title
    : (item.title?.[getLang()] || item.title?.pt || t('player.trackEmpty'));
  const paintPosition = () => {
    if (position) position.textContent = `${String(index + 1).padStart(2, '0')} / ${String(playlist.length).padStart(2, '0')}`;
  };
  const paintProgress = () => {
    if (!progress) return;
    const duration = audio.duration;
    progress.value = Number.isFinite(duration) && duration > 0
      ? String(Math.round(Math.min(1, Math.max(0, audio.currentTime / duration)) * 100))
      : '0';
    progress.disabled = !Number.isFinite(duration) || duration <= 0;
  };
  const paintLabels = () => {
    toggle.setAttribute('aria-label', t(playing ? 'player.pause' : 'player.play'));
    toggle.setAttribute('title', t(playing ? 'player.pause' : 'player.play'));
    previous.setAttribute('aria-label', t('player.prev'));
    previous.setAttribute('title', t('player.prev'));
    next.setAttribute('aria-label', t('player.next'));
    next.setAttribute('title', t('player.next'));
    volume?.setAttribute('aria-label', t('player.volume'));
    icon.textContent = playing ? 'Ⅱ' : '▶';
  };
  const stopFade = () => {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    fadeFrame = 0;
  };
  const fadeTo = (target, duration = FADE_DURATION) => {
    stopFade();
    if (reducedMotion() || duration <= 0) {
      audio.volume = target;
      return;
    }
    const startVolume = audio.volume;
    const startTime = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      audio.volume = Math.min(1, Math.max(0, startVolume + (target - startVolume) * eased));
      if (progress < 1) fadeFrame = requestAnimationFrame(step);
      else fadeFrame = 0;
    };
    fadeFrame = requestAnimationFrame(step);
  };
  const loadTrack = (nextIndex) => {
    if (!hasTracks) return;
    index = (nextIndex + playlist.length) % playlist.length;
    const item = playlist[index];
    // HTMLAudioElement aceita caminhos locais relativos e URLs diretas HTTPS (MP3/OGG/AAC).
    audio.src = item.src;
    audio.load();
    audio.volume = targetVolume;
    track.textContent = trackTitle(item);
    paintPosition();
    paintProgress();
  };
  const changeTrack = async (direction) => {
    if (!hasTracks) {
      announce('player.noTracks');
      return;
    }
    const wasPlaying = playing;
    stopFade();
    if (wasPlaying) audio.pause();
    loadTrack(index + direction);
    if (wasPlaying) await playCurrent();
  };
  const playCurrent = async () => {
    stopFade();
    audio.volume = 0;
    try {
      await audio.play();
      fadeTo(targetVolume);
    } catch {
      audio.volume = targetVolume;
      announce('player.error');
    }
  };

  audio.volume = targetVolume;
  if (hasTracks) {
    loadTrack(0);
    announce('player.paused');
  } else {
    track.textContent = t('player.trackEmpty');
    announce('player.noTracks');
  }

  toggle.addEventListener('click', async () => {
    if (!hasTracks) {
      announce('player.noTracks');
      return;
    }
    if (playing) {
      stopFade();
      audio.pause();
      return;
    }
    await playCurrent();
  });

  previous.addEventListener('click', () => changeTrack(-1));
  next.addEventListener('click', () => changeTrack(1));

  volume?.addEventListener('input', () => {
    targetVolume = Math.min(1, Math.max(0, Number(volume.value)));
    if (playing) stopFade();
    audio.volume = targetVolume;
    volume.setAttribute('aria-valuetext', `${Math.round(targetVolume * 100)}%`);
  });
  progress?.addEventListener('input', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });

  audio.addEventListener('timeupdate', paintProgress);
  audio.addEventListener('loadedmetadata', paintProgress);
  audio.addEventListener('durationchange', paintProgress);
  audio.addEventListener('play', () => {
    playing = true;
    root.classList.add('is-playing');
    announce('player.playing');
    paintLabels();
  });
  audio.addEventListener('pause', () => {
    playing = false;
    root.classList.remove('is-playing');
    announce('player.paused');
    paintLabels();
  });
  audio.addEventListener('ended', async () => {
    if (!hasTracks) return;
    loadTrack(index + 1);
    await playCurrent();
  });
  audio.addEventListener('error', () => {
    playing = false;
    root.classList.remove('is-playing');
    stopFade();
    announce('player.error');
    paintLabels();
  });

  document.addEventListener('langchange', () => {
    if (!hasTracks) track.textContent = t('player.trackEmpty');
    else track.textContent = trackTitle(playlist[index]);
    announce(playing ? 'player.playing' : (hasTracks ? 'player.paused' : 'player.noTracks'));
    paintLabels();
  });
  paintLabels();
}

export function initNowStatus() {
  const target = document.querySelector('[data-now-message]');
  if (!target) return;
  const paint = () => { target.textContent = nowStatus[getLang()] || nowStatus.pt; };
  paint();
  document.addEventListener('langchange', paint);
}

export function initReadingProgress() {
  const bar = document.querySelector('[data-reading-progress]');
  if (!bar) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${progress})`;
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}
