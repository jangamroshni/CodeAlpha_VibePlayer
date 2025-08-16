const audio = new Audio();
        let playlist = [
            {
                title: "Jugraafiya",
                artist: "Udit Narayan, Shreya Ghoshal",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Placeholder: Replace with valid MP3 URL
                albumArt: "https://via.placeholder.com/300?text=Jugraafiya"
            },
            {
                title: "Deep Space",
                artist: "Bio Unit",
                src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Bio_Unit/Distant_Forecast/Bio_Unit_-_01_-_Deep_Space.mp3",
                albumArt: "https://placeimg.com/300/300/any"
            },
            {
                title: "Sample Song 2",
                artist: "Artist 2",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                albumArt: "https://via.placeholder.com/300?text=Album+2"
            }
        ];
        let favorites = [];

        let currentTrack = 0;
        let isPlaying = false;
        let isAutoplay = false;
        const loadingIndicator = document.getElementById('loadingIndicator');

        const playPauseBtn = document.getElementById('playPauseBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const progressBar = document.getElementById('progressBar');
        const volumeBar = document.getElementById('volumeBar');
        const songTitle = document.getElementById('songTitle');
        const artist = document.getElementById('artist');
        const albumArt = document.getElementById('albumArt');
        const currentTimeEl = document.getElementById('currentTime');
        const durationEl = document.getElementById('duration');
        const playIcon = document.getElementById('playIcon');
        const pauseIcon = document.getElementById('pauseIcon');
        const playlistEl = document.getElementById('playlist');
        const favoritesListEl = document.getElementById('favoritesList');
        const autoplayToggle = document.getElementById('autoplayToggle');
        const toggleAddSongForm = document.getElementById('toggleAddSongForm');
        const addSongForm = document.getElementById('addSongForm');
        const songTitleInput = document.getElementById('songTitleInput');
        const artistInput = document.getElementById('artistInput');
        const songUrlInput = document.getElementById('songUrlInput');
        const albumArtInput = document.getElementById('albumArtInput');
        const addSongBtn = document.getElementById('addSongBtn');
        const clearPlaylistBtn = document.getElementById('clearPlaylistBtn');
        const favoriteBtn = document.getElementById('favoriteBtn');
        const showPlayerBtn = document.getElementById('showPlayerBtn');
        const showPlaylistBtn = document.getElementById('showPlaylistBtn');
        const showFavoritesBtn = document.getElementById('showFavoritesBtn');
        const playerSection = document.getElementById('playerSection');
        const playlistSection = document.getElementById('playlistSection');
        const favoritesSection = document.getElementById('favoritesSection');

        // Set up audio event listeners for timing updates
        audio.addEventListener('timeupdate', () => {
            const currentTime = audio.currentTime;
            const duration = audio.duration || 0;
            progressBar.value = duration > 0 ? (currentTime / duration) * 100 : 0;
            currentTimeEl.textContent = formatTime(currentTime);
            durationEl.textContent = formatTime(duration);
        });

        audio.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(audio.duration);
            loadingIndicator.style.display = 'none';
        });

        audio.addEventListener('error', () => {
            loadingIndicator.style.display = 'none';
            currentTimeEl.textContent = '0:00';
            durationEl.textContent = '0:00';
            alert("Error loading the song. Please check the audio URL.");
        });

        function loadTrack(index) {
            if (index < 0 || index >= playlist.length) {
                currentTimeEl.textContent = '0:00';
                durationEl.textContent = '0:00';
                songTitle.textContent = 'No Song';
                artist.textContent = 'No Artist';
                albumArt.src = 'https://via.placeholder.com/300';
                return;
            }
            const track = playlist[index];
            audio.src = track.src;
            songTitle.textContent = track.title;
            artist.textContent = track.artist;
            albumArt.src = track.albumArt || "https://via.placeholder.com/300";
            audio.load();
            currentTimeEl.textContent = '0:00';
            durationEl.textContent = formatTime(audio.duration || 0);
            updatePlaylistUI();
            updateFavoritesUI();
            updateFavoriteButton();
        }

        function playPause() {
            if (isPlaying) {
                audio.pause();
                playIcon.classList.remove('hidden');
                pauseIcon.classList.add('hidden');
                isPlaying = false;
            } else {
                loadingIndicator.style.display = 'block';
                audio.play().then(() => {
                    playIcon.classList.add('hidden');
                    pauseIcon.classList.remove('hidden');
                    isPlaying = true;
                    loadingIndicator.style.display = 'none';
                }).catch(e => {
                    console.error("Playback failed:", e);
                    alert("Failed to play the song. Please ensure the audio URL is valid, CORS-enabled, and points to an MP3 file.");
                    loadingIndicator.style.display = 'none';
                    playIcon.classList.remove('hidden');
                    pauseIcon.classList.add('hidden');
                    currentTimeEl.textContent = '0:00';
                    durationEl.textContent = '0:00';
                });
            }
        }

        function nextTrack() {
            currentTrack = (currentTrack + 1) % playlist.length;
            loadTrack(currentTrack);
            if (isPlaying) {
                loadingIndicator.style.display = 'block';
                audio.play().then(() => {
                    loadingIndicator.style.display = 'none';
                }).catch(e => {
                    console.error("Playback failed:", e);
                    alert("Failed to play the song. Please ensure the audio URL is valid and CORS-enabled.");
                    loadingIndicator.style.display = 'none';
                    currentTimeEl.textContent = '0:00';
                    durationEl.textContent = '0:00';
                });
            }
        }

        function prevTrack() {
            currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
            loadTrack(currentTrack);
            if (isPlaying) {
                loadingIndicator.style.display = 'block';
                audio.play().then(() => {
                    loadingIndicator.style.display = 'none';
                }).catch(e => {
                    console.error("Playback failed:", e);
                    alert("Failed to play the song. Please ensure the audio URL is valid and CORS-enabled.");
                    loadingIndicator.style.display = 'none';
                    currentTimeEl.textContent = '0:00';
                    durationEl.textContent = '0:00';
                });
            }
        }

        function formatTime(seconds) {
            if (isNaN(seconds) || seconds < 0) return "0:00";
            const minutes = Math.floor(seconds / 60);
            seconds = Math.floor(seconds % 60);
            return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        }

        function updatePlaylistUI() {
            playlistEl.innerHTML = '';
            playlist.forEach((track, index) => {
                const li = document.createElement('li');
                li.className = `playlist-item p-2 cursor-pointer rounded ${index === currentTrack ? 'active' : ''}`;
                li.innerHTML = `<span class="truncate">${track.title}</span> - <span class="text-pink-200 truncate">${track.artist}</span>`;
                li.addEventListener('click', () => {
                    currentTrack = index;
                    loadTrack(currentTrack);
                    if (!isPlaying) playPause();
                });
                playlistEl.appendChild(li);
            });
        }

        function updateFavoritesUI() {
            favoritesListEl.innerHTML = '';
            favorites.forEach((track, index) => {
                const li = document.createElement('li');
                li.className = `favorite-item p-2 cursor-pointer rounded ${playlist[currentTrack] === track ? 'active' : ''}`;
                li.innerHTML = `<span class="truncate">${track.title}</span> - <span class="text-pink-200 truncate">${track.artist}</span>`;
                li.addEventListener('click', () => {
                    const playlistIndex = playlist.findIndex(p => p.src === track.src);
                    if (playlistIndex !== -1) {
                        currentTrack = playlistIndex;
                        loadTrack(currentTrack);
                        if (!isPlaying) playPause();
                    }
                });
                favoritesListEl.appendChild(li);
            });
        }

        function updateFavoriteButton() {
            const currentSong = playlist[currentTrack];
            favoriteBtn.classList.toggle('favorited', favorites.some(fav => fav.src === currentSong.src));
        }

        function addSongToPlaylist() {
            const title = songTitleInput.value.trim();
            const artist = artistInput.value.trim();
            const src = songUrlInput.value.trim();
            const albumArt = albumArtInput.value.trim() || "https://via.placeholder.com/300";

            if (title && artist && src) {
                if (!src.endsWith('.mp3') && !src.endsWith('.wav')) {
                    alert('Please provide a valid MP3 or WAV audio URL.');
                    return;
                }

                playlist.push({ title, artist, src, albumArt });
                currentTrack = playlist.length - 1;
                updatePlaylistUI();
                loadTrack(currentTrack);
                loadingIndicator.style.display = 'block';
                showSection(playerSection);
                audio.play().then(() => {
                    isPlaying = true;
                    playIcon.classList.add('hidden');
                    pauseIcon.classList.remove('hidden');
                    loadingIndicator.style.display = 'none';
                }).catch(e => {
                    console.error("Playback failed:", e);
                    alert("Failed to play the song. Please ensure the audio URL is valid, CORS-enabled, and points to an MP3 file.");
                    loadingIndicator.style.display = 'none';
                    playIcon.classList.remove('hidden');
                    pauseIcon.classList.add('hidden');
                    currentTimeEl.textContent = '0:00';
                    durationEl.textContent = '0:00';
                });
                songTitleInput.value = '';
                artistInput.value = '';
                songUrlInput.value = '';
                albumArtInput.value = '';
                addSongForm.classList.add('hidden');
            } else {
                alert('Please fill in all required fields (Title, Artist, Audio URL).');
            }
        }

        function clearPlaylist() {
            playlist = [];
            favorites = [];
            currentTrack = 0;
            audio.pause();
            isPlaying = false;
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
            songTitle.textContent = 'No Song';
            artist.textContent = 'No Artist';
            albumArt.src = 'https://via.placeholder.com/300';
            currentTimeEl.textContent = '0:00';
            durationEl.textContent = '0:00';
            updatePlaylistUI();
            updateFavoritesUI();
        }

        function toggleFavorite() {
            const currentSong = playlist[currentTrack];
            const isFavorited = favorites.some(fav => fav.src === currentSong.src);
            if (isFavorited) {
                favorites = favorites.filter(fav => fav.src !== currentSong.src);
            } else {
                favorites.push(currentSong);
            }
            updateFavoritesUI();
            updateFavoriteButton();
        }

        function showSection(section) {
            playerSection.classList.add('hidden');
            playlistSection.classList.add('hidden');
            favoritesSection.classList.add('hidden');
            showPlayerBtn.classList.remove('active');
            showPlaylistBtn.classList.remove('active');
            showFavoritesBtn.classList.remove('active');

            section.classList.remove('hidden');
            if (section === playerSection) showPlayerBtn.classList.add('active');
            else if (section === playlistSection) showPlaylistBtn.classList.add('active');
            else if (section === favoritesSection) showFavoritesBtn.classList.add('active');
        }

        showPlayerBtn.addEventListener('click', () => showSection(playerSection));
        showPlaylistBtn.addEventListener('click', () => showSection(playlistSection));
        showFavoritesBtn.addEventListener('click', () => showSection(favoritesSection));

        toggleAddSongForm.addEventListener('click', () => {
            addSongForm.classList.toggle('hidden');
        });

        addSongBtn.addEventListener('click', addSongToPlaylist);
        clearPlaylistBtn.addEventListener('click', clearPlaylist);
        favoriteBtn.addEventListener('click', toggleFavorite);

        progressBar.addEventListener('input', () => {
            if (audio.duration) {
                audio.currentTime = (progressBar.value / 100) * audio.duration;
            }
        });

        volumeBar.addEventListener('input', () => {
            audio.volume = volumeBar.value / 100;
        });

        autoplayToggle.addEventListener('change', () => {
            isAutoplay = autoplayToggle.checked;
        });

        playPauseBtn.addEventListener('click', playPause);
        nextBtn.addEventListener('click', nextTrack);
        prevBtn.addEventListener('click', prevTrack);

        audio.addEventListener('ended', () => {
            if (isAutoplay && playlist.length > 0) {
                nextTrack();
            } else {
                isPlaying = false;
                playIcon.classList.remove('hidden');
                pauseIcon.classList.add('hidden');
                currentTimeEl.textContent = '0:00';
            }
        });

        // Initialize playlist and first track
        loadTrack(currentTrack);
        updatePlaylistUI();
        updateFavoritesUI();