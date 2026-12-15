/**
 * Shared HTML5 video keyboard and preview helpers for product demo players.
 */

export function handleVideoKeyDown(e, video) {
  if (!video) return;

  const key = e.key;
  if (key === ' ' || key === 'Spacebar' || key === 'k' || key === 'K') {
    e.preventDefault();
    e.stopPropagation();
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    return;
  }

  if (key === 'ArrowLeft' || key === 'j' || key === 'J') {
    e.preventDefault();
    e.stopPropagation();
    const step = key === 'ArrowLeft' ? 5 : 10;
    video.currentTime = Math.max(0, (video.currentTime || 0) - step);
    return;
  }

  if (key === 'ArrowRight' || key === 'l' || key === 'L') {
    e.preventDefault();
    e.stopPropagation();
    const step = key === 'ArrowRight' ? 5 : 10;
    const maxTime = Number.isFinite(video.duration) ? video.duration : Infinity;
    video.currentTime = Math.min(maxTime, (video.currentTime || 0) + step);
    return;
  }

  if (key === 'ArrowUp') {
    e.preventDefault();
    e.stopPropagation();
    video.volume = Math.min(1, Number((video.volume + 0.1).toFixed(2)));
    return;
  }

  if (key === 'ArrowDown') {
    e.preventDefault();
    e.stopPropagation();
    video.volume = Math.max(0, Number((video.volume - 0.1).toFixed(2)));
    return;
  }

  if (key === 'm' || key === 'M') {
    e.preventDefault();
    e.stopPropagation();
    video.muted = !video.muted;
    return;
  }

  if (key === 'f' || key === 'F') {
    e.preventDefault();
    e.stopPropagation();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      video.requestFullscreen?.().catch(() => {});
    }
  }
}

export function attachVideoPreviewFrame(video, previewTime = 14.0) {
  if (!video) return;

  const capturePoster = () => {
    if (video && video.paused && !video.poster) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
        const ctx = canvas.getContext('2d');
        if (ctx && canvas.width > 0 && canvas.height > 0) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          if (dataUrl && dataUrl.length > 500) {
            video.poster = dataUrl;
          }
        }
      } catch {
        // Ignore if canvas capture is restricted
      }
    }
  };

  const initFrame = () => {
    if (video.paused && video.currentTime === 0) {
      video.currentTime = previewTime;
    }
  };

  video.addEventListener('seeked', capturePoster, { once: true });
  if (video.readyState >= 2) {
    initFrame();
  } else {
    video.addEventListener('loadeddata', initFrame, { once: true });
  }
}
