// ---------- Song Data ----------
const songs = [
    { title: "WHAT DID I MISS", artist: "DRAKE", file: "Drake1.mp3", cover: "whatDidimiss.jpg" },
    { title: "Passionfruit", artist: "DRAKE", file: "Passionfruit.mp3", cover: "poster2.jpg" },
    { title: "Party Next Door", artist: "P.N.D", file: "partynextdoor.mp3", cover: "poster.jpg" },
    { title: "Zoo York", artist: "Lil Tjay ft. Fivio Foreign & Pop Smoke", file: "liltjay.mp3", cover: "LilTjay.jpg" },
    { title: "War", artist: "Pop Smoke ft. Lil Tjay", file: "popsmoke.mp3", cover: "war.jpg" },
    { title: "All Day Live", artist: "Kanye West", file: "KanyWest.mp3", cover: "allday.jpg" }
];

// ---------- DOM Elements ----------
const audio = new Audio();
const nowCover = document.getElementById('now-playing-cover');
const nowTitle = document.getElementById('now-playing-title');
const playBtn = document.getElementById('play-pause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const progress = document.getElementById('progress');

let currentSongIndex = 0;
let isPlaying = false;

// ---------- Functions ----------
function loadSong(index) {
    const song = songs[index];
    audio.src = `/static/${song.file}`;
    nowCover.src = `/static/${song.cover}`;
    nowTitle.textContent = `${song.title} - ${song.artist}`;
    audio.currentTime = 0;
    if(isPlaying) audio.play();
}

// Play / Pause
function togglePlay() {
    if(isPlaying){
        audio.pause();
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        isPlaying = false;
    } else {
        audio.play();
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        isPlaying = true;
    }
}

// Next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    isPlaying = true;
}

// Previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    isPlaying = true;
}

// Update progress bar
audio.addEventListener('timeupdate', () => {
    if(audio.duration){
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;
    }
});

// Click on progress bar
progress.addEventListener('input', () => {
    if(audio.duration){
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

// Click on a song in the grid
const songElements = document.querySelectorAll('.song');
songElements.forEach((el, index) => {
    el.addEventListener('click', () => {
        currentSongIndex = index;
        loadSong(currentSongIndex);
        audio.play();
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        isPlaying = true;
    });
});

// Button Events
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// ---------- Initialize ----------
loadSong(currentSongIndex);

