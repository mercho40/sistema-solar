export interface Planet {
  id: string;
  name: string;
  subtitle: string;
  texture: string;
  color: string;
  tags: string[];
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  rotationSpeed: number;
  stats: {
    diameter: string;
    distanceFromSun: string;
    orbitalPeriod: string;
    moons: string;
    temperature: string;
    mass: string;
  };
  funFact: string;
}

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    subtitle: "The Swift Planet",
    texture: "/textures/mercury.jpg",
    color: "#b0b0b0",
    tags: ["Terrestrial", "Inner Planet"],
    orbitRadius: 4,
    orbitSpeed: 0.8,
    size: 0.3,
    rotationSpeed: 0.005,
    stats: {
      diameter: "4,879 km",
      distanceFromSun: "57.9M km",
      orbitalPeriod: "88 days",
      moons: "0",
      temperature: "-180°C to 430°C",
      mass: "3.30 × 10²³ kg",
    },
    funFact:
      "A day on Mercury (sunrise to sunrise) lasts 176 Earth days — longer than its year of 88 days!",
  },
  {
    id: "venus",
    name: "Venus",
    subtitle: "The Morning Star",
    texture: "/textures/venus.jpg",
    color: "#e8c36a",
    tags: ["Terrestrial", "Inner Planet"],
    orbitRadius: 6,
    orbitSpeed: 0.6,
    size: 0.5,
    rotationSpeed: 0.003,
    stats: {
      diameter: "12,104 km",
      distanceFromSun: "108.2M km",
      orbitalPeriod: "225 days",
      moons: "0",
      temperature: "462°C avg",
      mass: "4.87 × 10²⁴ kg",
    },
    funFact:
      "Venus spins backwards compared to most planets — the Sun rises in the west and sets in the east.",
  },
  {
    id: "earth",
    name: "Earth",
    subtitle: "The Blue Planet",
    texture: "/textures/earth.jpg",
    color: "#4a9eff",
    tags: ["Terrestrial", "Habitable"],
    orbitRadius: 8,
    orbitSpeed: 0.5,
    size: 0.5,
    rotationSpeed: 0.01,
    stats: {
      diameter: "12,742 km",
      distanceFromSun: "149.6M km",
      orbitalPeriod: "365.25 days",
      moons: "1",
      temperature: "-88°C to 58°C",
      mass: "5.97 × 10²⁴ kg",
    },
    funFact:
      "Earth is the only planet not named after a Greek or Roman god. Its name comes from Old English 'ertha' meaning ground or soil.",
  },
  {
    id: "mars",
    name: "Mars",
    subtitle: "The Red Planet",
    texture: "/textures/mars.jpg",
    color: "#e05a3a",
    tags: ["Terrestrial", "Inner Planet"],
    orbitRadius: 10,
    orbitSpeed: 0.4,
    size: 0.4,
    rotationSpeed: 0.009,
    stats: {
      diameter: "6,779 km",
      distanceFromSun: "227.9M km",
      orbitalPeriod: "687 days",
      moons: "2",
      temperature: "-140°C to 20°C",
      mass: "6.42 × 10²³ kg",
    },
    funFact:
      "Mars has the tallest volcano in the solar system — Olympus Mons, standing 21.9 km high, nearly 3x the height of Mount Everest.",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    subtitle: "The Gas Giant",
    texture: "/textures/jupiter.jpg",
    color: "#d4a54a",
    tags: ["Gas Giant", "Outer Planet"],
    orbitRadius: 14,
    orbitSpeed: 0.25,
    size: 1.2,
    rotationSpeed: 0.02,
    stats: {
      diameter: "139,820 km",
      distanceFromSun: "778.5M km",
      orbitalPeriod: "11.86 years",
      moons: "95",
      temperature: "-110°C avg",
      mass: "1.90 × 10²⁷ kg",
    },
    funFact:
      "Jupiter's Great Red Spot is a storm that has been raging for over 350 years — it's so large that Earth could fit inside it.",
  },
  {
    id: "saturn",
    name: "Saturn",
    subtitle: "The Ringed Planet",
    texture: "/textures/saturn.jpg",
    color: "#c9a84c",
    tags: ["Gas Giant", "Ringed"],
    orbitRadius: 18,
    orbitSpeed: 0.18,
    size: 1.0,
    rotationSpeed: 0.018,
    stats: {
      diameter: "116,460 km",
      distanceFromSun: "1.43B km",
      orbitalPeriod: "29.46 years",
      moons: "146",
      temperature: "-178°C avg",
      mass: "5.68 × 10²⁶ kg",
    },
    funFact:
      "Saturn is so light it would float in water! Its density is less than water — about 0.687 g/cm³.",
  },
  {
    id: "uranus",
    name: "Uranus",
    subtitle: "The Ice Giant",
    texture: "/textures/uranus.jpg",
    color: "#5bb8c9",
    tags: ["Ice Giant", "Outer Planet"],
    orbitRadius: 22,
    orbitSpeed: 0.12,
    size: 0.7,
    rotationSpeed: 0.015,
    stats: {
      diameter: "50,724 km",
      distanceFromSun: "2.87B km",
      orbitalPeriod: "84 years",
      moons: "28",
      temperature: "-224°C avg",
      mass: "8.68 × 10²⁵ kg",
    },
    funFact:
      "Uranus rotates on its side with an axial tilt of 98° — likely caused by a collision with an Earth-sized object long ago.",
  },
  {
    id: "neptune",
    name: "Neptune",
    subtitle: "The Windy Planet",
    texture: "/textures/neptune.jpg",
    color: "#3b5fd4",
    tags: ["Ice Giant", "Outer Planet"],
    orbitRadius: 26,
    orbitSpeed: 0.08,
    size: 0.65,
    rotationSpeed: 0.014,
    stats: {
      diameter: "49,244 km",
      distanceFromSun: "4.50B km",
      orbitalPeriod: "164.8 years",
      moons: "16",
      temperature: "-214°C avg",
      mass: "1.02 × 10²⁶ kg",
    },
    funFact:
      "Neptune has the strongest winds of any planet — reaching speeds of 2,100 km/h, nearly 1.5x the speed of sound.",
  },
];
