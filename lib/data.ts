import { Game } from './types';

export const games: Game[] = [
  {
    id: '1',
    title: 'Stellar Odyssey',
    description: 'Embark on an epic journey through space in this immersive open-world RPG. Explore distant planets, encounter alien species, and uncover the mysteries of the universe.',
    price: 59.99,
    discountedPrice: 49.99,
    releaseDate: '2023-11-15',
    developer: 'Cosmic Studios',
    publisher: 'Galaxy Games',
    genres: ['RPG', 'Adventure', 'Open World'],
    tags: ['Space', 'Sci-Fi', 'Exploration'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
    rating: 4.8,
    thumbnailUrl: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/1670977/pexels-photo-1670977.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/1434608/pexels-photo-1434608.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/673648/pexels-photo-673648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: true,
    trending: true
  },
  {
    id: '2',
    title: 'Shadow Realm',
    description: 'Dive into a dark fantasy world filled with ancient magic and terrifying creatures. As the last of the Shadow Walkers, it\'s up to you to restore balance to the realm.',
    price: 49.99,
    releaseDate: '2023-09-22',
    developer: 'Mystic Entertainment',
    publisher: 'Dark Horse Games',
    genres: ['Action', 'Fantasy', 'Souls-like'],
    tags: ['Dark Fantasy', 'Difficult', 'Atmospheric'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
    rating: 4.6,
    thumbnailUrl: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/4666754/pexels-photo-4666754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: true,
    trending: false
  },
  {
    id: '3',
    title: 'Velocity Rush',
    description: 'Experience the thrill of high-speed racing in this adrenaline-pumping arcade racer. Customize your vehicles, challenge rivals, and become the ultimate racing champion.',
    price: 39.99,
    discountedPrice: 29.99,
    releaseDate: '2023-08-05',
    developer: 'Speed Demons',
    publisher: 'Turbo Entertainment',
    genres: ['Racing', 'Arcade', 'Sports'],
    tags: ['Fast-Paced', 'Multiplayer', 'Customization'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch'],
    rating: 4.3,
    thumbnailUrl: 'https://images.pexels.com/photos/12906390/pexels-photo-12906390.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/1637859/pexels-photo-1637859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2127013/pexels-photo-2127013.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2127039/pexels-photo-2127039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: false,
    trending: true
  },
  {
    id: '4',
    title: 'Pixel Kingdom',
    description: 'Build and defend your own kingdom in this charming strategy game. Gather resources, recruit allies, and expand your territory in a vibrant pixel art world.',
    price: 24.99,
    releaseDate: '2023-06-10',
    developer: 'Retro Wizards',
    publisher: 'Indie Gems',
    genres: ['Strategy', 'Simulation', 'Indie'],
    tags: ['Pixel Art', 'Building', 'Management'],
    platforms: ['PC', 'Nintendo Switch', 'Mobile'],
    rating: 4.5,
    thumbnailUrl: 'https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/275033/pexels-photo-275033.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1670045/pexels-photo-1670045.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: false,
    trending: true
  },
  {
    id: '5',
    title: 'Cybernetic Uprising',
    description: 'Navigate a dystopian future where humans and machines are locked in an endless conflict. Make choices that will determine the fate of humanity in this narrative-driven RPG.',
    price: 54.99,
    releaseDate: '2023-10-30',
    developer: 'Future Forge',
    publisher: 'Digital Dreamers',
    genres: ['RPG', 'Action', 'Cyberpunk'],
    tags: ['Story-Rich', 'Choices Matter', 'Dystopian'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
    rating: 4.7,
    thumbnailUrl: 'https://images.pexels.com/photos/2694037/pexels-photo-2694037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/1308713/pexels-photo-1308713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/1634213/pexels-photo-1634213.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2544554/pexels-photo-2544554.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: true,
    trending: true
  },
  {
    id: '6',
    title: 'Mystic Heroes',
    description: 'Assemble a team of legendary heroes, each with unique abilities, and embark on an adventure to save the world from ancient evil forces.',
    price: 44.99,
    discountedPrice: 34.99,
    releaseDate: '2023-07-18',
    developer: 'Legend Studios',
    publisher: 'Epic Games Co.',
    genres: ['Action', 'Adventure', 'Team-Based'],
    tags: ['Heroes', 'Fantasy', 'Cooperative'],
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X', 'PlayStation 4', 'Xbox One'],
    rating: 4.4,
    thumbnailUrl: 'https://images.pexels.com/photos/6330643/pexels-photo-6330643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    bannerUrl: 'https://images.pexels.com/photos/4245826/pexels-photo-4245826.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    screenshots: [
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/7915545/pexels-photo-7915545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    featured: false,
    trending: false
  }
];

export const genres = [
  'Action',
  'Adventure',
  'RPG',
  'Strategy',
  'Simulation',
  'Sports',
  'Racing',
  'Puzzle',
  'Shooter',
  'Indie',
  'Platformer',
  'Open World',
  'Fantasy',
  'Cyberpunk',
  'Horror',
  'Souls-like',
  'Team-Based',
  'Arcade'
];

export const platforms = [
  'PC',
  'PlayStation 5',
  'PlayStation 4',
  'Xbox Series X',
  'Xbox One',
  'Nintendo Switch',
  'Mobile'
];

export const getFeaturedGames = (): Game[] => {
  return games.filter(game => game.featured);
};

export const getTrendingGames = (): Game[] => {
  return games.filter(game => game.trending);
};

export const getGameById = (id: string): Game | undefined => {
  return games.find(game => game.id === id);
};

export const getGamesByGenre = (genre: string): Game[] => {
  return games.filter(game => game.genres.includes(genre));
};

export const getGamesByPlatform = (platform: string): Game[] => {
  return games.filter(game => game.platforms.includes(platform));
};

export const searchGames = (query: string): Game[] => {
  const lowerCaseQuery = query.toLowerCase();
  return games.filter(
    game => 
      game.title.toLowerCase().includes(lowerCaseQuery) ||
      game.description.toLowerCase().includes(lowerCaseQuery) ||
      game.developer.toLowerCase().includes(lowerCaseQuery) ||
      game.publisher.toLowerCase().includes(lowerCaseQuery) ||
      game.genres.some(genre => genre.toLowerCase().includes(lowerCaseQuery)) ||
      game.tags.some(tag => tag.toLowerCase().includes(lowerCaseQuery))
  );
};