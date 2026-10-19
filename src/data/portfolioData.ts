export const ARTIST_INFO = {
  name: 'Sanchari Mondal',
  instagramHandle: 'petrichor_4226',
  education: 'Rabindra Bharati University',
  location: 'Howrah, West Bengal, India',
  musicalAssociation: 'Associated with Melody · Indian Classical Music Exploration',
  heroEyebrow: 'THE ART OF INDIAN CLASSICAL MUSIC',
  heroHeadlineLine1: 'Where Music',
  heroHeadlineLine2: 'Becomes Emotion.',
  heroSupportingText:
    'Discover the beauty of Indian musical traditions through melody, emotion, and artistic expression.',
  brandSupportingStatement:
    'An evolving musical journey inspired by the timeless beauty of music.',
  aboutHeading: 'Meet Sanchari',
  aboutIntroCopy:
    'Music is a continuing journey of learning, expression, and connection. Through an exploration of Indian musical traditions, Sanchari celebrates the emotional depth and timeless beauty of music.',
  aboutSecondaryCopy:
    'Currently pursuing her academic studies at Rabindra Bharati University and based in Howrah, West Bengal, Sanchari approaches Indian classical music with quiet dedication. Her creative focus centres on melodic phrasing, emotional resonance, and the enduring heritage of raga-based musical expression.',
};

export const CONFIRMED_LINKS = {
  instagram: 'https://www.instagram.com/petrichor_4226/',
  facebook: 'https://www.facebook.com/profile.php?id=61560857432921',
  email: 'sancharim441@gmail.com',
  mailto: 'mailto:sancharim441@gmail.com',
} as const;

export const MEDIA_ASSETS = {
  heroVideo: '/assets/aistudio/gemini_generated_video_b91af6f5_gwr_video_mvp_689621ac.mp4',
  heroPoster: '/assets/aistudio/sanchari-portrait.jpg',
  editorialPortrait: '/assets/aistudio/Melodies_of_Raga_Yaman_5bda863a.png',
} as const;

export interface RagaItem {
  id: string;
  name: string;
  subtitle: string;
  prahar: string;
  rasa: string;
  thaat: string;
  shortDescription: string;
  detailedContext: string;
  listeningAtmosphere: string;
  arohana: string;
  avarohana: string;
  signaturePhrase: string;
  videoTimestamp?: number;
}

