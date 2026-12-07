import express from "express";
import "dotenv/config"
import {MongoClient} from "mongodb";

const app = express();
const port = process.env.PORT || 3000;

const LWT_IMDB_ID = "tt3530232";
const LWT_ID = "263";

// initiate mongo
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// init database
let database = client.db("csc336");
let lwt_rankings = database.collection("lwt-rankings");

app.use(express.static("public"))
app.use(express.json());

app.get("/lwt-episodes", async (req, res) => {

    console.log("Fetching data from TV Maze...")
    let episodes = await fetch(`https://api.tvmaze.com/shows/${LWT_ID}/episodes`);
    res.send(await episodes.json());
});


app.listen(port);
console.log(`Server started on port 3000\n`);