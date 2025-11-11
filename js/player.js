const playlist = document.getElementById('playlist');
const audio = document.getElementById('audio');

playlist.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', () => {
        audio.src = item.dataset.file;
        audio.play();
    });
});
