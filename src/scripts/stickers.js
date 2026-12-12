const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
let topLayer = 20;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setOffset(element, x, y) {
  element.style.setProperty('--drag-x', `${x}px`);
  element.style.setProperty('--drag-y', `${y}px`);
}

function resetStage(stage) {
  const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  stage.querySelectorAll('.draggable-sticker').forEach((sticker) => {
    sticker.classList.remove('is-dragging');
    sticker.style.transition = motionAllowed ? `transform .4s ${EASE}, filter .3s ${EASE}` : 'none';
    setOffset(sticker, 0, 0);
    sticker.style.setProperty('--sticker-scale', '1');
    sticker.style.setProperty('--sticker-rotation', sticker.dataset.restRotation || '0deg');
    sticker.style.zIndex = '';
    sticker._dragState = { x: 0, y: 0 };
  });
  window.setTimeout(() => {
    stage.querySelectorAll('.draggable-sticker').forEach((sticker) => { sticker.style.transition = ''; });
  }, motionAllowed ? 430 : 0);
  topLayer = 20;
}

function attachDrag(sticker, stage) {
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  sticker._dragState = { x: 0, y: 0 };
  sticker.style.setProperty('--sticker-rotation', sticker.dataset.restRotation || '0deg');
  setOffset(sticker, 0, 0);

  sticker.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    pointerId = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    topLayer += 1;
    sticker.style.zIndex = String(topLayer);
    sticker.style.transition = motionAllowed ? 'filter .18s ease' : 'none';
    sticker.classList.add('is-dragging');
    sticker.style.setProperty('--sticker-scale', motionAllowed ? '1.08' : '1');
    sticker.setPointerCapture(pointerId);
  });

  sticker.addEventListener('pointermove', (event) => {
    if (pointerId === null || event.pointerId !== pointerId) return;
    const stageRect = stage.getBoundingClientRect();
    const stickerRect = sticker.getBoundingClientRect();
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    const nextLeft = clamp(stickerRect.left + dx, stageRect.left, stageRect.right - stickerRect.width);
    const nextTop = clamp(stickerRect.top + dy, stageRect.top, stageRect.bottom - stickerRect.height);
    const actualX = nextLeft - stickerRect.left;
    const actualY = nextTop - stickerRect.top;
    sticker._dragState.x += actualX;
    sticker._dragState.y += actualY;
    setOffset(sticker, sticker._dragState.x, sticker._dragState.y);
    lastX = event.clientX;
    lastY = event.clientY;
  });

  const finish = (event) => {
    if (pointerId === null || (event && event.pointerId !== pointerId)) return;
    const capturedId = pointerId;
    pointerId = null;
    sticker.classList.remove('is-dragging');
    sticker.style.transition = motionAllowed ? `transform .4s ${EASE}, filter .3s ${EASE}` : 'none';
    sticker.style.setProperty('--sticker-scale', '1');
    if (motionAllowed) {
      const naturalRotation = `${(Math.random() * 8 - 4).toFixed(1)}deg`;
      sticker.style.setProperty('--sticker-rotation', naturalRotation);
    }
    if (sticker.hasPointerCapture?.(capturedId)) sticker.releasePointerCapture(capturedId);
    window.setTimeout(() => { sticker.style.transition = ''; }, 430);
  };

  sticker.addEventListener('pointerup', finish);
  sticker.addEventListener('pointercancel', finish);
  sticker.addEventListener('lostpointercapture', finish);
}

export function initStickers() {
  const stages = [...document.querySelectorAll('[data-sticker-stage]')];
  if (!stages.length || !window.PointerEvent) return;

  stages.forEach((stage) => {
    const stickers = [...stage.querySelectorAll('.draggable-sticker')];
    const reset = stage.querySelector('[data-sticker-reset]') || stage.parentElement?.querySelector('[data-sticker-reset]');
    reset?.addEventListener('click', () => resetStage(stage));

    stickers.forEach((sticker) => attachDrag(sticker, stage));
  });
}
