const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const SeriesSchema = new mongoose.Schema({
  name: String,
  video: String,
  desc: String,
  cast: String,
  genre: String,
  cover: String,
  poster: String,
  seasons: Number,
  episodes: Number,
  rating: String,
  year: String,
});

const SeriesModel = mongoose.model("series", SeriesSchema);

const DUMMY_SERIES = [
  {
    name: "Stranger Things",
    genre: "Sci-Fi • Mystery",
    desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    cast: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder, David Harbour",
    seasons: 4,
    episodes: 34,
    rating: "8.7",
    year: "2016",
    poster: "",
    cover: "",
    video: "",
  },
  {
    name: "Money Heist",
    genre: "Crime • Thriller",
    desc: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.",
    cast: "Alvaro Morte, Ursula Corbero, Pedro Alonso, Itziar Ituno",
    seasons: 5,
    episodes: 41,
    rating: "8.2",
    year: "2017",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/376/940830.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_portrait/376/940830.jpg",
    video: "",
  },
  {
    name: "Dark",
    genre: "Sci-Fi • Thriller",
    desc: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    cast: "Louis Hofmann, Lisa Vicari, Andreas Pietschmann",
    seasons: 3,
    episodes: 26,
    rating: "8.8",
    year: "2017",
    poster: "",
    cover: "",
    video: "",
  },
  {
    name: "Breaking Bad",
    genre: "Crime • Drama",
    desc: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student to secure his family's future.",
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn, Bob Odenkirk",
    seasons: 5,
    episodes: 62,
    rating: "9.5",
    year: "2008",
    poster: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    cover: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    video: "",
  },
  {
    name: "Mirzapur",
    genre: "Action • Crime",
    desc: "A shocking incident at a wedding procession ignites a series of events entangling two families in the lawless city of Mirzapur.",
    cast: "Pankaj Tripathi, Ali Fazal, Divyenndu, Shweta Tripathi",
    seasons: 3,
    episodes: 29,
    rating: "8.5",
    year: "2018",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/619/1549499.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_landscape/399/998979.jpg",
    video: "",
  },
  {
    name: "The Witcher",
    genre: "Action • Fantasy",
    desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    seasons: 3,
    episodes: 24,
    rating: "8.0",
    year: "2019",
    poster: "https://static.tvmaze.com/uploads/images/medium_portrait/594/1486674.jpg",
    cover: "https://static.tvmaze.com/uploads/images/medium_portrait/594/1486674.jpg",
    video: "",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await SeriesModel.find({}, "name poster cover");
  const existingMap = new Map(existing.map((doc) => [doc.name, doc]));
  const missing = DUMMY_SERIES.filter((item) => !existingMap.has(item.name));

  if (missing.length > 0) {
    const inserted = await SeriesModel.insertMany(missing);
    console.log(`Inserted ${inserted.length} dummy series into MongoDB.`);
  }

  for (const item of DUMMY_SERIES) {
    const doc = existingMap.get(item.name);
    if (!doc) continue;
    const updates = {};
    if (item.poster && !doc.poster) updates.poster = item.poster;
    if (item.cover && !doc.cover) updates.cover = item.cover;
    if (Object.keys(updates).length > 0) {
      await SeriesModel.updateOne({ _id: doc._id }, { $set: updates });
    }
  }
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
