// movies.js
// Cek apakah user sudah login
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'login.html';
}

// Fungsi untuk format nama (capitalize each word)
function formatName(name) {
    return name
        .split(/[\s._-]+/) // Split by space, dot, underscore, or dash
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Tampilkan nama user dengan format yang baik
document.getElementById('userName').textContent = formatName(currentUser.name);

// Fungsi logout
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// Ambil data film dari localStorage
function getMovies() {
    const movies = localStorage.getItem('movies');
    return movies ? JSON.parse(movies) : [];
}

// Render daftar film
function renderMovies() {
    const movies = getMovies();
    const movieGrid = document.getElementById('movieGrid');
    
    if (movies.length === 0) {
        movieGrid.innerHTML = `
            <div class="empty-state">
                <h3>Belum ada film</h3>
                <p>Klik tombol + untuk menambahkan film pertama Anda!</p>
            </div>
        `;
        return;
    }
    
    movieGrid.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <div class="movie-poster">🎥</div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-meta">
                    <span>📅 ${movie.year}</span>
                    <span>⏱ ${movie.duration} menit</span>
                </div>
                <div class="movie-meta">🎭 ${movie.genre}</div>
                <div class="movie-meta">🎬 ${movie.actors}</div>
                <div class="movie-rating">⭐ ${movie.rating}/10</div>
            </div>
        </div>
    `).join('');
}

// Render film saat halaman dimuat
renderMovies();