export const RAGA_COLLECTION: RagaItem[] = [
  {
    id: 'raga-yaman',
    name: 'Raga Yaman',
    subtitle: 'The Luminous Architecture of Dusk',
    prahar: 'Evening · First Prahar of Night',
    rasa: 'Serene Devotion & Expansive Grace',
    thaat: 'Kalyan Thaat',
    shortDescription:
      'Celebrated as one of the foundational evening ragas, Yaman opens the twilight sky with warmth, poise, and luminous melodic breadth.',
    detailedContext:
      'Traditionally performed as oil lamps are lit at nightfall, Raga Yaman is characterized by its use of Teevra Madhyam (the sharpened fourth) alongside all other natural notes. Beginners and master vocalists alike return to Yaman for its boundless capacity to express both tender longing and radiant peace.',
    listeningAtmosphere:
      'Best experienced at early evening when daylight softens into stillness, guided by slow unmetered alap phrases over the steady drone of the tanpura.',
    arohana: 'Ni Re Ga Ma♯ Dha Ni Sa’',
    avarohana: 'Sa’ Ni Dha Pa Ma♯ Ga Re Sa',
    signaturePhrase: 'Ni Re Ga · Ma♯ Dha Ni · Pa Re Sa',
  },
  {
    id: 'raga-bhairavi',
    name: 'Raga Bhairavi',
    subtitle: 'Timeless Compassion & Morning Farewell',
    prahar: 'Dawn & Concluding Recital Tradition',
    rasa: 'Deep Devotion, Pathos & Tenderness',
    thaat: 'Bhairavi Thaat',
    shortDescription:
      'Rich in emotional nuance, Bhairavi weaves gentle flat notes into melodies of devotion, quiet introspection, and poetic conclusion.',
    detailedContext:
      'While rooted in the early hours of dawn, Raga Bhairavi holds a cherished place as the concluding raga of classical gatherings—leaving listeners with an enduring sense of peace. In performance practice, it embraces subtle microtonal shades across all twelve semitones while preserving an unmistakable devotional heart.',
    listeningAtmosphere:
      'Ideal for reflective morning hours or the quiet culmination of a musical evening, suited to both classical bandish and expressive semi-classical forms.',
    arohana: 'Sa re ga Ma Pa dha ni Sa’',
    avarohana: 'Sa’ ni dha Pa Ma ga re Sa',
    signaturePhrase: 'Ma ga Sare Sa · dha ni Sa',
  },
  {
    id: 'raga-darbari-kanada',
    name: 'Raga Darbari Kanada',
    subtitle: 'Midnight Gravity & Regal Introspection',
    prahar: 'Deep Night · Third Prahar',
    rasa: 'Solemn Majesty & Meditative Depth',
    thaat: 'Asavari Thaat',
    shortDescription:
      'A raga of extraordinary weight and emotional gravity, unfolding in the stillness of midnight through slow, measured microtonal oscillations.',
    detailedContext:
      'Attributed to the court tradition of Mian Tansen, Darbari Kanada demands unhurried composure. Its soul resides in the deliberate, resonant oscillation (andolan) on Komal Gandhar and Komal Dhaivat, creating a deeply grounding acoustic presence in the lower and middle octaves.',
    listeningAtmosphere:
      'Suited for late-night solitude when external noise fades, allowing every subtle glide (meend) and tanpura harmonic to resonate.',
    arohana: 'Sa Re ga~ Ma Pa dha~ ni Sa’',
    avarohana: 'Sa’ dha~ ni Pa Ma Pa ga~ Ma Re Sa',
    signaturePhrase: 'Re ga~ Ma Re Sa · dha~ ni Pa',
    videoTimestamp: 2.8,
  },
  {
    id: 'raga-bageshree',
    name: 'Raga Bageshree',
    subtitle: 'Lyrical Yearning in the Late Night',
    prahar: 'Late Night · Second Prahar',
    rasa: 'Poetic Longing & Intimate Warmth',
    thaat: 'Kafi Thaat',
    shortDescription:
      'Tender and deeply melodic, Bageshree captures the quiet emotion of waiting and remembrance through graceful leaps and poised resting notes.',
    detailedContext:
      'Raga Bageshree centers its emotional weight on Madhyam (the fourth) and Shadja (the tonic), omitting Pancham in its primary ascent. Its phrases curve with lyrical intimacy, making it one of the most beloved late-night ragas in North Indian vocal and instrumental repertoire.',
    listeningAtmosphere:
      'A companion for calm night reflection, where vocal nuances and bamboo flute counterpoints converse gently across space.',
    arohana: 'Sa ga Ma Dha ni Sa’',
    avarohana: 'Sa’ ni Dha Ma Pa Dha Ma ga Re Sa',
    signaturePhrase: 'Ma Dha ni Dha · Ma ga Re Sa',
    videoTimestamp: 5.8,
  },
];

export interface DiscoveryTheme {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  moodTag: string;
  description: string;
  musicalElements: {
    term: string;
    meaning: string;
    detail: string;
  }[];
  relatedRagaId: string;
}

