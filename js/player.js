document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('anime-video');
    const playPauseBtn = document.getElementById('play-pause');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeBar = document.getElementById('volume-bar');
    const fullscreenBtn = document.getElementById('fullscreen');
    
    const urlParams = new URLSearchParams(window.location.search);
    const animeId = urlParams.get('id') || 1;
    
    const anime = animeData.find(a => a.id === parseInt(animeId)) || animeData[0];
    
    document.getElementById('anime-title').textContent = anime.title;
    document.getElementById('anime-rating').textContent = anime.rating;
    document.getElementById('anime-year').textContent = anime.releaseDate;
    document.getElementById('anime-episodes').textContent = anime.episodes;
    document.getElementById('anime-synopsis').textContent = anime.synopsis;
    
    const genreList = document.getElementById('anime-genres');
    if (genreList) {
        genreList.innerHTML = '';
        anime.genres.forEach(genre => {
            const genreTag = document.createElement('span');
            genreTag.className = 'genre-tag';
            genreTag.textContent = genre;
            genreList.appendChild(genreTag);
        });
    }
    
    if (anime.videoUrl) {
        video.querySelector('source').src = anime.videoUrl;
        video.load();
    }
    
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', function() {
            if (video.paused) {
                video.play();
                this.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                video.pause();
                this.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        video.addEventListener('play', function() {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        });
        
        video.addEventListener('pause', function() {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
    }
    
    if (video && progressBar) {
        video.addEventListener('timeupdate', function() {
            const progress = (video.currentTime / video.duration) * 100;
            progressBar.value = progress || 0;
            
            currentTimeEl.textContent = formatTime(video.currentTime);
        });
        
        video.addEventListener('loadedmetadata', function() {
            durationEl.textContent = formatTime(video.duration);
        });
        
        progressBar.addEventListener('input', function() {
            const time = (this.value / 100) * video.duration;
            video.currentTime = time;
        });
    }
    
    if (volumeBar && volumeBtn) {
        volumeBar.addEventListener('input', function() {
            video.volume = this.value / 100;
            
            if (video.volume === 0) {
                volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            } else if (video.volume < 0.5) {
                volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
            } else {
                volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            }
        });
        
        volumeBtn.addEventListener('click', function() {
            if (video.volume > 0) {
                video.volume = 0;
                volumeBar.value = 0;
                this.innerHTML = '<i class="fas fa-volume-mute"></i>';
            } else {
                video.volume = 0.8;
                volumeBar.value = 80;
                this.innerHTML = '<i class="fas fa-volume-up"></i>';
            }
        });
    }
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            const videoContainer = document.querySelector('.video-player');
            
            if (!document.fullscreenElement) {
                if (videoContainer.requestFullscreen) {
                    videoContainer.requestFullscreen();
                } else if (videoContainer.webkitRequestFullscreen) {
                    videoContainer.webkitRequestFullscreen();
                } else if (videoContainer.msRequestFullscreen) {
                    videoContainer.msRequestFullscreen();
                }
                this.innerHTML = '<i class="fas fa-compress"></i>';
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
                this.innerHTML = '<i class="fas fa-expand"></i>';
            }
        });
        
        document.addEventListener('fullscreenchange', function() {
            if (!document.fullscreenElement) {
                fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
            }
        });
    }
    
    loadEpisodes(animeId);
    
    loadRecommendations(animeId);
    
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
});

function loadEpisodes(animeId) {
    const episodesContainer = document.querySelector('.episodes-container');
    if (!episodesContainer) return;
    
    const existingEpisodes = episodesContainer.querySelectorAll('.episode-item:not(:first-child)');
    existingEpisodes.forEach(ep => ep.remove());
    
    const episodeCount = animeData.find(a => a.id === parseInt(animeId))?.episodes || 12;
    
    for (let i = 2; i <= Math.min(10, episodeCount); i++) {
        const episodeItem = document.createElement('div');
        episodeItem.className = 'episode-item';
        episodeItem.innerHTML = `
            <div class="episode-number">${i.toString().padStart(2, '0')}</div>
            <div class="episode-info">
                <h4>Episode ${i}</h4>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <div class="episode-meta">
                    <span><i class="far fa-clock"></i> 24 min</span>
                    <span><i class="far fa-calendar"></i> ${i % 30 + 1} Apr 2019</span>
                </div>
            </div>
            <button class="play-episode"><i class="fas fa-play"></i></button>
        `;
        
        episodesContainer.appendChild(episodeItem);
        
        const playBtn = episodeItem.querySelector('.play-episode');
        playBtn.addEventListener('click', function() {
            document.querySelectorAll('.episode-item').forEach(item => {
                item.classList.remove('active');
            });
            
            episodeItem.classList.add('active');
            
            alert(`Memutar episode ${i}. Dalam aplikasi nyata, ini akan mengganti sumber video.`);
        });
    }
}

function loadRecommendations(animeId) {
    const recommendationsContainer = document.querySelector('.recommendation-list');
    if (!recommendationsContainer) return;
    
    const currentAnimeId = parseInt(animeId);
    const otherAnime = animeData.filter(a => a.id !== currentAnimeId);
    const shuffled = otherAnime.sort(() => 0.5 - Math.random());
    const recommendations = shuffled.slice(0, 5);
    
    recommendationsContainer.innerHTML = '';
    
    recommendations.forEach(anime => {
        const recItem = document.createElement('a');
        recItem.className = 'recommendation-item';
        recItem.href = `watch.html?id=${anime.id}`;
        
        recItem.innerHTML = `
            <img src="${anime.thumbnail}" alt="${anime.title}" class="recommendation-img">
            <div class="recommendation-info">
                <h4>${anime.title}</h4>
                <p>${anime.synopsis.substring(0, 80)}...</p>
                <div class="recommendation-meta">
                    <span><i class="fas fa-star"></i> ${anime.rating}</span>
                    <span><i class="fas fa-play-circle"></i> ${anime.episodes} eps</span>
                </div>
            </div>
        `;
        
        recommendationsContainer.appendChild(recItem);
    });
}