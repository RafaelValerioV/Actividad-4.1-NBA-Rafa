// Aqui guardo toda la info de los equipos con sus jugadores
// Es como una base de datos pero en un array de JavaScript

const equipos = [
  {
    id: 1,
    nombre: 'Chicago Bulls',
    // El require carga la imagen local del logo
    logo: require('../assets/images/logos-equipos/Chicago Bulls.png'),
    jugadores: [
      'Michael Jordan',
      'Scottie Pippen',
      'Dennis Rodman',
      'Toni Kukoč',
      'Ron Harper',
      'Luc Longley',
      'Steve Kerr',
    ],
  },
  {
    id: 2,
    nombre: 'Utah Jazz',
    logo: require('../assets/images/logos-equipos/Utah Jazz.png'),
    jugadores: [
      'John Stockton',
      'Karl Malone',
      'Jeff Hornacek',
      'Bryon Russell',
      'Greg Ostertag',
      'Antoine Carr',
    ],
  },
  {
    id: 3,
    nombre: 'Houston Rockets',
    logo: require('../assets/images/logos-equipos/Houston Rockets.png'),
    jugadores: [
      'Hakeem Olajuwon',
      'Clyde Drexler',
      'Robert Horry',
      'Kenny Smith',
      'Sam Cassell',
      'Mario Elie',
    ],
  },
  {
    id: 4,
    nombre: 'Seattle SuperSonics',
    logo: require('../assets/images/logos-equipos/Seattle SuperSonics.png'),
    jugadores: [
      'Gary Payton',
      'Shawn Kemp',
      'Detlef Schrempf',
      'Hersey Hawkins',
      'Sam Perkins',
      'Nate McMillan',
    ],
  },
  {
    id: 5,
    nombre: 'New York Knicks',
    logo: require('../assets/images/logos-equipos/New York Knicks.png'),
    jugadores: [
      'Patrick Ewing',
      'John Starks',
      'Charles Oakley',
      'Anthony Mason',
      'Derek Harper',
      'Greg Anthony',
    ],
  },
];

export default equipos;
