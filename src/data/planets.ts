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
    name: "Mercurio",
    subtitle: "El Planeta Veloz",
    texture: "/textures/mercury.jpg",
    color: "#b0b0b0",
    tags: ["Terrestre", "Planeta Interior"],
    orbitRadius: 4,
    orbitSpeed: 0.8,
    size: 0.3,
    rotationSpeed: 0.005,
    stats: {
      diameter: "4.879 km",
      distanceFromSun: "57,9M km",
      orbitalPeriod: "88 días",
      moons: "0",
      temperature: "-180°C a 430°C",
      mass: "3,30 × 10²³ kg",
    },
    funFact:
      "Un día en Mercurio (de amanecer a amanecer) dura 176 días terrestres — ¡más largo que su año de 88 días!",
  },
  {
    id: "venus",
    name: "Venus",
    subtitle: "La Estrella de la Mañana",
    texture: "/textures/venus.jpg",
    color: "#e8c36a",
    tags: ["Terrestre", "Planeta Interior"],
    orbitRadius: 6,
    orbitSpeed: 0.6,
    size: 0.5,
    rotationSpeed: 0.003,
    stats: {
      diameter: "12.104 km",
      distanceFromSun: "108,2M km",
      orbitalPeriod: "225 días",
      moons: "0",
      temperature: "462°C prom.",
      mass: "4,87 × 10²⁴ kg",
    },
    funFact:
      "Venus gira al revés comparado con la mayoría de los planetas — el Sol sale por el oeste y se pone por el este.",
  },
  {
    id: "earth",
    name: "Tierra",
    subtitle: "El Planeta Azul",
    texture: "/textures/earth.jpg",
    color: "#4a9eff",
    tags: ["Terrestre", "Habitable"],
    orbitRadius: 8,
    orbitSpeed: 0.5,
    size: 0.5,
    rotationSpeed: 0.01,
    stats: {
      diameter: "12.742 km",
      distanceFromSun: "149,6M km",
      orbitalPeriod: "365,25 días",
      moons: "1",
      temperature: "-88°C a 58°C",
      mass: "5,97 × 10²⁴ kg",
    },
    funFact:
      "La Tierra es el único planeta que no lleva el nombre de un dios griego o romano. Su nombre proviene del germánico antiguo 'ertha', que significa suelo.",
  },
  {
    id: "mars",
    name: "Marte",
    subtitle: "El Planeta Rojo",
    texture: "/textures/mars.jpg",
    color: "#e05a3a",
    tags: ["Terrestre", "Planeta Interior"],
    orbitRadius: 10,
    orbitSpeed: 0.4,
    size: 0.4,
    rotationSpeed: 0.009,
    stats: {
      diameter: "6.779 km",
      distanceFromSun: "227,9M km",
      orbitalPeriod: "687 días",
      moons: "2",
      temperature: "-140°C a 20°C",
      mass: "6,42 × 10²³ kg",
    },
    funFact:
      "Marte tiene el volcán más alto del sistema solar — el Monte Olimpo, con 21,9 km de altura, casi 3 veces la altura del Monte Everest.",
  },
  {
    id: "jupiter",
    name: "Júpiter",
    subtitle: "El Gigante Gaseoso",
    texture: "/textures/jupiter.jpg",
    color: "#d4a54a",
    tags: ["Gigante Gaseoso", "Planeta Exterior"],
    orbitRadius: 14,
    orbitSpeed: 0.25,
    size: 1.2,
    rotationSpeed: 0.02,
    stats: {
      diameter: "139.820 km",
      distanceFromSun: "778,5M km",
      orbitalPeriod: "11,86 años",
      moons: "95",
      temperature: "-110°C prom.",
      mass: "1,90 × 10²⁷ kg",
    },
    funFact:
      "La Gran Mancha Roja de Júpiter es una tormenta que lleva más de 350 años activa — es tan grande que la Tierra cabría dentro de ella.",
  },
  {
    id: "saturn",
    name: "Saturno",
    subtitle: "El Planeta de los Anillos",
    texture: "/textures/saturn.jpg",
    color: "#c9a84c",
    tags: ["Gigante Gaseoso", "Anillado"],
    orbitRadius: 18,
    orbitSpeed: 0.18,
    size: 1.0,
    rotationSpeed: 0.018,
    stats: {
      diameter: "116.460 km",
      distanceFromSun: "1,43B km",
      orbitalPeriod: "29,46 años",
      moons: "146",
      temperature: "-178°C prom.",
      mass: "5,68 × 10²⁶ kg",
    },
    funFact:
      "¡Saturno es tan liviano que flotaría en el agua! Su densidad es menor que la del agua — aproximadamente 0,687 g/cm³.",
  },
  {
    id: "uranus",
    name: "Urano",
    subtitle: "El Gigante de Hielo",
    texture: "/textures/uranus.jpg",
    color: "#5bb8c9",
    tags: ["Gigante de Hielo", "Planeta Exterior"],
    orbitRadius: 22,
    orbitSpeed: 0.12,
    size: 0.7,
    rotationSpeed: 0.015,
    stats: {
      diameter: "50.724 km",
      distanceFromSun: "2,87B km",
      orbitalPeriod: "84 años",
      moons: "28",
      temperature: "-224°C prom.",
      mass: "8,68 × 10²⁵ kg",
    },
    funFact:
      "Urano rota de costado con una inclinación axial de 98° — probablemente causada por una colisión con un objeto del tamaño de la Tierra hace mucho tiempo.",
  },
  {
    id: "neptune",
    name: "Neptuno",
    subtitle: "El Planeta de los Vientos",
    texture: "/textures/neptune.jpg",
    color: "#3b5fd4",
    tags: ["Gigante de Hielo", "Planeta Exterior"],
    orbitRadius: 26,
    orbitSpeed: 0.08,
    size: 0.65,
    rotationSpeed: 0.014,
    stats: {
      diameter: "49.244 km",
      distanceFromSun: "4,50B km",
      orbitalPeriod: "164,8 años",
      moons: "16",
      temperature: "-214°C prom.",
      mass: "1,02 × 10²⁶ kg",
    },
    funFact:
      "Neptuno tiene los vientos más fuertes de cualquier planeta — alcanzando velocidades de 2.100 km/h, casi 1,5 veces la velocidad del sonido.",
  },
];
