// Florianopolis surf spots with coordinates
export const FLORIPA_BEACHES = [
  {
    id: 'joaquina',
    name: 'Praia da Joaquina',
    latitude: -27.6282,
    longitude: -48.4473,
    description: 'One of the most famous surf spots in Brazil',
    difficulty: ['intermediate', 'advanced'],
    breakType: 'Beach break',
  },
  {
    id: 'mole',
    name: 'Praia Mole',
    latitude: -27.6038,
    longitude: -48.4341,
    description: 'Popular beach with consistent waves',
    difficulty: ['beginner', 'intermediate'],
    breakType: 'Beach break',
  },
  {
    id: 'santinho',
    name: 'Praia do Santinho',
    latitude: -27.4353,
    longitude: -48.3968,
    description: 'Long beach with various peaks',
    difficulty: ['beginner', 'intermediate', 'advanced'],
    breakType: 'Beach break',
  },
  {
    id: 'campeche',
    name: 'Praia do Campeche',
    latitude: -27.6733,
    longitude: -48.4714,
    description: 'Consistent waves and beautiful scenery',
    difficulty: ['intermediate', 'advanced'],
    breakType: 'Beach break',
  },
  {
    id: 'matadeiro',
    name: 'Praia do Matadeiro',
    latitude: -27.6553,
    longitude: -48.4598,
    description: 'Hidden gem with quality waves',
    difficulty: ['intermediate', 'advanced'],
    breakType: 'Beach break',
  },
  {
    id: 'moçambique',
    name: 'Praia da Moçambique',
    latitude: -27.5162,
    longitude: -48.4168,
    description: 'Longest beach in Florianopolis',
    difficulty: ['intermediate', 'advanced'],
    breakType: 'Beach break',
  },
];

// User experience levels
export const EXPERIENCE_LEVELS = {
  beginner: {
    label: 'Beginner',
    waveHeightRange: [0.3, 1.2], // meters
    windSpeedMax: 15, // km/h
  },
  intermediate: {
    label: 'Intermediate',
    waveHeightRange: [0.8, 2.0],
    windSpeedMax: 25,
  },
  advanced: {
    label: 'Advanced',
    waveHeightRange: [1.5, 4.0],
    windSpeedMax: 35,
  },
};
