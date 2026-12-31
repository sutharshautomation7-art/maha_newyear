const music = document.getElementById('ourSong');
const musicToggle = document.getElementById('musicToggle');
musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = '♫ Pause our song';
      musicToggle.setAttribute('aria-pressed', 'true');
    } catch (error) {
      alert('Please add your music file as assets/our-song.mp3 first.');
    }
  } else {
    music.pause();
    musicToggle.textContent = '♫ Play our song';
    musicToggle.setAttribute('aria-pressed', 'false');
  }
});
document.getElementById('revealButton').addEventListener('click', () => {
  document.getElementById('finalMessage').hidden = false;
  document.getElementById('revealButton').textContent = 'A surprise, just for you ♡';
  document.getElementById('finalMessage').scrollIntoView({behavior:'smooth', block:'center'});
});
