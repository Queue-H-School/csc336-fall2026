import express from "express";
import "dotenv/config"
import {MongoClient} from "mongodb";

const LWT_ID = "263"; // tvmaze show id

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
app.get("/api/lwt-episodes", async (req, res) => {
    // download episode data from db
    let cursor = lwt_rankings.find({});
    res.json(await cursor.toArray());
    console.log("Episode data fetched from MongoDB\n")
});

app.get("/api/lwt-seasons", async (req, res) => {
    let seasons = await fetch(`https://api.tvmaze.com/shows/${LWT_ID}/seasons`);
    res.json(await seasons.json());
    console.log("Season data fetched from TV Maze\n");
})

// add user
app.put("/api/lwt-users/:name", async (req, res) => {

    let user;
    let cursor = lwt_users.find({name: req.params.name});
    cursor = await cursor.toArray();

    if (cursor.length > 0) {
        user = cursor[0];
    } else {
        // create new user
        user = {
            name: req.params.name,
            episodes_ranked: [],
        };

        user = await lwt_users.insertOne(user);
    }
    res.json(user);
    console.log(`${req.params.name} logged in.\n`);
});

app.get("/api/lwt-users/:name", async (req, res) => {
    console.log(req.params.name);
    let cursor = lwt_users.find({name: req.params.name});
    cursor = await cursor.toArray();
    console.log(cursor)
    res.json(cursor[0]);
})

// add episode rating
// this doesn't work immediately after "logging in" i think its a timeout thing, but i don't really knows
app.post("/api/lwt-users/:name/:episode", async (req, res) => {
    let user = await lwt_users.updateOne({"name": req.params.name}, {
        $push: {
            "episodes_ranked": {
                "ep_id": req.params.episode,
                "rating": req.body.rating,
                "airdate": req.body.airdate,
                "season": req.body.season,
                "number": req.body.number,
                "datetime": Date.now()
            }
        }
    });
    res.json(await user);
});

// Any URL that isn't a file in public/ or one of the routes above gets index.html,
// so React Router can decide what to show.
app.get("/{*splat}", (req, res) => {
    res.sendFile("index.html", {root: "public"});
});

app.listen(port);
console.log(`Server started on port 3000\n`);