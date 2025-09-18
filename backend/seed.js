import db from './db.js';

// 1) Esquema
db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY,
    name TEXT, title TEXT, bio TEXT,
    email TEXT, phone TEXT, skills TEXT
  );
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    year INTEGER, album TEXT, genre TEXT,
    imageUrl TEXT, videoUrl TEXT, description TEXT
  );
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT, email TEXT, message TEXT, createdAt TEXT
  );
`);

// 2) Limpieza
db.exec(`DELETE FROM profile; DELETE FROM items; DELETE FROM messages;`);

// 3) Perfil (edita email/teléfono si quieres)
const insertProfile = db.prepare(`
  INSERT INTO profile (id, name, title, bio, email, phone, skills)
  VALUES (1, @name, @title, @bio, @email, @phone, @skills)
`);
insertProfile.run({
  name: "Cristian",
  title: "Desarrollador Web Junior | IA",
  bio:
`Tengo 19 años y soy de La Peña (Cundinamarca).
Formación:
• Técnico en Agroindustria Alimentaria – SENA.
• Bootcamp de Inteligencia Artificial – Universidad Antonio Nariño.
Intereses: full-stack, APIs REST, mapas e IA aplicada.`,
  email: "cristiancotrivasquez7@gmail.com",
  phone: "+57 3107510486",
  skills: [
    "JavaScript","HTML","C++",
    "GitHub","Postman",
    "Python (básico)","Java","Responsive"
  ].join(",")
});

// 4) Música (20 temas)
const insertItem = db.prepare(`
  INSERT INTO items (title, artist, year, album, genre, imageUrl, videoUrl, description)
  VALUES (@title, @artist, @year, @album, @genre, @imageUrl, @videoUrl, @description)
