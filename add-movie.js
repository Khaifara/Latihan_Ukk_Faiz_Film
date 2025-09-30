// add-movie.js
// Cek apakah user sudah login
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'login.html';
}

// Fungsi logout
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Ambil data film dari localStorage
function getMovies() {
    const movies = localStorage.getItem('movies');
    return movies ? JSON.parse(movies) : [];
}

// Simpan film ke localStorage
function saveMovies(movies) {
    localStorage.setItem('movies', JSON.stringify(movies));
}

// Handle form submit
document.getElementById('addMovieForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const movie = {
        id: Date.now(),
        title: document.getElementById('movieTitle').value,
        genre: document.getElementById('movieGenre').value,
        year: document.getElementById('movieYear').value,
        duration: document.getElementById('movieDuration').value,
        rating: document.getElementById('movieRating').value,
        actors: document.getElementById('movieActors').value,
        synopsis: document.getElementById('movieSynopsis').value
    };
    
    const movies = getMovies();
    movies.push(movie);
    saveMovies(movies);
    
    alert('Film berhasil ditambahkan!');
    window.location.href = 'movies.html';
});