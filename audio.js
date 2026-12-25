// A Home Screen app can get stuck resuming Web Audio on iOS. Play media
// directly in the tap handler there, including on iPads in desktop mode.
const appleMobile = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let context, started = false, muted = false;
const clips = new Map();
const effects = new Set();
const media = new Map();

async function playFile(name,loop) {
  let file = media.get(name);
  if (!file || file.error) {
    file = new Audio();
    file.crossOrigin = 'anonymous';
    file.src = `./audio/${name}.wav`;
    file.loop = loop;
    media.set(name,file);
  }
  if (loop && !file.paused) return true;
  let timer;
  try {
    if (!loop && file.currentTime) file.currentTime = 0;
    // A pending play() can leave paused=false even though no sound started.
    // Discard that player so the next tap gets a fresh attempt.
    const timeout = new Promise(resolve => {
      timer = setTimeout(() => {
        file.pause();
        if (media.get(name) === file) media.delete(name);
        resolve(false);
      },5000);
    });
    return await Promise.race([file.play().then(() => true),timeout]);
  } catch {
    // A later tap can retry if the browser blocked playback.
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function clip(name) {
  if (!clips.has(name)) {
    const buffer = fetch(`./audio/${name}.wav`)
      .then(response => response.arrayBuffer())
      .then(bytes => context.decodeAudioData(bytes))
      .catch(() => { clips.delete(name); return null; });
    clips.set(name,buffer);
  }
  return clips.get(name);
}

async function play(name,loop) {
  if (!context) return playFile(name,loop);
  const buffer = await clip(name);
  if (!context || (!loop && (muted || document.hidden))) return false;
  if (!buffer) return !muted && !document.hidden && playFile(name,loop);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = loop;
  source.connect(context.destination);
  if (!loop) {
    effects.add(source);
    source.onended = () => effects.delete(source);
  }
  source.start();
  return context.state === 'running';
}

export function startAudio() {
  if (muted || document.hidden) return;
  if (!started) {
    started = true;
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch { /* Audio session selection is optional. */ }
    if (!appleMobile) {
      try { context = new AudioContext(); }
      catch { /* Use media elements when Web Audio is unavailable. */ }
    }
    if (context) play('ambience',true);
  }
  if (!context || media.has('ambience')) playFile('ambience',true);
  if (context && context.state !== 'running') {
    context.resume().catch(() => {
      if (!context || muted || document.hidden) return;
      context.close().catch(() => {});
      context = null;
      playFile('ambience',true);
    });
  }
}

export function cue(name) {
  if (started && !muted && !document.hidden) return play(name,false);
}

function pause() {
  for (const file of media.values()) file.pause();
  for (const source of effects) source.stop();
  effects.clear();
  context?.suspend().catch(() => {});
}
function sync() {
  if (!started || muted) return;
  if (document.hidden) pause();
  else startAudio();
}

export function setMuted(value) {
  muted = value;
  if (muted) pause();
}

document.addEventListener('visibilitychange',sync);
window.addEventListener('pagehide',pause);
window.addEventListener('pageshow',sync);
