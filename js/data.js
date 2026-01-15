const animeData = [
    {
        id: 1,
        title: "Demon Slayer: Kimetsu no Yaiba",
        thumbnail: "img/thumbanails/demon-slayer.png",
        synopsis: "Tanjiro Kamado bergabung dengan Demon Slayer Corps untuk mengembalikan adik perempuannya yang berubah menjadi iblis kembali menjadi manusia dan membalaskan dendam keluarganya yang dibantai iblis.",
        rating: 8.7,
        releaseDate: "2019",
        episodes: 55,
        genres: ["Action", "Fantasy", "Adventure"],
        season: "Spring 2019",
        videoUrl: "assets/video/demon-slayer-preview.mp4"
    },
    {
        id: 2,
        title: "Attack on Titan",
        thumbnail: "img/thumbanails/Attack on Titan.jpg",
        synopsis: "Di dunia di mana umat manusia hidup di dalam kota yang dikelilingi oleh tembok raksasa untuk melindungi diri dari Titan, Eren Yeager bersumpah untuk membasmi Titan setelah mereka menghancurkan kampung halamannya.",
        rating: 9.0,
        releaseDate: "2013",
        episodes: 87,
        genres: ["Action", "Drama", "Fantasy"],
        season: "Spring 2013",
        videoUrl: "assets/video/aot-preview.mp4"
    },
    {
        id: 3,
        title: "Jujutsu Kaisen",
        thumbnail: "img/thumbanails/Jujutsu Kaisen.jpg",
        synopsis: "Yuji Itadori bergabung dengan organisasi penyihir rahasia untuk membasmi kutukan setelah menelan jari jahat yang dimiliki oleh iblis terkuat, Ryomen Sukuna.",
        rating: 8.6,
        releaseDate: "2020",
        episodes: 47,
        genres: ["Action", "Supernatural", "Fantasy"],
        season: "Fall 2020",
        videoUrl: "assets/video/jjk-preview.mp4"
    },
    {
        id: 4,
        title: "My Hero Academia",
        thumbnail: "img/thumbanails/My Hero Academia.jpg",
        synopsis: "Di dunia di mana 80% populasi memiliki kekuatan super, Izuku Midoriya bercita-cita menjadi pahlawan meskipun awalnya tanpa kekuatan, sampai dia mewarisi kekuatan dari pahlawan terhebat.",
        rating: 8.4,
        releaseDate: "2016",
        episodes: 138,
        genres: ["Action", "Superhero", "Comedy"],
        season: "Spring 2016",
        videoUrl: "assets/video/mha-preview.mp4"
    },
    {
        id: 5,
        title: "One Piece",
        thumbnail: "img/thumbanails/One Piece.jpg",
        synopsis: "Monkey D. Luffy dan krunya bajak laut mencari harta karun legendaris 'One Piece' untuk menjadi Raja Bajak Laut berikutnya.",
        rating: 8.7,
        releaseDate: "1999",
        episodes: 1100,
        genres: ["Action", "Adventure", "Comedy"],
        season: "Fall 1999",
        videoUrl: "assets/video/one-piece-preview.mp4"
    },
    {
        id: 6,
        title: "Naruto: Shippuden",
        thumbnail: "img/thumbanails/naruto.jpg",
        synopsis: "Naruto Uzumaki, ninja muda dari Desa Konoha, bercita-cita menjadi Hokage dan mengalahkan organisasi Akatsuki yang mengancam perdamaian dunia shinobi.",
        rating: 8.7,
        releaseDate: "2007",
        episodes: 500,
        genres: ["Action", "Adventure", "Martial Arts"],
        season: "Winter 2007",
        videoUrl: "assets/video/naruto-preview.mp4"
    },
    {
        id: 7,
        title: "Death Note",
        thumbnail: "img/thumbanails/death-note.jpg",
        synopsis: "Light Yagami menemukan buku catatan supernatural yang memungkinkannya membunuh siapa pun hanya dengan menulis nama mereka, dan dia berusaha menciptakan dunia tanpa kejahatan.",
        rating: 8.6,
        releaseDate: "2006",
        episodes: 37,
        genres: ["Mystery", "Psychological", "Supernatural"],
        season: "Fall 2006",
        videoUrl: "assets/video/death-note-preview.mp4"
    },
    {
        id: 8,
        title: "Tokyo Revengers",
        thumbnail: "img/thumbanails/tokyo-revengers.jpg",
        synopsis: "Takemichi Hanagaki melakukan perjalanan waktu 12 tahun ke masa lalu untuk menyelamatkan mantan pacarnya dari kematian dengan mengubah masa depan geng motor Tokyo Manji.",
        rating: 8.0,
        releaseDate: "2021",
        episodes: 37,
        genres: ["Action", "Drama", "Supernatural"],
        season: "Spring 2021",
        videoUrl: "assets/video/tokyo-revengers-preview.mp4"
    },
    {
        id: 9,
        title: "Spy x Family",
        thumbnail: "img/thumbanails/spy-x-family.jpg",
        synopsis: "Matahari terbaik dunia harus membuat keluarga palsu untuk menyelesaikan misinya, tanpa menyadari bahwa putri angkatnya adalah telepat dan istrinya adalah pembunuh bayaran.",
        rating: 8.7,
        releaseDate: "2022",
        episodes: 25,
        genres: ["Action", "Comedy", "Slice of Life"],
        season: "Spring 2022",
        videoUrl: "assets/video/spy-x-family-preview.mp4"
    },
    {
        id: 10,
        title: "Chainsaw Man",
        thumbnail: "img/thumbanails/chainsaw-man.jpg",
        synopsis: "Denji, seorang pemuda miskin yang membuat kontrak dengan iblis chainsaw bernama Pochita, menjadi Devil Hunter untuk membasmi iblis berbahaya.",
        rating: 8.6,
        releaseDate: "2022",
        episodes: 12,
        genres: ["Action", "Horror", "Supernatural"],
        season: "Fall 2022",
        videoUrl: "assets/video/chainsaw-man-preview.mp4"
    },
    {
        id: 11,
        title: "Hunter x Hunter",
        thumbnail: "img/thumbanails/hunter-x-hunter.jpg",
        synopsis: "Gon Freecss mengikuti ujian Hunter berbahaya untuk menemukan ayahnya yang legendaris dan menemukan dunia yang penuh dengan petualangan dan bahaya.",
        rating: 9.0,
        releaseDate: "2011",
        episodes: 148,
        genres: ["Action", "Adventure", "Fantasy"],
        season: "Fall 2011",
        videoUrl: "assets/video/hunter-preview.mp4"
    },
    {
        id: 12,
        title: "Fullmetal Alchemist: Brotherhood",
        thumbnail: "img/thumbanails/fma-brotherhood.jpg",
        synopsis: "Edward dan Alphonse Elric menggunakan alkimia untuk mencari batu filsuf dengan harapan memulihkan tubuh mereka setelah percobaan alkimia yang gagal.",
        rating: 9.1,
        releaseDate: "2009",
        episodes: 64,
        genres: ["Action", "Adventure", "Drama"],
        season: "Spring 2009",
        videoUrl: "assets/video/fma-preview.mp4"
    },
    {
        id: 13,
        title: "Sword Art Online",
        thumbnail: "img/thumbanails/sao.jpg",
        synopsis: "Pemain terjebak dalam game VRMMO yang mematikan di mana kematian dalam game berarti kematian di dunia nyata, dan satu-satunya cara keluar adalah dengan menyelesaikan semua 100 level.",
        rating: 7.6,
        releaseDate: "2012",
        episodes: 96,
        genres: ["Action", "Adventure", "Romance"],
        season: "Summer 2012",
        videoUrl: "assets/video/sao-preview.mp4"
    },
    {
        id: 14,
        title: "One Punch Man",
        thumbnail: "img/thumbanails/one-punch-man.jpg",
        synopsis: "Saitama, pahlawan yang bisa mengalahkan musuh apa pun dengan satu pukulan, mencari lawan yang sepadan sambil menghadapi kebosanan karena terlalu kuat.",
        rating: 8.7,
        releaseDate: "2015",
        episodes: 24,
        genres: ["Action", "Comedy", "Superhero"],
        season: "Fall 2015",
        videoUrl: "assets/video/opm-preview.mp4"
    },
    {
        id: 15,
        title: "Mob Psycho 100",
        thumbnail: "img/thumbanails/mob-psycho.jpg",
        synopsis: "Shigeo Kageyama, seorang siswa SMP dengan kekuatan psikis yang luar biasa, belajar mengendalikan kekuatannya sambil menjalani kehidupan normal.",
        rating: 8.6,
        releaseDate: "2016",
        episodes: 37,
        genres: ["Action", "Comedy", "Supernatural"],
        season: "Summer 2016",
        videoUrl: "assets/video/mob-psycho-preview.mp4"
    },
    {
        id: 16,
        title: "Vinland Saga",
        thumbnail: "img/thumbanails/vinland-saga.jpg",
        synopsis: "Thorfinn, seorang Viking muda, berusaha membalas dendam kematian ayahnya sambil terlibat dalam perang dan intrik politik di era Viking.",
        rating: 8.8,
        releaseDate: "2019",
        episodes: 48,
        genres: ["Action", "Adventure", "Historical"],
        season: "Summer 2019",
        videoUrl: "assets/video/vinland-preview.mp4"
    },
    {
        id: 17,
        title: "Bleach: Thousand-Year Blood War",
        thumbnail: "img/thumbanails/bleach.jpg",
        synopsis: "Ichigo Kurosaki dan sekutu Soul Reaper-nya menghadapi ancaman terbesar mereka: Quincy King Yhwach dan pasukannya dalam perang seribu tahun.",
        rating: 9.1,
        releaseDate: "2022",
        episodes: 52,
        genres: ["Action", "Adventure", "Supernatural"],
        season: "Fall 2022",
        videoUrl: "assets/video/bleach-preview.mp4"
    },
    {
        id: 18,
        title: "Dr. Stone",
        thumbnail: "img/thumbanails/dr-stone.jpg",
        synopsis: "Setelah seluruh umat manusia berubah menjadi batu, Senku Ishigami bangun 3700 tahun kemudian dan berusaha membangun kembali peradaban dengan ilmu pengetahuan.",
        rating: 8.3,
        releaseDate: "2019",
        episodes: 47,
        genres: ["Adventure", "Comedy", "Sci-Fi"],
        season: "Summer 2019",
        videoUrl: "assets/video/dr-stone-preview.mp4"
    },
    {
        id: 19,
        title: "Haikyu!!",
        thumbnail: "img/thumbanails/haikyu.jpg",
        synopsis: "Shoyo Hinata, seorang pemain voli pendek bercita-cita tinggi, bergabung dengan tim voli SMA Karasuno untuk bersaing di tingkat nasional.",
        rating: 8.7,
        releaseDate: "2014",
        episodes: 85,
        genres: ["Sports", "Comedy", "Drama"],
        season: "Spring 2014",
        videoUrl: "assets/video/haikyu-preview.mp4"
    },
    {
        id: 20,
        title: "Your Lie in April",
        thumbnail: "img/thumbanails/your-lie-in-april.jpg",
        synopsis: "Seorang pianis muda yang kehilangan kemampuan mendengar nadanya setelah kematian ibunya bertemu dengan pemain biola yang mengubah hidupnya.",
        rating: 8.7,
        releaseDate: "2014",
        episodes: 22,
        genres: ["Drama", "Music", "Romance"],
        season: "Fall 2014",
        videoUrl: "assets/video/your-lie-preview.mp4"
    },
    {
        id: 21,
        title: "Re:Zero - Starting Life in Another World",
        thumbnail: "img/thumbanails/rezero.jpg",
        synopsis: "Subaru Natsuki terlempar ke dunia fantasi dan mendapatkan kemampuan 'Return by Death' yang memungkinkannya kembali ke titik tertentu setelah mati.",
        rating: 8.2,
        releaseDate: "2016",
        episodes: 50,
        genres: ["Drama", "Fantasy", "Psychological"],
        season: "Spring 2016",
        videoUrl: "assets/video/rezero-preview.mp4"
    },
    {
        id: 22,
        title: "Cowboy Bebop",
        thumbnail: "img/thumbanails/cowboy-bebop.jpg",
        synopsis: "Kelompok pemburu bayaran di pesawat ruang angkasa Bebop menjelajahi tata surya sambil mengejar penjahat dan menghadapi masa lalu mereka.",
        rating: 8.9,
        releaseDate: "1998",
        episodes: 26,
        genres: ["Action", "Adventure", "Sci-Fi"],
        season: "Spring 1998",
        videoUrl: "assets/video/cowboy-bebop-preview.mp4"
    },
    {
        id: 23,
        title: "Neon Genesis Evangelion",
        thumbnail: "img/thumbanails/evangelion.jpg",
        synopsis: "Anak-anak dipilih untuk mempiloti robot raksasa yang disebut Evangelion untuk melawan makhluk misterius yang dikenal sebagai Malaikat.",
        rating: 8.5,
        releaseDate: "1995",
        episodes: 26,
        genres: ["Action", "Drama", "Mecha"],
        season: "Fall 1995",
        videoUrl: "assets/video/evangelion-preview.mp4"
    },
    {
        id: 24,
        title: "Code Geass: Lelouch of the Rebellion",
        thumbnail: "img/thumbanails/code-geass.jpg",
        synopsis: "Lelouch vi Britannia mendapatkan kekuatan Geass yang memungkinkannya memerintah orang lain untuk melakukan apa pun, dan dia menggunakannya untuk menggulingkan Kekaisaran Britannia.",
        rating: 8.7,
        releaseDate: "2006",
        episodes: 50,
        genres: ["Action", "Drama", "Mecha"],
        season: "Fall 2006",
        videoUrl: "assets/video/code-geass-preview.mp4"
    }
];

