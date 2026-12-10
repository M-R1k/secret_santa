export type LibraryCategory = 'sf' | 'feminism' | 'essays'

export interface Book {
  id: string
  title: string
  author: string
  category: LibraryCategory
  description: string
  /** Couverture réelle (fichier local dans public/) */
  coverImage: string
  cover: { spine: string; front: string; accent: string }
}

export const libraryCategories: { id: LibraryCategory; label: string }[] = [
  { id: 'sf', label: 'Imaginaire' },
  { id: 'feminism', label: 'Féminismes' },
  { id: 'essays', label: 'Essais' },
]

export const libraryBooks: Book[] = [
  {
    id: 'main-gauche',
    title: 'La Main gauche de la nuit',
    author: 'Ursula K. Le Guin',
    category: 'sf',
    description:
      'Pour aimer la SF qui questionne le genre, les sociétés et ce qu’on appelle « normal », avec une prose lumineuse.',
    coverImage: '/library-covers/main-gauche.jpg',
    cover: { spine: '#3d5a4c', front: '#5a7d6e', accent: '#c8a45d' },
  },
  {
    id: 'depossedes',
    title: 'Les Dépossédés',
    author: 'Ursula K. Le Guin',
    category: 'sf',
    description:
      'Deux mondes, deux utopies imparfaites. Parfait pour réfléchir à la coopération, au code ouvert… et à l’anarchie douce.',
    coverImage: '/library-covers/depossedes.jpg',
    cover: { spine: '#4a3f55', front: '#6b5d7a', accent: '#e8d4a8' },
  },
  {
    id: 'psaume',
    title: 'Un psaume pour les recyclés sauvages',
    author: 'Becky Chambers',
    category: 'sf',
    description:
      'De la SF compatissante, des personnages qui réparent des choses : machines, liens, confiance en soi.',
    coverImage: '/library-covers/psaume.jpg',
    cover: { spine: '#2f4f4f', front: '#3d6b6b', accent: '#f4a261' },
  },
  {
    id: 'servante',
    title: 'La Servante écarlate',
    author: 'Margaret Atwood',
    category: 'feminism',
    description:
      'Dystopie glaciale, hyper actuelle. Pour lire entre les lignes du pouvoir et de ce qu’on laisse faire.',
    coverImage: '/library-covers/servante.jpg',
    cover: { spine: '#5c1a1a', front: '#8b2e2e', accent: '#f1e7d2' },
  },
  {
    id: 'king-kong',
    title: 'King Kong théorie',
    author: 'Virginie Despentes',
    category: 'feminism',
    description:
      'Essai rageur et drôle. Un coup de pied dans la médiocrité patriarcale, sans filet.',
    coverImage: '/library-covers/king-kong.jpg',
    cover: { spine: '#1a1a2e', front: '#2d2d44', accent: '#e63946' },
  },
  {
    id: 'deuxieme-sexe',
    title: 'Le Deuxième Sexe',
    author: 'Simone de Beauvoir',
    category: 'feminism',
    description:
      'Le classique fondateur. Dense, mais chaque chapitre est une clé pour lire le présent autrement.',
    coverImage: '/library-covers/deuxieme-sexe.jpg',
    cover: { spine: '#3e2723', front: '#5d4037', accent: '#bcaaa4' },
  },
  {
    id: 'couilles',
    title: 'Les Couilles sur la table',
    author: 'Victoire Tuaillon',
    category: 'essays',
    description:
      'Podcast devenu livre : masculinités décortiquées avec humour. Idéal en écoutant une ligne de basse simple.',
    coverImage: '/library-covers/couilles.jpg',
    cover: { spine: '#1565c0', front: '#1976d2', accent: '#ffeb3b' },
  },
  {
    id: 'mythe-virilite',
    title: 'Le Mythe de la virilité',
    author: 'Olivia Gazalé',
    category: 'essays',
    description:
      'Enquête claire sur la construction du « viril ». Pour compléter tes lectures SF et féministes avec un regard sociologique.',
    coverImage: '/library-covers/mythe-virilite.jpg',
    cover: { spine: '#37474f', front: '#546e7a', accent: '#c8a45d' },
  },
]