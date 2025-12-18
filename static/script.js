/* =========================
   GLOBAL PLAYER
========================= */

const audio = new Audio();
let currentIndex = 0;
let isPlaying = false;

/* =========================
   SONG DATABASE
========================= */

const songs = [
    { title: "WHAT DID I MISS", artist: "Drake", src: "/static/Drake1.mp3", cover: "/static/whatDidimiss.jpg" },
    { title: "Passionfruit", artist: "Drake", src: "/static/Passionfruit.mp3", cover: "/static/poster2.jpg" },
    { title: "PartyNextDoor", artist: "PartyNextDoor", src: "/static/partynextdoor.mp3", cover: "/static/poster.jpg" },
    { title: "Zoo York", artist: "Lil Tjay", src: "/static/liltjay.mp3", cover: "/static/LilTjay.jpg" },
    { title: "War", artist: "Pop Smoke", src: "/static/popsmoke.mp3", cover: "/static/war.jpg" },
    { title: "All Day Live", artist: "Kanye West", src: "/static/KanyWest.mp3", cover: "/static/allday.jpg" }
];

/* =========================
   STORAGE
========================= */

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let playlists = JSON.parse(localStorage.getItem("playlists")) || {};

/* =========================
   LOAD SONG
========================= */

function loadSong(index) {
    currentIndex = index;
    audio.src = songs[index].src;

    document.getElementById("now-playing-title").textContent =
        `${songs[index].title} - ${songs[index].artist}`;

    document.getElementById("now-playing-cover").src = songs[index].cover;
}

/* =========================
   PLAY / PAUSE
========================= */

function togglePlay() {
    if (!isPlaying) {
        audio.play();
    } else {
        audio.pause();
    }
    isPlaying = !isPlaying;
    const playBtn = document.getElementById("play-pause");
    if (playBtn) {
        playBtn.innerHTML = isPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    }
}

/* =========================
   NEXT / PREV
========================= */

function changeSong(dir) {
    currentIndex = (currentIndex + dir + songs.length) % songs.length;
    loadSong(currentIndex);
    audio.play();
    isPlaying = true;
    const playBtn = document.getElementById("play-pause");
    if (playBtn) playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}

/* =========================
   SONG CARD CREATOR
========================= */

function createSongCard(index) {
    const song = songs[index];
    const div = document.createElement("div");
    div.className = "song";

    const isFav = favorites.includes(index);

    div.innerHTML = `
        <img src="${song.cover}">
        <div class="song-info">
            <div class="song-title">${song.title}</div>
            <div class="song-artist">${song.artist}</div>
            <div class="song-actions">
                <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
                <i class="fa-solid fa-ellipsis"></i>
            </div>
        </div>
    `;

    // PLAY song on card click
    div.addEventListener("click", () => {
        loadSong(index);
        audio.play();
        isPlaying = true;
        const playBtn = document.getElementById("play-pause");
        if (playBtn) playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    });

    // FAVORITE toggle
    const heart = div.querySelector(".fa-heart");
    heart.addEventListener("click", (e) => {
        e.stopPropagation();
        if (favorites.includes(index)) {
            favorites = favorites.filter(i => i !== index);
            heart.classList.replace("fa-solid", "fa-regular");
        } else {
            favorites.push(index);
            heart.classList.replace("fa-regular", "fa-solid");
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
    });

    // PLAYLIST save
    const dots = div.querySelector(".fa-ellipsis");
    dots.addEventListener("click", (e) => {
        e.stopPropagation();
        const name = prompt("Playlist name:");
        if (!name) return;

        playlists[name] = playlists[name] || [];
        if (!playlists[name].includes(index)) playlists[name].push(index);

        localStorage.setItem("playlists", JSON.stringify(playlists));
        alert(`Saved "${song.title}" to playlist "${name}"`);
    });

    return div;
}

/* =========================
   PAGE RENDERING
========================= */

function renderPage() {
    const container = document.querySelector(".song-row");
    if (!container) return;

    container.innerHTML = "";

    if (container.dataset.type === "favorites") {
        favorites.forEach(i => container.appendChild(createSongCard(i)));
    } else if (container.dataset.type === "playlist") {
        const name = container.dataset.name;
        (playlists[name] || []).forEach(i => container.appendChild(createSongCard(i)));
    } else {
        songs.forEach((_, i) => container.appendChild(createSongCard(i)));
    }
}

/* =========================
   CONTROLS
========================= */

document.getElementById("play-pause")?.addEventListener("click", togglePlay);
document.getElementById("next")?.addEventListener("click", () => changeSong(1));
document.getElementById("prev")?.addEventListener("click", () => changeSong(-1));

/* =========================
   PROGRESS BAR
========================= */

const progress = document.getElementById("progress");
audio.addEventListener("timeupdate", () => {
    if (!progress) return;
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});
progress?.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

/* =========================
   INIT
========================= */

renderPage();
loadSong(0);
