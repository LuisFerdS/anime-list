// Catálogo de animes (versión ampliada)
const animeData = [
    // Shonen populares
    { id: 1, title: 'Attack on Titan', image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg' },
    { id: 2, title: 'Demon Slayer', image: 'https://cdn.myanimelist.net/images/anime/1286/99889.jpg' },
    { id: 3, title: 'One Piece', image: 'https://cdn.myanimelist.net/images/anime/6/73245.jpg' },
    { id: 4, title: 'Naruto', image: 'https://cdn.myanimelist.net/images/anime/13/17405.jpg' },
    { id: 5, title: 'Naruto Shippuden', image: 'https://cdn.myanimelist.net/images/anime/5/17407.jpg' },
    { id: 6, title: 'Bleach', image: 'https://cdn.myanimelist.net/images/anime/3/40451.jpg' },
    { id: 7, title: 'Jujutsu Kaisen', image: 'https://cdn.myanimelist.net/images/anime/1171/109222.jpg' },
    { id: 8, title: 'My Hero Academia', image: 'https://cdn.myanimelist.net/images/anime/10/78745.jpg' },
    { id: 9, title: 'Chainsaw Man', image: 'https://cdn.myanimelist.net/images/anime/1806/126216.jpg' },
    { id: 10, title: 'Spy x Family', image: 'https://cdn.myanimelist.net/images/anime/1441/122153.jpg' },
    { id: 11, title: 'Death Note', image: 'https://cdn.myanimelist.net/images/anime/9/9453.jpg' },
    { id: 12, title: 'Fullmetal Alchemist', image: 'https://cdn.myanimelist.net/images/anime/10/75861.jpg' },
    { id: 13, title: 'Fullmetal Alchemist: Brotherhood', image: 'https://cdn.myanimelist.net/images/anime/1223/96541.jpg' },
    { id: 14, title: 'Dragon Ball Z', image: 'https://cdn.myanimelist.net/images/anime/6/45276.jpg' },
    { id: 15, title: 'Hunter x Hunter', image: 'https://cdn.myanimelist.net/images/anime/11/33657.jpg' },
    
    // Issekai
    { id: 16, title: 'Sword Art Online', image: 'https://cdn.myanimelist.net/images/anime/11/39717.jpg' },
    { id: 17, title: 'Re:Zero', image: 'https://cdn.myanimelist.net/images/anime/1522/128039.jpg' },
    { id: 18, title: 'Mushoku Tensei', image: 'https://cdn.myanimelist.net/images/anime/1530/117776.jpg' },
    { id: 19, title: 'Konosuba', image: 'https://cdn.myanimelist.net/images/anime/3/81757.jpg' },
    { id: 20, title: 'That Time I Got Reincarnated as a Slime', image: 'https://cdn.myanimelist.net/images/anime/1420/124186.jpg' },
    { id: 21, title: 'Overlord', image: 'https://cdn.myanimelist.net/images/anime/7/84400.jpg' },
    { id: 22, title: 'No Game No Life', image: 'https://cdn.myanimelist.net/images/anime/9/76753.jpg' },
    { id: 23, title: 'The Rising of the Shield Hero', image: 'https://cdn.myanimelist.net/images/anime/1782/124834.jpg' },
    { id: 24, title: 'Arifureta', image: 'https://cdn.myanimelist.net/images/anime/1400/126997.jpg' },
    { id: 25, title: 'How Not to Summon a Demon Lord', image: 'https://cdn.myanimelist.net/images/anime/1606/109400.jpg' },
    
    // Romance
    { id: 26, title: 'Your Lie in April', image: 'https://cdn.myanimelist.net/images/anime/3/67177.jpg' },
    { id: 27, title: 'Toradora!', image: 'https://cdn.myanimelist.net/images/anime/13/22128.jpg' },
    { id: 28, title: 'Kaguya-sama: Love is War', image: 'https://cdn.myanimelist.net/images/anime/1295/117646.jpg' },
    { id: 29, title: 'My Dress-Up Darling', image: 'https://cdn.myanimelist.net/images/anime/1110/129017.jpg' },
    { id: 30, title: 'Horimiya', image: 'https://cdn.myanimelist.net/images/anime/1430/120065.jpg' },
    { id: 31, title: 'Rent-A-Girlfriend', image: 'https://cdn.myanimelist.net/images/anime/1241/112297.jpg' },
    { id: 32, title: 'Clannad', image: 'https://cdn.myanimelist.net/images/anime/8/19607.jpg' },
    { id: 33, title: 'Clannad: After Story', image: 'https://cdn.myanimelist.net/images/anime/12/19620.jpg' },
    { id: 34, title: 'Fruits Basket', image: 'https://cdn.myanimelist.net/images/anime/1456/132810.jpg' },
    { id: 35, title: 'Nisekoi', image: 'https://cdn.myanimelist.net/images/anime/8/65391.jpg' },
    
    // Comedia
    { id: 36, title: 'Gintama', image: 'https://cdn.myanimelist.net/images/anime/3/63775.jpg' },
    { id: 37, title: 'Komi Can\'t Communicate', image: 'https://cdn.myanimelist.net/images/anime/1834/115101.jpg' },
    { id: 38, title: 'The Disastrous Life of Saiki K.', image: 'https://cdn.myanimelist.net/images/anime/9/83387.jpg' },
    { id: 39, title: 'Hinamatsuri', image: 'https://cdn.myanimelist.net/images/anime/10/88873.jpg' },
    { id: 40, title: 'Grand Blue', image: 'https://cdn.myanimelist.net/images/anime/11/89690.jpg' },
    { id: 41, title: 'Daily Lives of High School Boys', image: 'https://cdn.myanimelist.net/images/anime/11/35947.jpg' },
    
    // Suspenso/Psicológico
    { id: 42, title: 'Steins;Gate', image: 'https://cdn.myanimelist.net/images/anime/5/73199.jpg' },
    { id: 43, title: 'Monster', image: 'https://cdn.myanimelist.net/images/anime/9/78644.jpg' },
    { id: 44, title: 'Psycho-Pass', image: 'https://cdn.myanimelist.net/images/anime/6/75853.jpg' },
    { id: 45, title: 'Death Parade', image: 'https://cdn.myanimelist.net/images/anime/5/71553.jpg' },
    { id: 46, title: 'Erased', image: 'https://cdn.myanimelist.net/images/anime/10/77952.jpg' },
    { id: 47, title: 'Paranoia Agent', image: 'https://cdn.myanimelist.net/images/anime/13/61449.jpg' },
    
    // Deportes
    { id: 48, title: 'Haikyuu!!', image: 'https://cdn.myanimelist.net/images/anime/7/76014.jpg' },
    { id: 49, title: 'Kuroko\'s Basketball', image: 'https://cdn.myanimelist.net/images/anime/6/67203.jpg' },
    { id: 50, title: 'Free!', image: 'https://cdn.myanimelist.net/images/anime/7/80253.jpg' },
    { id: 51, title: 'Yuri on Ice', image: 'https://cdn.myanimelist.net/images/anime/6/81070.jpg' },
    { id: 52, title: 'Hajime no Ippo', image: 'https://cdn.myanimelist.net/images/anime/4/86334.jpg' },
    { id: 53, title: 'Megalobox', image: 'https://cdn.myanimelist.net/images/anime/9/87978.jpg' },
    
    // Slice of Life
    { id: 54, title: 'Violet Evergarden', image: 'https://cdn.myanimelist.net/images/anime/10/17316.jpg' },
    { id: 55, title: 'A Silent Voice', image: 'https://cdn.myanimelist.net/images/anime/8/78020.jpg' },
    { id: 56, title: 'Your Name', image: 'https://cdn.myanimelist.net/images/anime/5/87048.jpg' },
    { id: 57, title: 'Weathering With You', image: 'https://cdn.myanimelist.net/images/anime/1914/108431.jpg' },
    { id: 58, title: 'Anohana', image: 'https://cdn.myanimelist.net/images/anime/7/81306.jpg' },
    { id: 59, title: 'March Comes in Like a Lion', image: 'https://cdn.myanimelist.net/images/anime/11/73540.jpg' },
    
    // Mecha/Ciencia ficción
    { id: 60, title: 'Neon Genesis Evangelion', image: 'https://cdn.myanimelist.net/images/anime/6/28223.jpg' },
    { id: 61, title: 'Gurren Lagann', image: 'https://cdn.myanimelist.net/images/anime/4/5123.jpg' },
    { id: 62, title: 'Code Geass', image: 'https://cdn.myanimelist.net/images/anime/5/50331.jpg' },
    { id: 63, title: 'Gundam: Iron-Blooded Orphans', image: 'https://cdn.myanimelist.net/images/anime/7/74644.jpg' },
    { id: 64, title: 'Darling in the Franxx', image: 'https://cdn.myanimelist.net/images/anime/9/88144.jpg' },
    { id: 65, title: '86 - Eighty Six', image: 'https://cdn.myanimelist.net/images/anime/1386/125533.jpg' }
];