`);

[
  { title:"SORRY 4 THAT MUCH", artist:"Feid (Ferxxo)", year:2024, album:"Feliz Cumpleaños Ferxxo Te Pirateamos el Álbum", genre:"Reggaetón",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2739b2b9c9f9c9c9c9c9c9c9c9c",
    videoUrl:"https://youtu.be/Q2ftMmazZCU?si=WIVI1USUn3rZuiSC", description:"Flow pegajoso y firma Ferxxo." },
  { title:"Animals", artist:"Martin Garrix", year:2013, album:"No tiene", genre:"Electronica",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273aaaaaaaaaaaaaaaaaaaaaaaa",
    videoUrl:"https://youtu.be/gCYcHz2k5x0?si=NBJ0y5QTzBNwpE86", description:"Clasicos de la electronica viejos." },
  { title:"I Gotta Feeling", artist:"Black Eyed Peas", year:2018, album:"No tiene", genre:"Electronica",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273bbbbbbbbbbbbbbbbbbbbbbbb",
    videoUrl:"https://youtu.be/Wnn6M1nNiKQ?si=pEPVsaQ_WLLJnsVW", description:"Uno de los mayores hits del álbum." },
  { title:"DAKITI", artist:"Bad Bunny, Jhay Cortez", year:2020, album:"El Último Tour del Mundo", genre:"Reggaetón",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273cccccccccccccccccccccccc",
    videoUrl:"https://www.youtube.com/embed/TmKh7lAwnBI", description:"Beat oscuro y atmosférico." },
  { title:"Ferxxo 151", artist:"Ferxxo", year:2024, album:"Mor, No Le Temas a La Oscuridad", genre:"Reggaetón",
    imageUrl:"https://youtu.be/VMp55KH_3wo?si=sGt6pRBqjSCHlb9X",
    videoUrl:"https://youtu.be/ww7UQTDsPEc?si=Pyu1Q7UYonuAUHBI", description:"Cancion de playa para estar con los amigos relajados en un yate ." },
  { title:"Me Prefieres a Mí", artist:"Arcángel", year:2012, album:"Sentimiento, Elegancia & Maldad", genre:"Reggaetón",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273eeeeeeeeeeeeeeeeeeeeeeee",
    videoUrl:"https://www.youtube.com/embed/E5yFcdPAGv0", description:"Clásico del reggaetón romántico." },
  { title:"Bohemian Rhapsody", artist:"Queen", year:1975, album:"A Night at the Opera", genre:"Rock",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273f1f1f1f1f1f1f1f1f1f1f1f1",
    videoUrl:"https://www.youtube.com/embed/fJ9rUzIMcZQ", description:"Obra maestra multisección." },
  { title:"Another One Bites the Dust", artist:"Queen", year:1980, album:"The Game", genre:"Rock/Funk",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273121212121212121212121212",
    videoUrl:"https://www.youtube.com/embed/rY0WxgSXdEE", description:"Bajo icónico y groove funk." },
  { title:"Billie Jean", artist:"Michael Jackson", year:1982, album:"Thriller", genre:"Pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273131313131313131313131313",
    videoUrl:"https://www.youtube.com/embed/Zi_XLOBDo_Y", description:"Bajo inolvidable, clásico absoluto." },
  { title:"Beat It", artist:"Michael Jackson", year:1982, album:"Thriller", genre:"Rock/Pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273141414141414141414141414",
    videoUrl:"https://www.youtube.com/embed/oRdxUFDoQe0", description:"Solo de Eddie Van Halen." },
  { title:"Pensando en ti", artist:"Canserbero", year:2016, album:"Vida", genre:"Rap",
    imageUrl:"https://img.youtube.com/vi/kSk0kbHMGxw/maxresdefault.jpg",
    videoUrl:"https://youtu.be/tz7niPCDOl8?si=CmvDOzJ8tjK6210E", description:"Canción reflexiva, tranquila con melodias frescas y con buen ritmo. ." },
  { title:"BZRP Music Sessions #53", artist:"Shakira, Bizarrap", year:2023, album:"Single", genre:"Pop/Elec",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273161616161616161616161616",
    videoUrl:"https://www.youtube.com/embed/CocEMWdc7Ck", description:"Sesión viral con punchlines." },
  { title:"Blinding Lights", artist:"The Weeknd", year:2019, album:"After Hours", genre:"Synth-pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273171717171717171717171717",
    videoUrl:"https://www.youtube.com/embed/4NRXx6U8ABQ", description:"Revival 80s superpegajoso." },
  { title:"Levitating", artist:"Dua Lipa", year:2020, album:"Future Nostalgia", genre:"Disco-pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273181818181818181818181818",
    videoUrl:"https://www.youtube.com/embed/TUVcZfQe-Kw", description:"Funky y bailable." },
  { title:"Anti-Hero", artist:"Taylor Swift", year:2022, album:"Midnights", genre:"Pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b273191919191919191919191919",
    videoUrl:"https://www.youtube.com/embed/b1kbLwvqugk", description:"Hook inmediato y confesional." },
  { title:"They Dont Care About Us", artist:"Michael Jackson", year:1995, album:"HIStory:past", genre:"Pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2731a1a1a1a1a1a1a1a1a1a1a1a",
    videoUrl:"https://youtu.be/QNJL6nfu__Q?si=X8qBDHl2K4xo-uBm", description:"Vacile veraniego con sabor caribe." },
  { title:"QUEVEDO: BZRP Music Sessions #52", artist:"Bizarrap, Quevedo", year:2022, album:"Single", genre:"Pop/Urban",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2731b1b1b1b1b1b1b1b1b1b1b1b",
    videoUrl:"https://www.youtube.com/embed/A_g3lMcWVy0", description:"Fenómeno global desde España." },
  { title:"Believer", artist:"Imagine Dragons", year:2017, album:"Evolve", genre:"Rock",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2731c1c1c1c1c1c1c1c1c1c1c1c",
    videoUrl:"https://www.youtube.com/embed/7wtfhZwyrcc", description:"Percusión y energía alta." },
  { title:"Shape of You", artist:"Ed Sheeran", year:2017, album:"÷", genre:"Pop",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2731d1d1d1d1d1d1d1d1d1d1d1d",
    videoUrl:"https://www.youtube.com/embed/JGwWNGJdvx8", description:"Dancehall-pop ultrahit." },
  { title:"Prision Song", artist:"System of a Down", year:2019, album:"Toxicity", genre:"Rock/Metal",
    imageUrl:"https://i.scdn.co/image/ab67616d0000b2731e1e1e1e1e1e1e1e1e1e1e1e",
    videoUrl:"https://youtu.be/m4L20t8Dvlg?si=ZPGQ5GrtHKhm3Rds", description:"Afrobeats relajado y radial." }
].forEach(r => insertItem.run(r));

console.log("DB seed completado.");