const seasonData = {
    "spring": [1, 3, 9, 10, 12, 16, 19, 21],
    "summer": [5, 13, 15, 18, 22],
    "fall": [2, 6, 7, 8, 20, 23, 24],
    "winter": [4, 11, 14, 17]
};

function createAnimeCard(anime) {
    return `
        <div class="anime-card" data-id="${anime.id}" data-genres="${anime.genres.join(',')}" data-season="${anime.season.toLowerCase().split(' ')[0]}">
            <div class="anime-badge-small">${anime.rating}/10</div>
            <div class="anime-img-container">
                <img src="${anime.thumbnail}" alt="${anime.title}" class="anime-img">
            </div>
            <div class="anime-info">
                <h3 class="anime-title">${anime.title}</h3>
                <div class="anime-details">
                    <span class="anime-rating"><i class="fas fa-star"></i> ${anime.rating}</span>
                    <span class="anime-episodes"><i class="fas fa-play-circle"></i> ${anime.episodes} eps</span>
                </div>
                <div class="anime-genres">
                    ${anime.genres.slice(0, 2).map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                </div>
                <p class="anime-synopsis-small">${anime.synopsis}</p>
                <a href="watch.html?id=${anime.id}" class="btn-card-watch"><i class="fas fa-play"></i> Tonton</a>
            </div>
        </div>
    `;
}

