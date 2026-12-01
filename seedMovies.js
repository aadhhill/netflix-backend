const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const MoviesSchema = new mongoose.Schema({
  name: String,
  video: String,
  trailer: String,
  desc: String,
  cast: String,
  genre: String,
  cover: String,
  poster: String,
  rating: String,
  year: String,
  duration: String,
  views: String,
});

const MovieModel = mongoose.model("movies", MoviesSchema);

const DUMMY_MOVIES = [
  {
    name: "Salaar: Part 1 - Ceasefire",
    genre: "Action • Thriller",
    desc: "Ceasefire is a 2023 epic action thriller following Deva, a fierce gang leader who honors a promise to a dying friend and confronts ruthless factions inside the dystopian city of Khansaar.",
    cast: "Prabhas, Prithviraj Sukumaran, Shruti Haasan, Jagapathi Babu",
    rating: "8.4",
    year: "2023",
    duration: "2h 55m",
    views: "2.4M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/fqfChoW-5K0",
  },
  {
    name: "K.G.F: Chapter 2",
    genre: "Action • Crime",
    desc: "In the blood-soaked Kolar Gold Fields, Rocky's name strikes fear into his foes as he consolidates power while facing deadlier political and criminal adversaries.",
    cast: "Yash, Sanjay Dutt, Raveena Tandon, Srinidhi Shetty",
    rating: "8.3",
    year: "2022",
    duration: "2h 48m",
    views: "2.1M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/JKa05nyUmuQ",
  },
  {
    name: "96",
    genre: "Drama • Romance",
    desc: "Two high school sweethearts reunite at a class reunion after 22 years and spend one bittersweet night revisiting their unspoken feelings.",
    cast: "Vijay Sethupathi, Trisha Krishnan",
    rating: "8.6",
    year: "2018",
    duration: "2h 38m",
    views: "1.8M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/r0synl-lI4I",
  },
  {
    name: "Lucky Baskhar",
    genre: "Thriller • Crime",
    desc: "An ordinary bank cashier pulls off a daring financial scheme in late-1980s Bombay to rescue his struggling family from debt.",
    cast: "Dulquer Salmaan, Meenakshi Chaudhary, Ramki",
    rating: "8.1",
    year: "2024",
    duration: "2h 30m",
    views: "1.6M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/FonKx5wvuHI",
  },
  {
    name: "The Nun",
    genre: "Horror • Mystery",
    desc: "A priest with a haunted past and a novitiate on the threshold of her final vows investigate a dark abbey in Romania.",
    cast: "Taissa Farmiga, Demian Bichir, Jonas Bloquet",
    rating: "6.8",
    year: "2018",
    duration: "1h 36m",
    views: "1.4M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/wXcgVYekpbk",
  },
  {
    name: "Bheeshma",
    genre: "Comedy • Romance",
    desc: "A witty bachelor tired of staying single crosses paths with a spirited organic-farming researcher while exposing a corporate scam.",
    cast: "Nithiin, Rashmika Mandanna, Jisshu Sengupta",
    rating: "7.2",
    year: "2020",
    duration: "2h 20m",
    views: "1.2M streams",
    poster: "",
    cover: "",
    video: "",
    trailer: "https://www.youtube.com/embed/h56hXflQwxQ",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await MovieModel.find({}, "name trailer");
  const existingMap = new Map(existing.map((doc) => [doc.name, doc]));
  const missing = DUMMY_MOVIES.filter((item) => !existingMap.has(item.name));

  if (missing.length > 0) {
    const inserted = await MovieModel.insertMany(missing);
    console.log(`Inserted ${inserted.length} movies into MongoDB.`);
  }

  let updated = 0;
  for (const item of DUMMY_MOVIES) {
    const doc = existingMap.get(item.name);
    if (doc && item.trailer && !doc.trailer) {
      await MovieModel.updateOne({ _id: doc._id }, { $set: { trailer: item.trailer } });
      updated += 1;
    }
  }
  console.log(`Synced trailers for ${updated} existing movies.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Seed movies failed:", err.message);
  process.exit(1);
});
