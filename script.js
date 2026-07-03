// Datos de usuarios
let users = {
    usuario1: [],
    usuario2: [],
    usuario3: []
};

let currentUser = 'usuario1';
let animeCatalog = [];

// Cargar datos guardados
function loadData() {
    const savedData = localStorage.getItem('animeListData');
    if (savedData) {
        try {
            const parsed = JSON.parse(savedData);
            users = parsed.users;
            currentUser = parsed.currentUser || 'usuario1';
            document.getElementById('userSelect').value = currentUser;
        } catch (e) {
            console.error('Error cargando datos');
        }
    }
}

// Guardar datos
function saveData() {
    localStorage.setItem('animeListData', JSON.stringify({
        users: users,
        currentUser: currentUser
    }));
}

// Cargar catálogo de animes
async function loadCatalog() {
    try {
        // Usar datos locales para evitar problemas de CORS
        if (typeof animeData !== 'undefined') {
            animeCatalog = animeData;
        } else {
            // Fallback con datos de ejemplo
            animeCatalog = getFallbackCatalog();
        }
        populateAnimeSelect();
    } catch (error) {
        console.error('Error cargando catálogo:', error);
        animeCatalog = getFallbackCatalog();
        populateAnimeSelect();
    }
}

// Catálogo de respaldo
function getFallbackCatalog() {
    return [
        { id: 1, title: 'Attack on Titan', image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg' },
        { id: 2, title: 'Demon Slayer', image: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg' },
        { id: 3, title: 'One Piece', image: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
        { id: 4, title: 'Naruto', image: 'https://cdn.myanimelist.net/images/anime/13/17405.jpg' },
        { id: 5, title: 'Jujutsu Kaisen', image: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg' },
        { id: 6, title: 'My Hero Academia', image: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg' },
        { id: 7, title: 'Chainsaw Man', image: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg' },
        { id: 8, title: 'Spy x Family', image: 'https://cdn.myanimelist.net/images/anime/1441/122153.jpg' },
        { id: 9, title: 'Death Note', image: 'https://cdn.myanimelist.net/images/anime/9/9453.jpg' },
        { id: 10, title: 'Fullmetal Alchemist', image: 'https://cdn.myanimelist.net/images/anime/10/75861.jpg' }
    ];
}

// Poblar selector de animes
function populateAnimeSelect() {
    const select = document.getElementById('animeSelect');
    select.innerHTML = '';
    animeCatalog.forEach(anime => {
        const option = document.createElement('option');
        option.value = anime.id;
        option.textContent = anime.title;
        select.appendChild(option);
    });
}

// Mostrar lista de animes
function renderList() {
    const list = document.getElementById('animeList');
    const userAnimes = users[currentUser] || [];
    
    if (userAnimes.length === 0) {
        list.innerHTML = '<div class="no-results">No has agregado ningún anime aún. ¡Busca y agrega!</div>';
        return;
    }

    list.innerHTML = '';
    userAnimes.forEach(anime => {
        const card = document.createElement('div');
        card.className = 'anime-card';
        card.innerHTML = `
            <img src="${anime.image}" alt="${anime.title}" onerror="this.src='https://via.placeholder.com/200x280/16213e/e94560?text=${encodeURIComponent(anime.title)}'">
            <div class="info">
                <h3>${anime.title}</h3>
                <p>Agregado recientemente</p>
            </div>
            <button class="remove-btn" onclick="removeAnime(${anime.id})">×</button>
        `;
        list.appendChild(card);
    });
}

// Buscar anime
function searchAnime() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.anime-card');
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(searchTerm) ? 'block' : 'none';
    });
}

// Mostrar formulario de agregar
function showAddForm() {
    document.getElementById('addForm').style.display = 'flex';
}

// Ocultar formulario
function hideAddForm() {
    document.getElementById('addForm').style.display = 'none';
}

// Agregar anime
function addAnime() {
    const select = document.getElementById('animeSelect');
    const animeId = parseInt(select.value);
    const anime = animeCatalog.find(a => a.id === animeId);
    
    if (!anime) return;
    
    // Verificar si ya está agregado
    if (users[currentUser].some(a => a.id === animeId)) {
        alert('Este anime ya está en tu lista');
        return;
    }
    
    users[currentUser].push({...anime});
    saveData();
    renderList();
    hideAddForm();
    document.getElementById('searchInput').value = '';
}

// Eliminar anime
function removeAnime(id) {
    if (!confirm('¿Seguro que quieres eliminar este anime?')) return;
    
    users[currentUser] = users[currentUser].filter(a => a.id !== id);
    saveData();
    renderList();
}

// Cambiar usuario
function changeUser() {
    const select = document.getElementById('userSelect');
    currentUser = select.value;
    
    // Inicializar usuario si no existe
    if (!users[currentUser]) {
        users[currentUser] = [];
    }
    
    saveData();
    renderList();
}

// Agregar nuevo usuario
function addUser() {
    const username = prompt('Nombre del nuevo usuario:');
    if (!username) return;
    
    const cleanName = username.trim().replace(/\s+/g, '_');
    if (users[cleanName]) {
        alert('Este usuario ya existe');
        return;
    }
    
    users[cleanName] = [];
    const select = document.getElementById('userSelect');
    const option = document.createElement('option');
    option.value = cleanName;
    option.textContent = username.trim();
    select.appendChild(option);
    select.value = cleanName;
    currentUser = cleanName;
    saveData();
    renderList();
}

// Eliminar usuario
function deleteUser() {
    if (Object.keys(users).length <= 1) {
        alert('Debe haber al menos un usuario');
        return;
    }
    
    if (!confirm(`¿Eliminar usuario "${currentUser}" y todos sus animes?`)) return;
    
    delete users[currentUser];
    const select = document.getElementById('userSelect');
    select.remove(select.selectedIndex);
    currentUser = select.value;
    saveData();
    renderList();
}

// Inicializar
window.onload = function() {
    loadData();
    loadCatalog();
    renderList();
};