function displayAnimeGrid(animeList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    animeList.forEach(anime => {
        container.innerHTML += createAnimeCard(anime);
    });
}

function filterAnime() {
    const genreFilter = document.getElementById('genre-filter').value;
    const seasonFilter = document.getElementById('season-filter').value;
    const sortFilter = document.getElementById('sort-filter').value;
    
    let filteredAnime = [...animeData];

    if (genreFilter !== 'all') {
        filteredAnime = filteredAnime.filter(anime => 
            anime.genres.map(g => g.toLowerCase()).includes(genreFilter.toLowerCase())
        );
    }

    if (seasonFilter !== 'all') {
        if (seasonFilter === 'spring' || seasonFilter === 'summer' || seasonFilter === 'fall' || seasonFilter === 'winter') {
            filteredAnime = filteredAnime.filter(anime => 
                anime.season.toLowerCase().includes(seasonFilter)
            );
        } else {
            filteredAnime = filteredAnime.filter(anime => 
                anime.season.includes(seasonFilter) || anime.releaseDate === seasonFilter
            );
        }
    }
    
    switch(sortFilter) {
        case 'a-z':
            filteredAnime.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'z-a':
            filteredAnime.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'rating':
            filteredAnime.sort((a, b) => b.rating - a.rating);
            break;
        case 'release-date':
            filteredAnime.sort((a, b) => b.releaseDate - a.releaseDate);
            break;
    }
    
    displayAnimeGrid(filteredAnime, 'anime-grid');
}

function searchAnime(query) {
    const searchResults = animeData.filter(anime => 
        anime.title.toLowerCase().includes(query.toLowerCase()) ||
        anime.genres.some(genre => genre.toLowerCase().includes(query.toLowerCase())) ||
        anime.synopsis.toLowerCase().includes(query.toLowerCase())
    );
    
    return searchResults;
}

function displaySeasonAnime(season) {
    const seasonContainer = document.getElementById('season-grid');
    if (!seasonContainer) return;
    
    const seasonAnimeIds = seasonData[season] || [];
    const seasonAnime = animeData.filter(anime => seasonAnimeIds.includes(anime.id));
    
    seasonContainer.innerHTML = '';
    
    seasonAnime.forEach(anime => {
        seasonContainer.innerHTML += createAnimeCard(anime);
    });
}