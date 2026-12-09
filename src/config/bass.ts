export type BassDifficulty = 'beginner' | 'inspiration'

export interface BassTrack {
  id: string
  artist: string
  title: string
  difficulty: BassDifficulty
  note: string
  listenUrl: string
}

export const bassQuestSteps = [
  {
    step: 1,
    title: 'Équiper l’instrument',
    text: 'Accorde ta basse (ou l’appli). Vérifie que chaque corde sonne claire, sans buzz.',
  },
  {
    step: 2,
    title: 'Premier riff',
    text: 'Joue uniquement la corde de LA (open) en croches régulières, métronome à 70 BPM.',
  },
  {
    step: 3,
    title: 'Root notes',
    text: 'Sur un morceau débutant, ne joue que la note de fond de chaque accord — c’est déjà une ligne de basse.',
  },
  {
    step: 4,
    title: 'Enregistre-toi',
    text: '30 secondes suffisent. Réécoute. Tu es officiellement bassiste niveau 01.',
  },
]

export const bassTracks: BassTrack[] = [
  {
    id: 'queen',
    artist: 'Queen',
    title: 'Another One Bites the Dust',
    difficulty: 'beginner',
    note: 'Riff répétitif, parfait pour le groove et la main droite.',
    listenUrl: 'https://www.youtube.com/results?search_query=Queen+Another+One+Bites+the+Dust',
  },
  {
    id: 'chic',
    artist: 'Chic',
    title: 'Good Times',
    difficulty: 'beginner',
    note: 'Ligne disco iconique — travaille le placement sur le temps.',
    listenUrl: 'https://www.youtube.com/results?search_query=Chic+Good+Times+bass',
  },
  {
    id: 'white-stripes',
    artist: 'The White Stripes',
    title: 'Seven Nation Army',
    difficulty: 'beginner',
    note: 'Une seule ligne mémorable. Idéal première victoire.',
    listenUrl: 'https://www.youtube.com/results?search_query=Seven+Nation+Army+bass',
  },
  {
    id: 'pink-floyd',
    artist: 'Pink Floyd',
    title: 'Money',
    difficulty: 'inspiration',
    note: 'Signature en 7/4 — à viser plus tard, mais à écouter tout de suite.',
    listenUrl: 'https://www.youtube.com/results?search_query=Pink+Floyd+Money+bass',
  },
  {
    id: 'jamiroquai',
    artist: 'Jamiroquai',
    title: 'Automatik',
    difficulty: 'inspiration',
    note: 'Basse funky et précise — objectif « side quest » niveau intermédiaire.',
    listenUrl: 'https://www.youtube.com/results?search_query=Jamiroquai+Automatik+bass',
  },
  {
    id: 'daft-punk',
    artist: 'Daft Punk',
    title: 'Get Lucky',
    difficulty: 'inspiration',
    note: 'Nile Rodgers au guitar, mais la basse porte le mouvement. Écoute l’espace laissé aux notes.',
    listenUrl: 'https://www.youtube.com/results?search_query=Get+Lucky+bass+cover',
  },
  {
    id: 'khruangbin',
    artist: 'Khruangbin',
    title: 'Maria También',
    difficulty: 'inspiration',
    note: 'Lignes hypnotiques, peu de notes, beaucoup de feeling.',
    listenUrl: 'https://www.youtube.com/results?search_query=Khruangbin+Maria+Tambien+bass',
  },
  {
    id: 'vulfpeck',
    artist: 'Vulfpeck',
    title: 'Beastly',
    difficulty: 'inspiration',
    note: 'Groove moderne — Joe Dart comme manuel vivant.',
    listenUrl: 'https://www.youtube.com/results?search_query=Vulfpeck+Beastly+bass',
  },
]