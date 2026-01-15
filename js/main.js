document.addEventListener('DOMContentLoaded', function() {
    displayAnimeGrid(animeData.slice(0, 12), 'anime-grid');
    
    displaySeasonAnime('spring');
    
    const applyFilterBtn = document.getElementById('apply-filter');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', filterAnime);
    }
    
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    const seasonTabs = document.querySelectorAll('.season-tab');
    seasonTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            seasonTabs.forEach(t => t.classList.remove('active'));
            
            this.classList.add('active');
            
            const season = this.getAttribute('data-season');
            displaySeasonAnime(season);
        });
    });
    
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentPage = 0;
    const itemsPerPage = 12;
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                currentPage--;
                const start = currentPage * itemsPerPage;
                const end = start + itemsPerPage;
                displayAnimeGrid(animeData.slice(start, end), 'anime-grid');
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if ((currentPage + 1) * itemsPerPage < animeData.length) {
                currentPage++;
                const start = currentPage * itemsPerPage;
                const end = start + itemsPerPage;
                displayAnimeGrid(animeData.slice(start, end), 'anime-grid');
            }
        });
    }
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${entry.target.dataset.delay || 0}ms`;
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.anime-card').forEach((card, index) => {
        card.dataset.delay = (index % 12) * 100;
        observer.observe(card);
    });
    
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
        
        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) {
                navLinks.style.display = 'flex';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }
});

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim();
    
    if (query.length < 2) {
        alert('Masukkan minimal 2 karakter untuk pencarian');
        return;
    }
    
    const searchResults = searchAnime(query);
    const searchSection = document.getElementById('search-results');
    const searchGrid = document.getElementById('search-results-grid');
    const animeSection = document.querySelector('.anime-section');
    const seasonSection = document.querySelector('.season-section');
    
    if (searchSection && searchGrid) {
        if (searchResults.length === 0) {
            searchGrid.innerHTML = `<p class="no-results">Tidak ditemukan anime dengan kata kunci "${query}"</p>`;
        } else {
            searchGrid.innerHTML = '';
            searchResults.forEach(anime => {
                searchGrid.innerHTML += createAnimeCard(anime);
            });
        }
        
        if (animeSection) animeSection.style.display = 'none';
        if (seasonSection) seasonSection.style.display = 'none';
        searchSection.style.display = 'block';
        
        searchSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function clearSearch() {
    const searchInput = document.getElementById('search-input');
    const searchSection = document.getElementById('search-results');
    const animeSection = document.querySelector('.anime-section');
    const seasonSection = document.querySelector('.season-section');
    
    if (searchInput) searchInput.value = '';
    if (searchSection) searchSection.style.display = 'none';
    if (animeSection) animeSection.style.display = 'block';
    if (seasonSection) seasonSection.style.display = 'block';
}