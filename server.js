const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(()=>console.log("MONGO DB connected")).catch((err)=>console.log(err));

const MoviesSchema = new mongoose.Schema({
        name:String,
        video:String,
        trailer:String,
        desc:String,
        cast:String,
        genre:String,
        cover:String,
        poster:String,
        rating:String,
        year:String,
        duration:String,
        views:String,
});

const SeriesSchema = new mongoose.Schema({
        name:String,
        video:String,
        desc:String,
        cast:String,
        genre:String,
        cover:String,
        poster:String,
        seasons:Number,
        episodes:Number,
        rating:String,
        year:String,
});

const UserSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String,
});

const MovieModel = mongoose.model("movies",MoviesSchema);
const SeriesModel = mongoose.model("series",SeriesSchema);
const UserModel = mongoose.model("users",UserSchema);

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

async function seedMissingItems(Model, items, label) {
    const existing = await Model.find({}, "name trailer poster cover");
    const existingMap = new Map(existing.map((doc) => [doc.name, doc]));
    const missing = items.filter((item) => !existingMap.has(item.name));
    if (missing.length > 0) {
        await Model.insertMany(missing);
        console.log(`Seeded ${missing.length} ${label} into MongoDB`);
    }
    for (const item of items) {
        const doc = existingMap.get(item.name);
        if (!doc) continue;
        const updates = {};
        if (item.trailer && !doc.trailer) updates.trailer = item.trailer;
        if (item.poster && !doc.poster) updates.poster = item.poster;
        if (item.cover && !doc.cover) updates.cover = item.cover;
        if (Object.keys(updates).length > 0) {
            await Model.updateOne({ _id: doc._id }, { $set: updates });
        }
    }
}

async function seedDatabaseIfEmpty() {
    try {
        await seedMissingItems(MovieModel, DUMMY_MOVIES, "movies");
        await seedMissingItems(SeriesModel, DUMMY_SERIES, "TV series");
    } catch (error) {
        console.log("Error seeding database:", error.message);
    }
}

mongoose.connection.once("open", () => {
    seedDatabaseIfEmpty();
});

app.post("/login",async(req,res)=>{
    try {
        const {email,password} = req.body || {};
        if(!email || !password){
            return res.status(400).json({message:"Email and password are required"});
        } 
        const trimmedEmail = email.trim();
        const normalizedEmail = trimmedEmail.toLowerCase();
        const user = await UserModel.findOne({email: normalizedEmail}) || await UserModel.findOne({email: trimmedEmail});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const match= await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(401).json({message:"Incorrect password"});
        }
        res.json({
            message:"Login Succesful",
            user:{id:user._id,username:user.username,email:user.email}
        });
    } catch (error) {
        res.status(500).json({message:error.message || "Internal server error"});
    }
});

app.post("/signup",async(req,res)=>{
    try {
        const {email,password,username}=req.body || {};
        const trimmedUsername = typeof username === "string" ? username.trim() : "";
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

        if(!trimmedUsername || !normalizedEmail || typeof password !== "string" || !password){
            return res.status(400).json({message:"Username, email, and password are required"});
        }

        const existingUser = await UserModel.findOne({email: normalizedEmail});
        if(existingUser){
            return res.status(409).json({message:"User already exists with this email"});
        }

        const hashPass = await bcrypt.hash(password,10);
        const user = new UserModel({
            username:trimmedUsername,
            email:normalizedEmail,
            password:hashPass
        });
        await user.save();
        res.status(201).json({
            message:"User added",
            user:{id:user._id,username:user.username,email:user.email}
        });
    } catch (error) {
        res.status(500).json({message:error.message || "Internal server error"});
        console.log(error);
    }
})

app.get('/movies',async(req,res)=>{
    try {
        const movie_ind=await MovieModel.find();
        res.json(movie_ind);
    } catch (error) {
        res.status(500).json({message:error.message || "Internal server error"});
    }
})

app.get('/series',async(req,res)=>{
    try {
        const seriesList = await SeriesModel.find();
        res.json(seriesList);
    } catch (error) {
        res.status(500).json({message:error.message || "Internal server error"});
    }
})

app.get("/test",(req,res) => {
    console.log("Test OK");
    res.send("Test OK");
})

app.listen(3000,()=>{
    console.log("Port running at 3000");
});