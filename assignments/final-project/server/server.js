import express from "express";
import "dotenv/config"
import {MongoClient} from "mongodb";

const app = express();
const port = process.env.PORT || 3000;

// initiate mongo
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// init database
let database = client.db("csc336");
let lwt_rankings = database.collection("lwt-rankings");
let lwt_users = database.collection("lwt-users");

app.use(express.static("public"))
app.use(express.json());

// fetch data
app.get("/lwt-episodes", async (req, res) => {
    console.log("Fetching data from MongoDB...\n");

    // download episode data from db
    let cursor = lwt_rankings.find({});
    res.json(await cursor.toArray());
});

// add user
app.put("/lwt-users/:name", async (req, res) => {
    console.log("Updating user...\n");

    let user;
    let cursor = lwt_users.find({name: req.params.name});
    cursor = await cursor.toArray();

    if (cursor.length > 0) {
        user = cursor[0];
    } else {
        // create new user
        user = {
            name: req.params.name,
            episodesRanked: [],
        };

        user = await lwt_users.insertOne(user);
    }
    res.json(user);
});

// add episode rating
app.post("/lwt-users/:name/:episode", async (req, res) => {
    let cursor = lwt_users.find({name: req.params.name});
    let user = await lwt_users.updateOne(cursor, {
        $push:
            {episode: [req.params.episode], rating: Number(req.body.rating)}
    });
    res.json(user);
})

app.listen(port);
console.log(`Server started on port 3000\n`);