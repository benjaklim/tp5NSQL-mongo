const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Superhero = require('./models/Superhero');

dotenv.config();

const personajes = [
  // ==========================================
  //                 DC COMICS (20)
  // ==========================================
  {
    nombre: "Batman",
    nombreReal: "Bruce Wayne",
    anioAparicion: 1939,
    casa: "DC",
    biografia: "Multimillonario que jura venganza contra los criminales de Gotham tras el asesinato de sus padres.",
    equipamiento: ["Batarangs", "Batimóvil", "Cinturón utilitario"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/DC-Comics-batman-1024x819.png"]
  },
  {
    nombre: "Superman",
    nombreReal: "Clark Kent",
    anioAparicion: 1938,
    casa: "DC",
    biografia: "Sobreviviente del planeta Krypton, criado en la Tierra, que usa sus inmensos poderes para el bien.",
    equipamiento: ["Traje kryptoniano"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/DC-Comics-Superman-1024x819.png"]
  },
  {
    nombre: "Wonder Woman",
    nombreReal: "Diana Prince",
    anioAparicion: 1941,
    casa: "DC",
    biografia: "Princesa guerrera de las Amazonas de Themyscira, bendecida por los dioses del Olimpo.",
    equipamiento: ["Lazo de la Verdad", "Brazaletes de Sumisión"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Wonder-Woman-1024x819.png"]
  },
  {
    nombre: "Flash",
    nombreReal: "Barry Allen",
    anioAparicion: 1956,
    casa: "DC",
    biografia: "Científico forense que tras un accidente de laboratorio adquiere la capacidad de correr a velocidades sobrehumanas.",
    equipamiento: ["Anillo de Flash"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-flash-1024x819.png"]
  },
  {
    nombre: "Green Lantern",
    nombreReal: "Hal Jordan",
    anioAparicion: 1959,
    casa: "DC",
    biografia: "Piloto de pruebas elegido por un anillo alienígena para proteger el sector espacial 2814.",
    equipamiento: ["Anillo de Poder Verde", "Batería de Poder"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Green-Lantern-1024x819.png"]
  },
  {
    nombre: "Aquaman",
    nombreReal: "Arthur Curry",
    anioAparicion: 1941,
    casa: "DC",
    biografia: "Híbrido atlante-humano y rey legítimo de la nación submarina de Atlantis.",
    equipamiento: ["Tridente de Neptuno"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-aquaman-1024x819.png"]
  },
  {
    nombre: "Joker",
    nombreReal: "Desconocido",
    anioAparicion: 1940,
    casa: "DC",
    biografia: "Mente criminal psicópata y sádica, autodenominado el Príncipe Payaso del Crimen.",
    equipamiento: ["Gas de la Risa", "Flores de ácido"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-joker-alt-1-1024x819.png"]
  },
  {
    nombre: "Harley Quinn",
    nombreReal: "Harleen Quinzel",
    anioAparicion: 1992,
    casa: "DC",
    biografia: "Antigua psiquiatra del Asilo Arkham que se enamoró del Joker y se unió a su vida criminal.",
    equipamiento: ["Bate de béisbol", "Mazo gigante"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Harley-Queen-1024x819.png"]
  },
  {
    nombre: "Catwoman",
    nombreReal: "Selina Kyle",
    anioAparicion: 1940,
    casa: "DC",
    biografia: "Ladrona de joyas altamente capacitada y frecuente interés romántico/rival de Batman.",
    equipamiento: ["Látigo", "Garras retráctiles"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Catwoman-2-1024x819.png"]
  },
  {
    nombre: "Cyborg",
    nombreReal: "Victor Stone",
    anioAparicion: 1980,
    casa: "DC",
    biografia: "Atleta que fue reconstruido con tecnología cibernética avanzada tras un trágico accidente.",
    equipamiento: ["Cañón sónico", "Interfaz cibernética"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/DC-Comics-Cyborg-1024x819.png"]
  },
  {
    nombre: "Martian Manhunter",
    nombreReal: "J'onn J'onzz",
    anioAparicion: 1955,
    casa: "DC",
    biografia: "El último sobreviviente del planeta Marte, exiliado en la Tierra con habilidades telepáticas y metamórficas.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Martian-Manhunter-2-1024x819.png"]
  },
  {
    nombre: "Shazam!",
    nombreReal: "Billy Batson",
    anioAparicion: 1940,
    casa: "DC",
    biografia: "Un niño que al pronunciar una palabra mágica se transforma en un superhéroe adulto con los poderes de dioses mitológicos.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-shazam-1024x819.png"]
  },
  {
    nombre: "Darkseid",
    nombreReal: "Uxas",
    anioAparicion: 1970,
    casa: "DC",
    biografia: "El tiránico gobernante del planeta Apokolips, cuyo objetivo es conquistar el universo y eliminar el libre albedrío.",
    equipamiento: ["Cajas Madre"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Darkseid-1-1024x819.png"]
  },
  {
    nombre: "Brainiac",
    nombreReal: "Vril Dox",
    anioAparicion: 1958,
    casa: "DC",
    biografia: "Un androide extraterrestre que encoge y embotella ciudades para absorber todo su conocimiento.",
    equipamiento: ["Nave calavera", "Tecnología coluana"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-brainiac-1024x819.png"]
  },
  {
    nombre: "Deathstroke",
    nombreReal: "Slade Wilson",
    anioAparicion: 1980,
    casa: "DC",
    biografia: "Un mercenario y asesino letal, resultado de un experimento militar de súper soldado.",
    equipamiento: ["Espadas de Promethium", "Rifles de francotirador"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Deathstroke-1024x819.png"]
  },
  {
    nombre: "Penguin",
    nombreReal: "Oswald Cobblepot",
    anioAparicion: 1941,
    casa: "DC",
    biografia: "Jefe de la mafia de Gotham que utiliza el Iceberg Lounge como fachada para sus crímenes.",
    equipamiento: ["Paraguas trucados"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-penguin-1024x819.png"]
  },
  {
    nombre: "Mr Freeze",
    nombreReal: "Victor Fries",
    anioAparicion: 1959,
    casa: "DC",
    biografia: "Científico experto en criogenia que busca curar a su esposa enferma usando cualquier medio necesario.",
    equipamiento: ["Traje criogénico", "Arma congelante"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/dc-mr-freeze-1024x819.png"]
  },
  {
    nombre: "Peacemaker",
    nombreReal: "Christopher Smith",
    anioAparicion: 1966,
    casa: "DC",
    biografia: "Un extremista que ama tanto la paz que está dispuesto a matar por ella.",
    equipamiento: ["Casco sónico", "Arsenal de armas de fuego"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2022/02/DC-Peacemaker-1024x819.png"]
  },
  {
    nombre: "Dr Fate",
    nombreReal: "Kent Nelson",
    anioAparicion: 1940,
    casa: "DC",
    biografia: "Un poderoso hechicero que actúa como agente de los Señores del Orden.",
    equipamiento: ["Casco del Destino", "Amuleto de Anubis"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/03/DC-Comics-Dr-Fate-1024x819.png"]
  },
  {
    nombre: "Plastic Man",
    nombreReal: "Patrick O'Brian",
    anioAparicion: 1941,
    casa: "DC",
    biografia: "Un ex criminal que, tras caer en un tanque de ácido, adquiere la capacidad de estirar y moldear su cuerpo.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2021/04/DC-Comics-PlasticMan-1024x819.png"]
  },

  // ==========================================
  //               MARVEL COMICS (20)
  // ==========================================
  {
    nombre: "Spider-Man",
    nombreReal: "Peter Parker",
    anioAparicion: 1962,
    casa: "Marvel",
    biografia: "Joven estudiante que adquiere habilidades arácnidas tras ser picado por una araña radiactiva.",
    equipamiento: ["Lanzatelarañas", "Rastreador arácnido"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Spiderman-1024x819.png"]
  },
  {
    nombre: "Iron Man",
    nombreReal: "Tony Stark",
    anioAparicion: 1963,
    casa: "Marvel",
    biografia: "Multimillonario y genio inventor que crea una armadura de alta tecnología.",
    equipamiento: ["Armadura Mark 85", "I.A. J.A.R.V.I.S."],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Iron-Man-1024x819.png"]
  },
  {
    nombre: "Capitán América",
    nombreReal: "Steve Rogers",
    anioAparicion: 1941,
    casa: "Marvel",
    biografia: "Soldado de la Segunda Guerra Mundial mejorado con el Suero del Súper Soldado, congelado en hielo por décadas.",
    equipamiento: ["Escudo de Vibranium"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/marvel-captain-america-1024x819.png"]
  },
  {
    nombre: "Thor",
    nombreReal: "Thor Odinson",
    anioAparicion: 1962,
    casa: "Marvel",
    biografia: "El Dios del Trueno asgardiano, protector de la Tierra y los Nueve Reinos.",
    equipamiento: ["Mjolnir", "Stormbreaker"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/marvel-thor-1024x819.png"]
  },
  {
    nombre: "Hulk",
    nombreReal: "Bruce Banner",
    anioAparicion: 1962,
    casa: "Marvel",
    biografia: "Científico expuesto a radiación gamma que se transforma en un gigante verde cuando se enfurece.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Hulk-1024x819.png"]
  },
  {
    nombre: "Black Widow",
    nombreReal: "Natasha Romanoff",
    anioAparicion: 1964,
    casa: "Marvel",
    biografia: "Ex espía y asesina rusa entrenada en la Habitación Roja, convertida en una agente de S.H.I.E.L.D.",
    equipamiento: ["Brazaletes Widow's Bite", "Bastones de combate"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Black-Widow-1024x819.png"]
  },
  {
    nombre: "Wolverine",
    nombreReal: "James Howlett (Logan)",
    anioAparicion: 1974,
    casa: "Marvel",
    biografia: "Mutante con factor de curación acelerado, sentidos agudizados y un esqueleto recubierto de Adamantium.",
    equipamiento: ["Garras de Adamantium"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Wolverine-v2-def-1024x819.png"]
  },
  {
    nombre: "Deadpool",
    nombreReal: "Wade Wilson",
    anioAparicion: 1991,
    casa: "Marvel",
    biografia: "Mercenario bocazas con un factor de curación extremo y tendencia a romper la cuarta pared.",
    equipamiento: ["Katanas duales", "Pistolas"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Deadpool-1-1024x819.png"]
  },
  {
    nombre: "Doctor Strange",
    nombreReal: "Stephen Strange",
    anioAparicion: 1963,
    casa: "Marvel",
    biografia: "Ex cirujano arrogante que se convierte en el Hechicero Supremo tras perder el uso de sus manos.",
    equipamiento: ["Ojo de Agamotto", "Capa de Levitación"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-DrStrange-1024x819.png"]
  },
  {
    nombre: "Black Panther",
    nombreReal: "T'Challa",
    anioAparicion: 1966,
    casa: "Marvel",
    biografia: "Rey y protector de la avanzada nación africana de Wakanda.",
    equipamiento: ["Traje de Vibranium", "Garras de energía"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/marvel-black-panther-1024x819.png"]
  },
  {
    nombre: "Capitana Marvel",
    nombreReal: "Carol Danvers",
    anioAparicion: 1968,
    casa: "Marvel",
    biografia: "Ex piloto de la Fuerza Aérea que obtiene poderes cósmicos tras la explosión de un motor de energía.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-MarvelGirl-1024x819.png"]
  },
  {
    nombre: "Ant-Man",
    nombreReal: "Scott Lang",
    anioAparicion: 1979,
    casa: "Marvel",
    biografia: "Ladrón reformado que utiliza un traje especial para encoger o agrandar su tamaño.",
    equipamiento: ["Traje de Ant-Man", "Partículas Pym"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2020/11/marvel-Ant-Man-1024x819.png"]
  },
  {
    nombre: "Daredevil",
    nombreReal: "Matt Murdock",
    anioAparicion: 1964,
    casa: "Marvel",
    biografia: "Abogado ciego cuyos otros sentidos están aumentados a niveles superhumanos. El Diablo de Hell's Kitchen.",
    equipamiento: ["Bastón Billy Club"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Daredevil-1024x819.png"]
  },
  {
    nombre: "Punisher",
    nombreReal: "Frank Castle",
    anioAparicion: 1974,
    casa: "Marvel",
    biografia: "Ex marine que libra una guerra de un solo hombre contra el crimen tras el asesinato de su familia.",
    equipamiento: ["Arsenal militar pesado", "Chaleco de calavera"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/marvel-punisher-1024x819.png"]
  },
  {
    nombre: "Thanos",
    nombreReal: "Thanos",
    anioAparicion: 1973,
    casa: "Marvel",
    biografia: "El Titán Loco, obsesionado con equilibrar el universo eliminando a la mitad de su población.",
    equipamiento: ["Guantelete del Infinito", "Espada de doble hoja"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Thanos-1024x819.png"]
  },
  {
    nombre: "Loki",
    nombreReal: "Loki Laufeyson",
    anioAparicion: 1962,
    casa: "Marvel",
    biografia: "El Dios de las Mentiras y el Engaño, hermano adoptivo de Thor.",
    equipamiento: ["Cetro", "Dagas arrojadizas"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2020/12/marvel-Loki-1024x819.png"]
  },
  {
    nombre: "Magneto",
    nombreReal: "Max Eisenhardt",
    anioAparicion: 1963,
    casa: "Marvel",
    biografia: "Poderoso mutante capaz de controlar los campos magnéticos, defensor extremista de los derechos mutantes.",
    equipamiento: ["Casco antimind-control"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/marvel-Magneto-1024x819.png"]
  },
  {
    nombre: "Venom",
    nombreReal: "Eddie Brock",
    anioAparicion: 1988,
    casa: "Marvel",
    biografia: "Un simbionte alienígena unido a un periodista, formando un peligroso y letal antihéroe.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Venom-alt-1024x819.png"]
  },
  {
    nombre: "Cyclops",
    nombreReal: "Scott Summers",
    anioAparicion: 1963,
    casa: "Marvel",
    biografia: "Líder de campo de los X-Men, capaz de emitir potentes rayos de fuerza óptica desde sus ojos.",
    equipamiento: ["Visor de cuarzo rubí"],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2019/07/Marvel-Cyclops-origin4-1024x819.png"]
  },
  {
    nombre: "Scarlet Witch",
    nombreReal: "Wanda Maximoff",
    anioAparicion: 1964,
    casa: "Marvel",
    biografia: "Mutante con el poder de alterar la probabilidad y manipular la magia del caos.",
    equipamiento: [],
    imagenes: ["https://yoolk.ninja/wp-content/uploads/2020/11/Marvel-Scarlet-Witch-1-1024x819.png"]
  }
];

const sembrarDatos = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a la BD...');

    await Superhero.deleteMany({});
    console.log('Colección vaciada.');

    await Superhero.insertMany(personajes);
    console.log('¡Datos sembrados con éxito! 40 personajes cargados.');

    mongoose.disconnect();
  } catch (error) {
    console.error('Error sembrando los datos:', error);
    mongoose.disconnect();
  }
};

sembrarDatos();