export const DISCOVERY_THEMES: DiscoveryTheme[] = [
  {
    id: 'tanpura-drone',
    label: 'The Acoustic Horizon',
    title: 'Tanpura & The Living Drone',
    subtitle: 'Where Every Note Finds Its Meaning',
    moodTag: 'Harmonic Foundation · Shadja & Pancham',
    description:
      'In Indian classical music, melody never exists in isolation. The four-stringed tanpura creates an unbroken acoustic canvas of natural overtones—allowing the listener to feel the emotional tension and resolution of every single note against the tonic (Sa).',
    musicalElements: [
      {
        term: 'Shadja (Sa)',
        meaning: 'The Home Note',
        detail:
          'The immutable reference point from which all melodic departures begin and to which every phrase eventually returns.',
      },
      {
        term: 'Jawari Resonance',
        meaning: 'Curved Bridge Overtones',
        detail:
          'The delicately contoured bridge causes strings to graze rather than pinch, blossoming into a shimmering halo of upper harmonics.',
      },
      {
        term: 'Acoustic Stillness',
        meaning: 'Listening as Presence',
        detail:
          'Before a vocal phrase is shaped, the drone invites both artist and listener into shared contemplative focus.',
      },
    ],
    relatedRagaId: 'raga-yaman',
  },
  {
    id: 'vocal-tradition',
    label: 'Vocal Expression',
    title: 'Swara, Meend & Emotional Nuance',
    subtitle: 'The Space Between the Notes',
    moodTag: 'Classical Vocal Aesthetics · Bhava & Sur',
    description:
      'A raga is far more than a musical scale. In classical vocal traditions, emotion lives in the delicate pathways connecting one note to another—shaped through breath, microtonal inflection, and unhurried melodic architecture.',
    musicalElements: [
      {
        term: 'Alap',
        meaning: 'Unmetered Unfolding',
        detail:
          'A quiet, pulse-free exploration at the opening of a raga that reveals its character note by note without rhythmic accompaniment.',
      },
      {
        term: 'Meend & Andolan',
        meaning: 'Glides & Oscillations',
        detail:
          'Seamless vocal arcs between pitches and gentle, measured oscillations that lend ragas like Darbari Kanada their unmistakable depth.',
      },
      {
        term: 'Bandish',
        meaning: 'Poetic Composition',
        detail:
          'A lyrical framework bound to a rhythmic cycle (tala), uniting poetry, melody, and rhythmic poise.',
      },
    ],
    relatedRagaId: 'raga-darbari-kanada',
  },
  {
    id: 'prahar-moods',
    label: 'Time & Season',
    title: 'Prahar & The Cycle of Emotion',
    subtitle: 'Music Aligned with Nature’s Rhythm',
    moodTag: 'Temporal Aesthetics · Dusk to Dawn',
    description:
      'Classical ragas are intimately linked with the hours of the day (Prahar) and the changing seasons. As light shifts from evening amber to midnight stillness and early dawn, melodic intervals mirror the evolving mood of the human heart.',
    musicalElements: [
      {
        term: 'Sandhiprakash',
        meaning: 'Twilight Junctions',
        detail:
          'Ragas performed at the meeting of day and night, capturing the quiet transition of light and inward reflection.',
      },
      {
        term: 'Ratri Prahar',
        meaning: 'Nocturnal Depth',
        detail:
          'Late-night melodies such as Bageshree and Darbari Kanada that thrive in candlelit intimacy and contemplative silence.',
      },
      {
        term: 'Rasa',
        meaning: 'Emotional Essence',
        detail:
          'The distilled aesthetic feeling—peace (Shanta), devotion (Bhakti), or longing (Karuna)—awakened within the listener.',
      },
    ],
    relatedRagaId: 'raga-bageshree',
  },
];

export const STORYTELLING_PILLARS = [
  {
    index: '01',
    title: 'Sur — The Purity of Pitch',
    description:
      'Each note in Indian classical music is an living entity. Sustained with clarity against the tanpura’s resonance, a single tone carries the power to quiet the room and awaken stillness.',
  },
  {
    index: '02',
    title: 'Bhava — Emotion Made Audible',
    description:
      'Technical structure serves a deeper purpose: conveying sincere human feeling. Through gentle inflection and phrasing, melody becomes an intimate language of the heart.',
  },
  {
    index: '03',
    title: 'Parampara — A Living Heritage',
    description:
      'Rooted in centuries of listening and devotion, classical music remains ever fresh—an evolving dialogue between timeless tradition and personal artistic discovery.',
  },
];
